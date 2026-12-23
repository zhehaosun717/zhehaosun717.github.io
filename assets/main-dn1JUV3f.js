const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./starFerry-Df-odV6l.js","./urlState-BNkmz8uf.js","./urlState-C73us2fV.css","./lake-CxvLT5tk.js","./starFerry-WU3g6xFT.css","./OpticsStudy-Gb_PvLyU.js","./preload-helper-B5U0W3t5.js"])))=>i.map(i=>d[i]);
import{_ as rr}from"./preload-helper-B5U0W3t5.js";import{U as gn,c as Il,N as vn,S as Wt,C as Ee,R as Rl,e as rt,w as Ze,V as yt,l as Cs,M as Gt,F as lr,W as Is,a as ln,b as dt,L as on,H as kn,D as tn,B as Qt,d as an,f as Q,p as Dl,g as ui,h as Mi,i as Rs,j as Nl,k as Ve,O as oa,m as ot,E as Pl,P as qn,A as Ll,n as ga,o as Qe,q as Sn,r as li,s as hi,t as Pi,u as Qn,v as Ul,x as cr,y as pi,z as Ct,G as Ji,I as Li,J as mi,K as bn,Q as Zt,T as Ol,X as Yn,Y as Ds,Z as Fl,_ as kl,$ as Si,a0 as Bl,a1 as zl,a2 as Gl,a3 as Hl,a4 as Vl,a5 as Wl,a6 as Yl,a7 as Xl,a8 as jl,a9 as ql,aa as Zl,ab as Kl,ac as Ql,ad as $l,ae as Jl,af as dr,ag as $n,ah as Xi,ai as Ai,aj as fr,ak as Tn,al as ec,am as tc,an as es,ao as nc,ap as ts,aq as ic,ar as ac,as as sc,at as Xe,au as oc,av as rc,aw as lc,ax as vt,ay as rn,az as ji,aA as cc,aB as En,aC as wi,aD as On,aE as dc,aF as ur,aG as hr,aH as pr,aI as ea,aJ as mr,aK as gr,aL as vr,aM as Vt,aN as ra,aO as cn,aP as fc,aQ as uc,aR as hc,aS as pc,aT as _r,aU as mc,aV as gc,aW as vc,aX as va,aY as _a,aZ as Ma,a_ as xa,a$ as Ns,b0 as Ps,b1 as Ls,b2 as Us,b3 as Os,b4 as Fs,b5 as ks,b6 as Bs,b7 as zs,b8 as ka,b9 as Gs,ba as Hs,bb as Vs,bc as Ws,bd as Ys,be as Xs,bf as js,bg as qs,bh as Zs,bi as Ks,bj as Qs,bk as $s,bl as Js,bm as eo,bn as to,bo as no,bp as io,bq as ao,br as so,bs as oo,bt as Ba,bu as ro,bv as _c,bw as Mc,bx as xc,by as Sc,bz as Tc,bA as bc,bB as Ec,bC as yc,bD as lo,bE as Ac,bF as qi,bG as wc,bH as co,bI as fo,bJ as Ui,bK as Mr,bL as xr,bM as uo,bN as Cc,bO as Sr,bP as za,bQ as Tr,bR as Ic,bS as br,bT as Er,bU as yr,bV as ns,bW as Ar,bX as wr,bY as Cr,bZ as ho,b_ as Ir,b$ as Sa,c0 as Ta,c1 as Rc,c2 as Dc,c3 as po,c4 as Ht,c5 as Nc,c6 as Pc,c7 as Lc,c8 as Uc,c9 as Oc,ca as Fc,cb as Ga,cc as kc,cd as Bc,ce as zc,cf as Tt,cg as Zn,ch as Rr,ci as Ot,cj as Ii,ck as pt,cl as Gc,cm as Hc,cn as mo,co as Ha,cp as Va,cq as Vc,cr as It,cs as ze,ct as Te,cu as Wc,cv as Wa,cw as Dr,cx as Yc,cy as Ri,cz as Nr,cA as dn,cB as Xc,cC as jc,cD as Ln,cE as qc,cF as is,cG as Zc,cH as Pr,cI as as,cJ as Kc,cK as Qc,cL as $c,cM as ba,cN as Jc,cO as Et,cP as ed,cQ as td,cR as nd,cS as id,cT as ad,cU as Lr,cV as Lt,cW as Ft,cX as sd,cY as od,cZ as rd,c_ as ld,c$ as Ur,d0 as cd,d1 as go,d2 as vo,d3 as _o,d4 as dd,d5 as nn,d6 as fd,d7 as zn,d8 as Oi,d9 as ta,da as sn,db as ud,dc as Di,dd as ss,de as Kt,df as hd,dg as pd,dh as Mo,di as Hi,dj as Or,dk as Fi,dl as Pt,dm as md,dn as gd,dp as xo,dq as So,dr as vd,ds as To,dt as _d,du as Md,dv as xd,dw as Sd,dx as Fr,dy as Td,dz as kr,dA as Br,dB as la,dC as bd,dD as zr,dE as os,dF as Ed,dG as yd,dH as Ad,dI as Gr,dJ as wd,dK as Cd,dL as Hr,dM as Id,dN as Vr,dO as Rd,dP as Dd}from"./urlState-BNkmz8uf.js";import{l as Nd}from"./lake-CxvLT5tk.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wr(){let n=null,e=!1,t=null,i=null;function a(s,o){t(s,o),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Pd(n){const e=new WeakMap;function t(r,c){const l=r.array,f=r.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,f),r.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,c,l){const f=c.array,u=c.updateRanges;if(n.bindBuffer(l,r),u.length===0)n.bufferSubData(l,0,f);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],S=u[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++d,u[d]=S)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const S=u[p];n.bufferSubData(l,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=e.get(r);c&&(n.deleteBuffer(c.buffer),e.delete(r))}function o(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const f=e.get(r);(!f||f.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=e.get(r);if(l===void 0)e.set(r,t(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,r,c),l.version=r.version}}return{get:a,remove:s,update:o}}var Ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ud=`#ifdef USE_ALPHAHASH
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
#endif`,Od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,Gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hd=`#ifdef USE_BATCHING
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jd=`#ifdef USE_IRIDESCENCE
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
#endif`,qd=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,af=`#define PI 3.141592653589793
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
} // validated`,sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,of=`vec3 transformedNormal = objectNormal;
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
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tf=`#ifdef USE_GRADIENTMAP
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
}`,bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,wf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Pf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Lf=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ff=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yf=`#if defined( USE_POINTS_UV )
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
#endif`,Xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,au=`#ifdef USE_NORMALMAP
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
#endif`,su=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ou=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ru=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,du=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,_u=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,xu=`float getShadowMask() {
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
}`,Su=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tu=`#ifdef USE_SKINNING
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
#endif`,bu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eu=`#ifdef USE_SKINNING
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
#endif`,yu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Au=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iu=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ru=`#ifdef USE_TRANSMISSION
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
#endif`,Du=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ou=`uniform sampler2D t2D;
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
}`,Fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ku=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gu=`#include <common>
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
}`,Hu=`#if DEPTH_PACKING == 3200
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
}`,Vu=`#define DISTANCE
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
}`,Wu=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ju=`uniform float scale;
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
}`,qu=`uniform vec3 diffuse;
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
}`,Zu=`#include <common>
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
}`,Ku=`uniform vec3 diffuse;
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
}`,Qu=`#define LAMBERT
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
}`,$u=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Ju=`#define MATCAP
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
}`,eh=`#define MATCAP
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
}`,th=`#define NORMAL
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
}`,nh=`#define NORMAL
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
}`,ih=`#define PHONG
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
}`,ah=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,sh=`#define STANDARD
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
}`,oh=`#define STANDARD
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
}`,rh=`#define TOON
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
}`,lh=`#define TOON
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
}`,ch=`uniform float size;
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
}`,dh=`uniform vec3 diffuse;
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
}`,fh=`#include <common>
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
}`,uh=`uniform vec3 color;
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
}`,hh=`uniform float rotation;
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
}`,ph=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Ld,alphahash_pars_fragment:Ud,alphamap_fragment:Od,alphamap_pars_fragment:Fd,alphatest_fragment:kd,alphatest_pars_fragment:Bd,aomap_fragment:zd,aomap_pars_fragment:Gd,batching_pars_vertex:Hd,batching_vertex:Vd,begin_vertex:Wd,beginnormal_vertex:Yd,bsdfs:Xd,iridescence_fragment:jd,bumpmap_pars_fragment:qd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:$d,color_fragment:Jd,color_pars_fragment:ef,color_pars_vertex:tf,color_vertex:nf,common:af,cube_uv_reflection_fragment:sf,defaultnormal_vertex:of,displacementmap_pars_vertex:rf,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:df,colorspace_fragment:ff,colorspace_pars_fragment:uf,envmap_fragment:hf,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:wf,envmap_vertex:vf,fog_vertex:_f,fog_pars_vertex:Mf,fog_fragment:xf,fog_pars_fragment:Sf,gradientmap_pars_fragment:Tf,lightmap_pars_fragment:bf,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:yf,lights_pars_begin:Af,lights_toon_fragment:Cf,lights_toon_pars_fragment:If,lights_phong_fragment:Rf,lights_phong_pars_fragment:Df,lights_physical_fragment:Nf,lights_physical_pars_fragment:Pf,lights_fragment_begin:Lf,lights_fragment_maps:Uf,lights_fragment_end:Of,lightprobes_pars_fragment:Ff,logdepthbuf_fragment:kf,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:Gf,map_fragment:Hf,map_pars_fragment:Vf,map_particle_fragment:Wf,map_particle_pars_fragment:Yf,metalnessmap_fragment:Xf,metalnessmap_pars_fragment:jf,morphinstance_vertex:qf,morphcolor_vertex:Zf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Qf,morphtarget_vertex:$f,normal_fragment_begin:Jf,normal_fragment_maps:eu,normal_pars_fragment:tu,normal_pars_vertex:nu,normal_vertex:iu,normalmap_pars_fragment:au,clearcoat_normal_fragment_begin:su,clearcoat_normal_fragment_maps:ou,clearcoat_pars_fragment:ru,iridescence_pars_fragment:lu,opaque_fragment:cu,packing:du,premultiplied_alpha_fragment:fu,project_vertex:uu,dithering_fragment:hu,dithering_pars_fragment:pu,roughnessmap_fragment:mu,roughnessmap_pars_fragment:gu,shadowmap_pars_fragment:vu,shadowmap_pars_vertex:_u,shadowmap_vertex:Mu,shadowmask_pars_fragment:xu,skinbase_vertex:Su,skinning_pars_vertex:Tu,skinning_vertex:bu,skinnormal_vertex:Eu,specularmap_fragment:yu,specularmap_pars_fragment:Au,tonemapping_fragment:wu,tonemapping_pars_fragment:Cu,transmission_fragment:Iu,transmission_pars_fragment:Ru,uv_pars_fragment:Du,uv_pars_vertex:Nu,uv_vertex:Pu,worldpos_vertex:Lu,background_vert:Uu,background_frag:Ou,backgroundCube_vert:Fu,backgroundCube_frag:ku,cube_vert:Bu,cube_frag:zu,depth_vert:Gu,depth_frag:Hu,distance_vert:Vu,distance_frag:Wu,equirect_vert:Yu,equirect_frag:Xu,linedashed_vert:ju,linedashed_frag:qu,meshbasic_vert:Zu,meshbasic_frag:Ku,meshlambert_vert:Qu,meshlambert_frag:$u,meshmatcap_vert:Ju,meshmatcap_frag:eh,meshnormal_vert:th,meshnormal_frag:nh,meshphong_vert:ih,meshphong_frag:ah,meshphysical_vert:sh,meshphysical_frag:oh,meshtoon_vert:rh,meshtoon_frag:lh,points_vert:ch,points_frag:dh,shadow_vert:fh,shadow_frag:uh,sprite_vert:hh,sprite_frag:ph},fe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Q},probesMax:{value:new Q},probesResolution:{value:new Q}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},mn={basic:{uniforms:Ht([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Ht([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Ht([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Ht([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Ht([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Ht([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Ht([fe.points,fe.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Ht([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Ht([fe.common,fe.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Ht([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Ht([fe.sprite,fe.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:Ht([fe.common,fe.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:Ht([fe.lights,fe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};mn.physical={uniforms:Ht([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Vi={r:0,b:0,g:0},mh=new Gt,Yr=new Xe;Yr.set(-1,0,0,0,1,0,0,0,1);function gh(n,e,t,i,a,s){const o=new Ee(0);let r=a===!0?0:1,c,l,f=null,u=0,d=null;function p(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){const C=E.backgroundBlurriness>0;A=e.get(A,C)}return A}function g(E){let A=!1;const C=p(E);C===null?h(o,r):C&&C.isColor&&(h(C,1),A=!0);const N=n.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,s):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(E,A){const C=p(A);C&&(C.isCubeTexture||C.mapping===ra)?(l===void 0&&(l=new Ve(new bn(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:za(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(N,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=C,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mh.makeRotationFromEuler(A.backgroundRotation)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yr),l.material.toneMapped=dt.getTransfer(C.colorSpace)!==ot,(f!==C||u!==C.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=C,u=C.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ve(new Vt(2,2),new vt({name:"BackgroundMaterial",uniforms:za(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=dt.getTransfer(C.colorSpace)!==ot,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||u!==C.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=C,u=C.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function h(E,A){E.getRGB(Vi,Sr(n)),t.buffers.color.setClear(Vi.r,Vi.g,Vi.b,A,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,A=1){o.set(E),r=A,h(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(E){r=E,h(o,r)},render:g,addToRenderList:S,dispose:m}}function vh(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=d(null);let s=a,o=!1;function r(T,I,V,W,L){let F=!1;const B=u(T,W,V,I);s!==B&&(s=B,l(s.object)),F=p(T,W,V,L),F&&g(T,W,V,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,C(T,I,V,W),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function f(T){return n.deleteVertexArray(T)}function u(T,I,V,W){const L=W.wireframe===!0;let F=i[I.id];F===void 0&&(F={},i[I.id]=F);const B=T.isInstancedMesh===!0?T.id:0;let $=F[B];$===void 0&&($={},F[B]=$);let te=$[V.id];te===void 0&&(te={},$[V.id]=te);let xe=te[L];return xe===void 0&&(xe=d(c()),te[L]=xe),xe}function d(T){const I=[],V=[],W=[];for(let L=0;L<t;L++)I[L]=0,V[L]=0,W[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:W,object:T,attributes:{},index:null}}function p(T,I,V,W){const L=s.attributes,F=I.attributes;let B=0;const $=V.getAttributes();for(const te in $)if($[te].location>=0){const Ce=L[te];let Se=F[te];if(Se===void 0&&(te==="instanceMatrix"&&T.instanceMatrix&&(Se=T.instanceMatrix),te==="instanceColor"&&T.instanceColor&&(Se=T.instanceColor)),Ce===void 0||Ce.attribute!==Se||Se&&Ce.data!==Se.data)return!0;B++}return s.attributesNum!==B||s.index!==W}function g(T,I,V,W){const L={},F=I.attributes;let B=0;const $=V.getAttributes();for(const te in $)if($[te].location>=0){let Ce=F[te];Ce===void 0&&(te==="instanceMatrix"&&T.instanceMatrix&&(Ce=T.instanceMatrix),te==="instanceColor"&&T.instanceColor&&(Ce=T.instanceColor));const Se={};Se.attribute=Ce,Ce&&Ce.data&&(Se.data=Ce.data),L[te]=Se,B++}s.attributes=L,s.attributesNum=B,s.index=W}function S(){const T=s.newAttributes;for(let I=0,V=T.length;I<V;I++)T[I]=0}function h(T){m(T,0)}function m(T,I){const V=s.newAttributes,W=s.enabledAttributes,L=s.attributeDivisors;V[T]=1,W[T]===0&&(n.enableVertexAttribArray(T),W[T]=1),L[T]!==I&&(n.vertexAttribDivisor(T,I),L[T]=I)}function E(){const T=s.newAttributes,I=s.enabledAttributes;for(let V=0,W=I.length;V<W;V++)I[V]!==T[V]&&(n.disableVertexAttribArray(V),I[V]=0)}function A(T,I,V,W,L,F,B){B===!0?n.vertexAttribIPointer(T,I,V,L,F):n.vertexAttribPointer(T,I,V,W,L,F)}function C(T,I,V,W){S();const L=W.attributes,F=V.getAttributes(),B=I.defaultAttributeValues;for(const $ in F){const te=F[$];if(te.location>=0){let xe=L[$];if(xe===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(xe=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(xe=T.instanceColor)),xe!==void 0){const Ce=xe.normalized,Se=xe.itemSize,De=e.get(xe);if(De===void 0)continue;const $e=De.buffer,Be=De.type,K=De.bytesPerElement,pe=Be===n.INT||Be===n.UNSIGNED_INT||xe.gpuType===_r;if(xe.isInterleavedBufferAttribute){const se=xe.data,Ie=se.stride,Pe=xe.offset;if(se.isInstancedInterleavedBuffer){for(let Re=0;Re<te.locationSize;Re++)m(te.location+Re,se.meshPerAttribute);T.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Re=0;Re<te.locationSize;Re++)h(te.location+Re);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let Re=0;Re<te.locationSize;Re++)A(te.location+Re,Se/te.locationSize,Be,Ce,Ie*K,(Pe+Se/te.locationSize*Re)*K,pe)}else{if(xe.isInstancedBufferAttribute){for(let se=0;se<te.locationSize;se++)m(te.location+se,xe.meshPerAttribute);T.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let se=0;se<te.locationSize;se++)h(te.location+se);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let se=0;se<te.locationSize;se++)A(te.location+se,Se/te.locationSize,Be,Ce,Se*K,Se/te.locationSize*se*K,pe)}}else if(B!==void 0){const Ce=B[$];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv(te.location,Ce);break;case 3:n.vertexAttrib3fv(te.location,Ce);break;case 4:n.vertexAttrib4fv(te.location,Ce);break;default:n.vertexAttrib1fv(te.location,Ce)}}}}E()}function N(){w();for(const T in i){const I=i[T];for(const V in I){const W=I[V];for(const L in W){const F=W[L];for(const B in F)f(F[B].object),delete F[B];delete W[L]}}delete i[T]}}function y(T){if(i[T.id]===void 0)return;const I=i[T.id];for(const V in I){const W=I[V];for(const L in W){const F=W[L];for(const B in F)f(F[B].object),delete F[B];delete W[L]}}delete i[T.id]}function R(T){for(const I in i){const V=i[I];for(const W in V){const L=V[W];if(L[T.id]===void 0)continue;const F=L[T.id];for(const B in F)f(F[B].object),delete F[B];delete L[T.id]}}}function M(T){for(const I in i){const V=i[I],W=T.isInstancedMesh===!0?T.id:0,L=V[W];if(L!==void 0){for(const F in L){const B=L[F];for(const $ in B)f(B[$].object),delete B[$];delete L[F]}delete V[W],Object.keys(V).length===0&&delete i[I]}}}function w(){O(),o=!0,s!==a&&(s=a,l(s.object))}function O(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:r,reset:w,resetDefaultState:O,dispose:N,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:R,initAttributes:S,enableAttribute:h,disableUnusedAttributes:E}}function _h(n,e,t){let i;function a(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),t.update(l,i,f))}function r(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let d=0;for(let p=0;p<f;p++)d+=l[p];t.update(d,i,1)}this.setMode=a,this.render=s,this.renderInstances=o,this.renderMultiDraw=r}function Mh(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(R){return!(R!==Sn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(R){const M=R===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==gn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==On&&!M)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(Ze("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:h,maxAttributes:m,maxVertexUniforms:E,maxVaryings:A,maxFragmentUniforms:C,maxSamples:N,samples:y}}function xh(n){const e=this;let t=null,i=0,a=!1,s=!1;const o=new oc,r=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||a;return a=d,i=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,S=u.clipIntersection,h=u.clipShadows,m=n.get(u);if(!a||g===null||g.length===0||s&&!h)s?f(null):l();else{const E=s?0:i,A=E*4;let C=m.clippingState||null;c.value=C,C=f(g,d,A,p);for(let N=0;N!==A;++N)C[N]=t[N];m.clippingState=C,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,p,g){const S=u!==null?u.length:0;let h=null;if(S!==0){if(h=c.value,g!==!0||h===null){const m=p+S*4,E=d.matrixWorldInverse;r.getNormalMatrix(E),(h===null||h.length<m)&&(h=new Float32Array(m));for(let A=0,C=p;A!==S;++A,C+=4)o.copy(u[A]).applyMatrix4(E,r),o.normal.toArray(h,C),h[C+3]=o.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,h}}const Fn=4,bo=[.125,.215,.35,.446,.526,.582],Xn=20,Sh=256,Ti=new oa,Eo=new Ee;let Ea=null,ya=0,Aa=0,wa=!1;const Th=new Q;class Ya{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){const{size:o=256,position:r=Th}=s;Ea=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,a,c,r),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ao(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ea,ya,Aa),this._renderer.xr.enabled=wa,e.scissorTest=!1,oi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===mi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ea=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:kn,format:Sn,colorSpace:cn,depthBuffer:!1},a=yo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yo(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=bh(s)),this._blurMaterial=yh(s,e,t),this._ggxMaterial=Eh(s,e,t)}return a}_compileMaterial(e){const t=new Ve(new Mi,e);this._renderer.compile(t,Ti)}_sceneToCubeUV(e,t,i,a,s){const c=new qn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Eo),u.toneMapping=vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(a),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ve(new bn,new Zt({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1})));const S=this._backgroundBox,h=S.material;let m=!1;const E=e.background;E?E.isColor&&(h.color.copy(E),e.background=null,m=!0):(h.color.copy(Eo),m=!0);for(let A=0;A<6;A++){const C=A%3;C===0?(c.up.set(0,l[A],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[A],s.y,s.z)):C===1?(c.up.set(0,0,l[A]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[A],s.z)):(c.up.set(0,l[A],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[A]));const N=this._cubeSize;oi(a,C*N,A>2?N:0,N,N),u.setRenderTarget(a),m&&u.render(S,c),u.render(e,c)}u.toneMapping=p,u.autoClear=d,e.background=E}_textureToCubeUV(e,t){const i=this._renderer,a=e.mapping===Li||e.mapping===mi;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=wo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ao());const s=a?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const r=s.uniforms;r.envMap.value=e;const c=this._cubeSize;oi(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ti)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let s=1;s<a;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const a=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,r=this._lodMeshes[i];r.material=o;const c=o.uniforms,l=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-f*f),d=0+l*1.25,p=u*d,{_lodMax:g}=this,S=this._sizeLods[i],h=3*S*(i>g-Fn?i-g+Fn:0),m=4*(this._cubeSize-S);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=g-t,oi(s,h,m,3*S,2*S),a.setRenderTarget(s),a.render(r,Ti),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-i,oi(e,h,m,3*S,2*S),a.setRenderTarget(e),a.render(r,Ti)}_blur(e,t,i,a,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,a,"latitudinal",s),this._halfBlur(o,e,i,i,a,"longitudinal",s)}_halfBlur(e,t,i,a,s,o,r){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&rt("blur direction must be either latitudinal or longitudinal!");const f=3,u=this._lodMeshes[a];u.material=l;const d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Xn-1),S=s/g,h=isFinite(s)?1+Math.floor(f*S):Xn;h>Xn&&Ze(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Xn}`);const m=[];let E=0;for(let R=0;R<Xn;++R){const M=R/S,w=Math.exp(-M*M/2);m.push(w),R===0?E+=w:R<h&&(E+=2*w)}for(let R=0;R<m.length;R++)m[R]=m[R]/E;d.envMap.value=e.texture,d.samples.value=h,d.weights.value=m,d.latitudinal.value=o==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:A}=this;d.dTheta.value=g,d.mipInt.value=A-i;const C=this._sizeLods[a],N=3*C*(a>A-Fn?a-A+Fn:0),y=4*(this._cubeSize-C);oi(t,N,y,3*C,2*C),c.setRenderTarget(t),c.render(u,Ti)}}function bh(n){const e=[],t=[],i=[];let a=n;const s=n-Fn+1+bo.length;for(let o=0;o<s;o++){const r=Math.pow(2,a);e.push(r);let c=1/r;o>n-Fn?c=bo[o-n+Fn-1]:o===0&&(c=0),t.push(c);const l=1/(r-2),f=-l,u=1+l,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,g=6,S=3,h=2,m=1,E=new Float32Array(S*g*p),A=new Float32Array(h*g*p),C=new Float32Array(m*g*p);for(let y=0;y<p;y++){const R=y%3*2/3-1,M=y>2?0:-1,w=[R,M,0,R+2/3,M,0,R+2/3,M+1,0,R,M,0,R+2/3,M+1,0,R,M+1,0];E.set(w,S*g*y),A.set(d,h*g*y);const O=[y,y,y,y,y,y];C.set(O,m*g*y)}const N=new Mi;N.setAttribute("position",new rn(E,S)),N.setAttribute("uv",new rn(A,h)),N.setAttribute("faceIndex",new rn(C,m)),i.push(new Ve(N,null)),a>Fn&&a--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function yo(n,e,t){const i=new ln(n,e,t);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function oi(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function Eh(n,e,t){return new vt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Sh,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ca(),fragmentShader:`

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

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function yh(n,e,t){const i=new Float32Array(Xn),a=new Q(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:Xn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:ca(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Ao(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ca(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function wo(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ca(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function ca(){return`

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
	`}class Xr extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Tr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new bn(5,5,5),s=new vt({name:"CubemapFromEquirect",uniforms:za(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:En});s.uniforms.tEquirect.value=t;const o=new Ve(a,s),r=t.minFilter;return t.minFilter===on&&(t.minFilter=Ct),new Ic(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,a);e.setRenderTarget(s)}}function Ah(n){let e=new WeakMap,t=new WeakMap,i=null;function a(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===Sa||p===Ta)if(e.has(d)){const g=e.get(d).texture;return r(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const S=new Xr(g.height);return S.fromEquirectangularTexture(n,d),e.set(d,S),d.addEventListener("dispose",l),r(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){const p=d.mapping,g=p===Sa||p===Ta,S=p===Li||p===mi;if(g||S){let h=t.get(d);const m=h!==void 0?h.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ya(n)),h=g?i.fromEquirectangular(d,h):i.fromCubemap(d,h),h.texture.pmremVersion=d.pmremVersion,t.set(d,h),h.texture;if(h!==void 0)return h.texture;{const E=d.image;return g&&E&&E.height>0||S&&E&&c(E)?(i===null&&(i=new Ya(n)),h=g?i.fromEquirectangular(d):i.fromCubemap(d),h.texture.pmremVersion=d.pmremVersion,t.set(d,h),d.addEventListener("dispose",f),h.texture):null}}}return d}function r(d,p){return p===Sa?d.mapping=Li:p===Ta&&(d.mapping=mi),d}function c(d){let p=0;const g=6;for(let S=0;S<g;S++)d[S]!==void 0&&p++;return p===g}function l(d){const p=d.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:u}}function wh(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&Ol("WebGLRenderer: "+i+" extension not supported."),a}}}function Ch(n,e,t,i){const a={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete a[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function r(u,d){return a[d.id]===!0||(d.addEventListener("dispose",o),a[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(u){const d=[],p=u.index,g=u.attributes.position;let S=0;if(g===void 0)return;if(p!==null){const E=p.array;S=p.version;for(let A=0,C=E.length;A<C;A+=3){const N=E[A+0],y=E[A+1],R=E[A+2];d.push(N,y,y,R,R,N)}}else{const E=g.array;S=g.version;for(let A=0,C=E.length/3-1;A<C;A+=3){const N=A+0,y=A+1,R=A+2;d.push(N,y,y,R,R,N)}}const h=new(g.count>=65535?Rc:Dc)(d,1);h.version=S;const m=s.get(u);m&&e.remove(m),s.set(u,h)}function f(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:r,update:c,getWireframeAttribute:f}}function Ih(n,e,t){let i;function a(u){i=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,s,u*o),t.update(d,i,1)}function l(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,u*o,p),t.update(d,i,p))}function f(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,p);let S=0;for(let h=0;h<p;h++)S+=d[h];t.update(S,i,1)}this.setMode=a,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Rh(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=r*(s/3);break;case n.LINES:t.lines+=r*(s/2);break;case n.LINE_STRIP:t.lines+=r*(s-1);break;case n.LINE_LOOP:t.lines+=r*s;break;case n.POINTS:t.points+=r*s;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Dh(n,e,t){const i=new WeakMap,a=new yt;function s(o,r,c){const l=o.morphTargetInfluences,f=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=f!==void 0?f.length:0;let d=i.get(r);if(d===void 0||d.count!==u){let w=function(){R.dispose(),i.delete(r),r.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const p=r.morphAttributes.position!==void 0,g=r.morphAttributes.normal!==void 0,S=r.morphAttributes.color!==void 0,h=r.morphAttributes.position||[],m=r.morphAttributes.normal||[],E=r.morphAttributes.color||[];let A=0;p===!0&&(A=1),g===!0&&(A=2),S===!0&&(A=3);let C=r.attributes.position.count*A,N=1;C>e.maxTextureSize&&(N=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const y=new Float32Array(C*N*4*u),R=new Mr(y,C,N,u);R.type=On,R.needsUpdate=!0;const M=A*4;for(let O=0;O<u;O++){const T=h[O],I=m[O],V=E[O],W=C*N*4*O;for(let L=0;L<T.count;L++){const F=L*M;p===!0&&(a.fromBufferAttribute(T,L),y[W+F+0]=a.x,y[W+F+1]=a.y,y[W+F+2]=a.z,y[W+F+3]=0),g===!0&&(a.fromBufferAttribute(I,L),y[W+F+4]=a.x,y[W+F+5]=a.y,y[W+F+6]=a.z,y[W+F+7]=0),S===!0&&(a.fromBufferAttribute(V,L),y[W+F+8]=a.x,y[W+F+9]=a.y,y[W+F+10]=a.z,y[W+F+11]=V.itemSize===4?a.w:1)}}d={count:u,texture:R,size:new Qe(C,N)},i.set(r,d),r.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];const g=r.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Nh(n,e,t,i,a){let s=new WeakMap;function o(l){const f=a.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==f&&(e.update(d),s.set(d,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==f&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,f))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return d}function r(){s=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:r}}const Ph={[Cr]:"LINEAR_TONE_MAPPING",[wr]:"REINHARD_TONE_MAPPING",[Ar]:"CINEON_TONE_MAPPING",[ns]:"ACES_FILMIC_TONE_MAPPING",[yr]:"AGX_TONE_MAPPING",[Er]:"NEUTRAL_TONE_MAPPING",[br]:"CUSTOM_TONE_MAPPING"};function Lh(n,e,t,i,a){const s=new ln(e,t,{type:n,depthBuffer:i,stencilBuffer:a,depthTexture:i?new ui(e,t):void 0}),o=new ln(e,t,{type:kn,depthBuffer:!1,stencilBuffer:!1}),r=new Mi;r.setAttribute("position",new Rs([-1,3,0,-1,-1,0,3,-1,0],3)),r.setAttribute("uv",new Rs([0,2,0,0,2,0],2));const c=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Ve(r,c),f=new oa(-1,1,1,-1,0,1);let u=null,d=null,p=!1,g,S=null,h=[],m=!1;this.setSize=function(E,A){s.setSize(E,A),o.setSize(E,A);for(let C=0;C<h.length;C++){const N=h[C];N.setSize&&N.setSize(E,A)}},this.setEffects=function(E){h=E,m=h.length>0&&h[0].isRenderPass===!0;const A=s.width,C=s.height;for(let N=0;N<h.length;N++){const y=h[N];y.setSize&&y.setSize(A,C)}},this.begin=function(E,A){if(p||E.toneMapping===vn&&h.length===0)return!1;if(S=A,A!==null){const C=A.width,N=A.height;(s.width!==C||s.height!==N)&&this.setSize(C,N)}return m===!1&&E.setRenderTarget(s),g=E.toneMapping,E.toneMapping=vn,!0},this.hasRenderPass=function(){return m},this.end=function(E,A){E.toneMapping=g,p=!0;let C=s,N=o;for(let y=0;y<h.length;y++){const R=h[y];if(R.enabled!==!1&&(R.render(E,N,C,A),R.needsSwap!==!1)){const M=C;C=N,N=M}}if(u!==E.outputColorSpace||d!==E.toneMapping){u=E.outputColorSpace,d=E.toneMapping,c.defines={},dt.getTransfer(u)===ot&&(c.defines.SRGB_TRANSFER="");const y=Ph[d];y&&(c.defines[y]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(S),E.render(l,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),o.dispose(),r.dispose(),c.dispose()}}const jr=new Ga,Xa=new ui(1,1),qr=new Mr,Zr=new Pc,Kr=new Tr,Co=[],Io=[],Ro=new Float32Array(16),Do=new Float32Array(9),No=new Float32Array(4);function xi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let s=Co[a];if(s===void 0&&(s=new Float32Array(a),Co[a]=s),e!==0){i.toArray(s,0);for(let o=1,r=0;o!==e;++o)r+=t,n[o].toArray(s,r)}return s}function Rt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function da(n,e){let t=Io[e];t===void 0&&(t=new Int32Array(e),Io[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Uh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Oh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function Fh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function kh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function Bh(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Rt(t,i))return;No.set(i),n.uniformMatrix2fv(this.addr,!1,No),Dt(t,i)}}function zh(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Rt(t,i))return;Do.set(i),n.uniformMatrix3fv(this.addr,!1,Do),Dt(t,i)}}function Gh(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Rt(t,i))return;Ro.set(i),n.uniformMatrix4fv(this.addr,!1,Ro),Dt(t,i)}}function Hh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function Wh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function Yh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function Xh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function jh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function qh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function Zh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function Kh(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?(Xa.compareFunction=t.isReversedDepthBuffer()?es:ts,s=Xa):s=jr,t.setTexture2D(e||s,a)}function Qh(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Zr,a)}function $h(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||Kr,a)}function Jh(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||qr,a)}function ep(n){switch(n){case 5126:return Uh;case 35664:return Oh;case 35665:return Fh;case 35666:return kh;case 35674:return Bh;case 35675:return zh;case 35676:return Gh;case 5124:case 35670:return Hh;case 35667:case 35671:return Vh;case 35668:case 35672:return Wh;case 35669:case 35673:return Yh;case 5125:return Xh;case 36294:return jh;case 36295:return qh;case 36296:return Zh;case 35678:case 36198:case 36298:case 36306:case 35682:return Kh;case 35679:case 36299:case 36307:return Qh;case 35680:case 36300:case 36308:case 36293:return $h;case 36289:case 36303:case 36311:case 36292:return Jh}}function tp(n,e){n.uniform1fv(this.addr,e)}function np(n,e){const t=xi(e,this.size,2);n.uniform2fv(this.addr,t)}function ip(n,e){const t=xi(e,this.size,3);n.uniform3fv(this.addr,t)}function ap(n,e){const t=xi(e,this.size,4);n.uniform4fv(this.addr,t)}function sp(n,e){const t=xi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function op(n,e){const t=xi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rp(n,e){const t=xi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lp(n,e){n.uniform1iv(this.addr,e)}function cp(n,e){n.uniform2iv(this.addr,e)}function dp(n,e){n.uniform3iv(this.addr,e)}function fp(n,e){n.uniform4iv(this.addr,e)}function up(n,e){n.uniform1uiv(this.addr,e)}function hp(n,e){n.uniform2uiv(this.addr,e)}function pp(n,e){n.uniform3uiv(this.addr,e)}function mp(n,e){n.uniform4uiv(this.addr,e)}function gp(n,e,t){const i=this.cache,a=e.length,s=da(t,a);Rt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Xa:o=jr;for(let r=0;r!==a;++r)t.setTexture2D(e[r]||o,s[r])}function vp(n,e,t){const i=this.cache,a=e.length,s=da(t,a);Rt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==a;++o)t.setTexture3D(e[o]||Zr,s[o])}function _p(n,e,t){const i=this.cache,a=e.length,s=da(t,a);Rt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==a;++o)t.setTextureCube(e[o]||Kr,s[o])}function Mp(n,e,t){const i=this.cache,a=e.length,s=da(t,a);Rt(i,s)||(n.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==a;++o)t.setTexture2DArray(e[o]||qr,s[o])}function xp(n){switch(n){case 5126:return tp;case 35664:return np;case 35665:return ip;case 35666:return ap;case 35674:return sp;case 35675:return op;case 35676:return rp;case 5124:case 35670:return lp;case 35667:case 35671:return cp;case 35668:case 35672:return dp;case 35669:case 35673:return fp;case 5125:return up;case 36294:return hp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return vp;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return Mp}}class Sp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ep(t.type)}}class Tp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xp(t.type)}}class bp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let s=0,o=a.length;s!==o;++s){const r=a[s];r.setValue(e,t[r.id],i)}}}const Ca=/(\w+)(\])?(\[|\.)?/g;function Po(n,e){n.seq.push(e),n.map[e.id]=e}function Ep(n,e,t){const i=n.name,a=i.length;for(Ca.lastIndex=0;;){const s=Ca.exec(i),o=Ca.lastIndex;let r=s[1];const c=s[2]==="]",l=s[3];if(c&&(r=r|0),l===void 0||l==="["&&o+2===a){Po(t,l===void 0?new Sp(r,n,e):new Tp(r,n,e));break}else{let u=t.map[r];u===void 0&&(u=new bp(r),Po(t,u)),t=u}}}class Zi{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=e.getActiveUniform(t,o),c=e.getUniformLocation(t,r.name);Ep(r,c,this)}const a=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(o):s.push(o);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,o=t.length;s!==o;++s){const r=t[s],c=i[r.id];c.needsUpdate!==!1&&r.setValue(e,c.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,s=e.length;a!==s;++a){const o=e[a];o.id in t&&i.push(o)}return i}}function Lo(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const yp=37297;let Ap=0;function wp(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=a;o<s;o++){const r=o+1;i.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return i.join(`
`)}const Uo=new Xe;function Cp(n){dt._getMatrix(Uo,dt.workingColorSpace,n);const e=`mat3( ${Uo.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ir:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Oo(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+wp(n.getShaderSource(e),r)}else return s}function Ip(n,e){const t=Cp(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Rp={[Cr]:"Linear",[wr]:"Reinhard",[Ar]:"Cineon",[ns]:"ACESFilmic",[yr]:"AgX",[Er]:"Neutral",[br]:"Custom"};function Dp(n,e){const t=Rp[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wi=new Q;function Np(){dt.getLuminanceCoefficients(Wi);const n=Wi.x.toFixed(4),e=Wi.y.toFixed(4),t=Wi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ci).join(`
`)}function Lp(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Up(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(e,a),o=s.name;let r=1;s.type===n.FLOAT_MAT2&&(r=2),s.type===n.FLOAT_MAT3&&(r=3),s.type===n.FLOAT_MAT4&&(r=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:r}}return t}function Ci(n){return n!==""}function Fo(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ko(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Op=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(n){return n.replace(Op,kp)}const Fp=new Map;function kp(n,e){let t=Fe[e];if(t===void 0){const i=Fp.get(e);if(i!==void 0)t=Fe[i],Ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ja(t)}const Bp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bo(n){return n.replace(Bp,zp)}function zp(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function zo(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Gp={[ji]:"SHADOWMAP_TYPE_PCF",[wi]:"SHADOWMAP_TYPE_VSM"};function Hp(n){return Gp[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Vp={[Li]:"ENVMAP_TYPE_CUBE",[mi]:"ENVMAP_TYPE_CUBE",[ra]:"ENVMAP_TYPE_CUBE_UV"};function Wp(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Vp[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Yp={[mi]:"ENVMAP_MODE_REFRACTION"};function Xp(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Yp[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const jp={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[Oc]:"ENVMAP_BLENDING_MIX",[Uc]:"ENVMAP_BLENDING_ADD"};function qp(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jp[n.combine]||"ENVMAP_BLENDING_NONE"}function Zp(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Kp(n,e,t,i){const a=n.getContext(),s=t.defines;let o=t.vertexShader,r=t.fragmentShader;const c=Hp(t),l=Wp(t),f=Xp(t),u=qp(t),d=Zp(t),p=Pp(t),g=Lp(s),S=a.createProgram();let h,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ci).join(`
`),h.length>0&&(h+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ci).join(`
`),m.length>0&&(m+=`
`)):(h=[zo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ci).join(`
`),m=[zo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vn?"#define TONE_MAPPING":"",t.toneMapping!==vn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==vn?Dp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Ip("linearToOutputTexel",t.outputColorSpace),Np(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ci).join(`
`)),o=ja(o),o=Fo(o,t),o=ko(o,t),r=ja(r),r=Fo(r,t),r=ko(r,t),o=Bo(o),r=Bo(r),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,h=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,m=["#define varying in",t.glslVersion===po?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const A=E+h+o,C=E+m+r,N=Lo(a,a.VERTEX_SHADER,A),y=Lo(a,a.FRAGMENT_SHADER,C);a.attachShader(S,N),a.attachShader(S,y),t.index0AttributeName!==void 0?a.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(S,0,"position"),a.linkProgram(S);function R(T){if(n.debug.checkShaderErrors){const I=a.getProgramInfoLog(S)||"",V=a.getShaderInfoLog(N)||"",W=a.getShaderInfoLog(y)||"",L=I.trim(),F=V.trim(),B=W.trim();let $=!0,te=!0;if(a.getProgramParameter(S,a.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,S,N,y);else{const xe=Oo(a,N,"vertex"),Ce=Oo(a,y,"fragment");rt("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(S,a.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+xe+`
`+Ce)}else L!==""?Ze("WebGLProgram: Program Info Log:",L):(F===""||B==="")&&(te=!1);te&&(T.diagnostics={runnable:$,programLog:L,vertexShader:{log:F,prefix:h},fragmentShader:{log:B,prefix:m}})}a.deleteShader(N),a.deleteShader(y),M=new Zi(a,S),w=Up(a,S)}let M;this.getUniforms=function(){return M===void 0&&R(this),M};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=a.getProgramParameter(S,yp)),O},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ap++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=N,this.fragmentShader=y,this}let Qp=0;class $p{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Jp(e),t.set(e,i)),i}}class Jp{constructor(e){this.id=Qp++,this.code=e,this.usedTimes=0}}function em(n){return n===pi||n===ka||n===Ba}function tm(n,e,t,i,a,s){const o=new Nc,r=new $p,c=new Set,l=[],f=new Map,u=i.logarithmicDepthBuffer;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function S(M,w,O,T,I,V){const W=T.fog,L=I.geometry,F=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,B=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,$=e.get(M.envMap||F,B),te=$&&$.mapping===ra?$.image.height:null,xe=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&Ze("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const Ce=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Se=Ce!==void 0?Ce.length:0;let De=0;L.morphAttributes.position!==void 0&&(De=1),L.morphAttributes.normal!==void 0&&(De=2),L.morphAttributes.color!==void 0&&(De=3);let $e,Be,K,pe;if(xe){const Le=mn[xe];$e=Le.vertexShader,Be=Le.fragmentShader}else $e=M.vertexShader,Be=M.fragmentShader,r.update(M),K=r.getVertexShaderID(M),pe=r.getFragmentShaderID(M);const se=n.getRenderTarget(),Ie=n.state.buffers.depth.getReversed(),Pe=I.isInstancedMesh===!0,Re=I.isBatchedMesh===!0,ft=!!M.map,We=!!M.matcap,Je=!!$,lt=!!M.aoMap,He=!!M.lightMap,At=!!M.bumpMap,ut=!!M.normalMap,Xt=!!M.displacementMap,P=!!M.emissiveMap,wt=!!M.metalnessMap,Ye=!!M.roughnessMap,at=M.anisotropy>0,de=M.clearcoat>0,mt=M.dispersion>0,b=M.iridescence>0,v=M.sheen>0,k=M.transmission>0,j=at&&!!M.anisotropyMap,ee=de&&!!M.clearcoatMap,ne=de&&!!M.clearcoatNormalMap,ce=de&&!!M.clearcoatRoughnessMap,Y=b&&!!M.iridescenceMap,q=b&&!!M.iridescenceThicknessMap,me=v&&!!M.sheenColorMap,_e=v&&!!M.sheenRoughnessMap,oe=!!M.specularMap,ie=!!M.specularColorMap,Ne=!!M.specularIntensityMap,Oe=k&&!!M.transmissionMap,qe=k&&!!M.thicknessMap,D=!!M.gradientMap,ae=!!M.alphaMap,X=M.alphaTest>0,ge=!!M.alphaHash,re=!!M.extensions;let J=vn;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(J=n.toneMapping);const ye={shaderID:xe,shaderType:M.type,shaderName:M.name,vertexShader:$e,fragmentShader:Be,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Re,batchingColor:Re&&I._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&I.instanceColor!==null,instancingMorph:Pe&&I.morphTexture!==null,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ft,matcap:We,envMap:Je,envMapMode:Je&&$.mapping,envMapCubeUVHeight:te,aoMap:lt,lightMap:He,bumpMap:At,normalMap:ut,displacementMap:Xt,emissiveMap:P,normalMapObjectSpace:ut&&M.normalMapType===Cc,normalMapTangentSpace:ut&&M.normalMapType===uo,packedNormalMap:ut&&M.normalMapType===uo&&em(M.normalMap.format),metalnessMap:wt,roughnessMap:Ye,anisotropy:at,anisotropyMap:j,clearcoat:de,clearcoatMap:ee,clearcoatNormalMap:ne,clearcoatRoughnessMap:ce,dispersion:mt,iridescence:b,iridescenceMap:Y,iridescenceThicknessMap:q,sheen:v,sheenColorMap:me,sheenRoughnessMap:_e,specularMap:oe,specularColorMap:ie,specularIntensityMap:Ne,transmission:k,transmissionMap:Oe,thicknessMap:qe,gradientMap:D,opaque:M.transparent===!1&&M.blending===qi&&M.alphaToCoverage===!1,alphaMap:ae,alphaTest:X,alphaHash:ge,combine:M.combine,mapUv:ft&&g(M.map.channel),aoMapUv:lt&&g(M.aoMap.channel),lightMapUv:He&&g(M.lightMap.channel),bumpMapUv:At&&g(M.bumpMap.channel),normalMapUv:ut&&g(M.normalMap.channel),displacementMapUv:Xt&&g(M.displacementMap.channel),emissiveMapUv:P&&g(M.emissiveMap.channel),metalnessMapUv:wt&&g(M.metalnessMap.channel),roughnessMapUv:Ye&&g(M.roughnessMap.channel),anisotropyMapUv:j&&g(M.anisotropyMap.channel),clearcoatMapUv:ee&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ne&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:q&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:me&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:_e&&g(M.sheenRoughnessMap.channel),specularMapUv:oe&&g(M.specularMap.channel),specularColorMapUv:ie&&g(M.specularColorMap.channel),specularIntensityMapUv:Ne&&g(M.specularIntensityMap.channel),transmissionMapUv:Oe&&g(M.transmissionMap.channel),thicknessMapUv:qe&&g(M.thicknessMap.channel),alphaMapUv:ae&&g(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ut||at),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(ft||ae),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&ut===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ie,skinning:I.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:De,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:J,decodeVideoTexture:ft&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===ot,decodeVideoTextureEmissive:P&&M.emissiveMap.isVideoTexture===!0&&dt.getTransfer(M.emissiveMap.colorSpace)===ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===tn,flipSided:M.side===Qt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:re&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&M.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function h(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const O in M.defines)w.push(O),w.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(m(w,M),E(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function E(M,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),M.push(o.mask)}function A(M){const w=p[M.type];let O;if(w){const T=mn[w];O=xr.clone(T.uniforms)}else O=M.uniforms;return O}function C(M,w){let O=f.get(w);return O!==void 0?++O.usedTimes:(O=new Kp(n,w,M,a),l.push(O),f.set(w,O)),O}function N(M){if(--M.usedTimes===0){const w=l.indexOf(M);l[w]=l[l.length-1],l.pop(),f.delete(M.cacheKey),M.destroy()}}function y(M){r.remove(M)}function R(){r.dispose()}return{getParameters:S,getProgramCacheKey:h,getUniforms:A,acquireProgram:C,releaseProgram:N,releaseShaderCache:y,programs:l,dispose:R}}function nm(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let r=n.get(o);return r===void 0&&(r={},n.set(o,r)),r}function i(o){n.delete(o)}function a(o,r,c){n.get(o)[r]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function im(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Go(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ho(){const n=[];let e=0;const t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function r(d,p,g,S,h,m){let E=n[e];return E===void 0?(E={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:h,group:m},n[e]=E):(E.id=d.id,E.object=d,E.geometry=p,E.material=g,E.materialVariant=o(d),E.groupOrder=S,E.renderOrder=d.renderOrder,E.z=h,E.group=m),e++,E}function c(d,p,g,S,h,m){const E=r(d,p,g,S,h,m);g.transmission>0?i.push(E):g.transparent===!0?a.push(E):t.push(E)}function l(d,p,g,S,h,m){const E=r(d,p,g,S,h,m);g.transmission>0?i.unshift(E):g.transparent===!0?a.unshift(E):t.unshift(E)}function f(d,p){t.length>1&&t.sort(d||im),i.length>1&&i.sort(p||Go),a.length>1&&a.sort(p||Go)}function u(){for(let d=e,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:c,unshift:l,finish:u,sort:f}}function am(){let n=new WeakMap;function e(i,a){const s=n.get(i);let o;return s===void 0?(o=new Ho,n.set(i,[o])):a>=s.length?(o=new Ho,s.push(o)):o=s[a],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function sm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new Ee};break;case"SpotLight":t={position:new Q,direction:new Q,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function om(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let rm=0;function lm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function cm(n){const e=new sm,t=om(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Q);const a=new Q,s=new Gt,o=new Gt;function r(l){let f=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,S=0,h=0,m=0,E=0,A=0,C=0,N=0,y=0,R=0;l.sort(lm);for(let w=0,O=l.length;w<O;w++){const T=l[w],I=T.color,V=T.intensity,W=T.distance;let L=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===pi?L=T.shadow.map.texture:L=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)f+=I.r*V,u+=I.g*V,d+=I.b*V;else if(T.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(T.sh.coefficients[F],V);R++}else if(T.isDirectionalLight){const F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const B=T.shadow,$=t.get(T);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=L,i.directionalShadowMatrix[p]=T.shadow.matrix,E++}i.directional[p]=F,p++}else if(T.isSpotLight){const F=e.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(I).multiplyScalar(V),F.distance=W,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,i.spot[S]=F;const B=T.shadow;if(T.map&&(i.spotLightMap[N]=T.map,N++,B.updateMatrices(T),T.castShadow&&y++),i.spotLightMatrix[S]=B.matrix,T.castShadow){const $=t.get(T);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,i.spotShadow[S]=$,i.spotShadowMap[S]=L,C++}S++}else if(T.isRectAreaLight){const F=e.get(T);F.color.copy(I).multiplyScalar(V),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),i.rectArea[h]=F,h++}else if(T.isPointLight){const F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){const B=T.shadow,$=t.get(T);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,$.shadowCameraNear=B.camera.near,$.shadowCameraFar=B.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=T.shadow.matrix,A++}i.point[g]=F,g++}else if(T.isHemisphereLight){const F=e.get(T);F.skyColor.copy(T.color).multiplyScalar(V),F.groundColor.copy(T.groundColor).multiplyScalar(V),i.hemi[m]=F,m++}}h>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;const M=i.hash;(M.directionalLength!==p||M.pointLength!==g||M.spotLength!==S||M.rectAreaLength!==h||M.hemiLength!==m||M.numDirectionalShadows!==E||M.numPointShadows!==A||M.numSpotShadows!==C||M.numSpotMaps!==N||M.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=S,i.rectArea.length=h,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=C+N-y,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=R,M.directionalLength=p,M.pointLength=g,M.spotLength=S,M.rectAreaLength=h,M.hemiLength=m,M.numDirectionalShadows=E,M.numPointShadows=A,M.numSpotShadows=C,M.numSpotMaps=N,M.numLightProbes=R,i.version=rm++)}function c(l,f){let u=0,d=0,p=0,g=0,S=0;const h=f.matrixWorldInverse;for(let m=0,E=l.length;m<E;m++){const A=l[m];if(A.isDirectionalLight){const C=i.directional[u];C.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(h),u++}else if(A.isSpotLight){const C=i.spot[p];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(h),C.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(h),p++}else if(A.isRectAreaLight){const C=i.rectArea[g];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(h),o.identity(),s.copy(A.matrixWorld),s.premultiply(h),o.extractRotation(s),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){const C=i.point[d];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(h),d++}else if(A.isHemisphereLight){const C=i.hemi[S];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(h),S++}}}return{setup:r,setupView:c,state:i}}function Vo(n){const e=new cm(n),t=[],i=[],a=[];function s(d){u.camera=d,t.length=0,i.length=0,a.length=0}function o(d){t.push(d)}function r(d){i.push(d)}function c(d){a.push(d)}function l(){e.setup(t)}function f(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:f,pushLight:o,pushShadow:r,pushLightProbeGrid:c}}function dm(n){let e=new WeakMap;function t(a,s=0){const o=e.get(a);let r;return o===void 0?(r=new Vo(n),e.set(a,[r])):s>=o.length?(r=new Vo(n),o.push(r)):r=o[s],r}function i(){e=new WeakMap}return{get:t,dispose:i}}const fm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,um=`uniform sampler2D shadow_pass;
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
}`,hm=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],pm=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Wo=new Gt,bi=new Q,Ia=new Q;function mm(n,e,t){let i=new lr;const a=new Qe,s=new Qe,o=new yt,r=new rc,c=new lc,l={},f=t.maxTextureSize,u={[an]:Qt,[Qt]:an,[tn]:tn},d=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:fm,fragmentShader:um}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Mi;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Ve(g,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ji;let m=this.type;this.render=function(y,R,M){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||y.length===0)return;this.type===cc&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ji);const w=n.getRenderTarget(),O=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),I=n.state;I.setBlending(En),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const V=m!==this.type;V&&R.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(L=>L.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,L=y.length;W<L;W++){const F=y[W],B=F.shadow;if(B===void 0){Ze("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);const $=B.getFrameExtents();a.multiply($),s.copy(B.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/$.x),a.x=s.x*$.x,B.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/$.y),a.y=s.y*$.y,B.mapSize.y=s.y));const te=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=te,B.map===null||V===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===wi){if(F.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ln(a.x,a.y,{format:pi,type:kn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new ui(a.x,a.y,On),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=hi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Tn,B.map.depthTexture.magFilter=Tn}else F.isPointLight?(B.map=new Xr(a.x),B.map.depthTexture=new dc(a.x,Qn)):(B.map=new ln(a.x,a.y),B.map.depthTexture=new ui(a.x,a.y,Qn)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=hi,this.type===ji?(B.map.depthTexture.compareFunction=te?es:ts,B.map.depthTexture.minFilter=Ct,B.map.depthTexture.magFilter=Ct):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Tn,B.map.depthTexture.magFilter=Tn);B.camera.updateProjectionMatrix()}const xe=B.map.isWebGLCubeRenderTarget?6:1;for(let Ce=0;Ce<xe;Ce++){if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(B.map),n.clear());const Se=B.getViewport(Ce);o.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),I.viewport(o)}if(F.isPointLight){const Se=B.camera,De=B.matrix,$e=F.distance||Se.far;$e!==Se.far&&(Se.far=$e,Se.updateProjectionMatrix()),bi.setFromMatrixPosition(F.matrixWorld),Se.position.copy(bi),Ia.copy(Se.position),Ia.add(hm[Ce]),Se.up.copy(pm[Ce]),Se.lookAt(Ia),Se.updateMatrixWorld(),De.makeTranslation(-bi.x,-bi.y,-bi.z),Wo.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Wo,Se.coordinateSystem,Se.reversedDepth)}else B.updateMatrices(F);i=B.getFrustum(),C(R,M,B.camera,F,this.type)}B.isPointLightShadow!==!0&&this.type===wi&&E(B,M),B.needsUpdate=!1}m=this.type,h.needsUpdate=!1,n.setRenderTarget(w,O,T)};function E(y,R){const M=e.update(S);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new ln(a.x,a.y,{format:pi,type:kn})),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(R,null,M,d,S,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(R,null,M,p,S,null)}function A(y,R,M,w){let O=null;const T=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(T!==void 0)O=T;else if(O=M.isPointLight===!0?c:r,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const I=O.uuid,V=R.uuid;let W=l[I];W===void 0&&(W={},l[I]=W);let L=W[V];L===void 0&&(L=O.clone(),W[V]=L,R.addEventListener("dispose",N)),O=L}if(O.visible=R.visible,O.wireframe=R.wireframe,w===wi?O.side=R.shadowSide!==null?R.shadowSide:R.side:O.side=R.shadowSide!==null?R.shadowSide:u[R.side],O.alphaMap=R.alphaMap,O.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,O.map=R.map,O.clipShadows=R.clipShadows,O.clippingPlanes=R.clippingPlanes,O.clipIntersection=R.clipIntersection,O.displacementMap=R.displacementMap,O.displacementScale=R.displacementScale,O.displacementBias=R.displacementBias,O.wireframeLinewidth=R.wireframeLinewidth,O.linewidth=R.linewidth,M.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const I=n.properties.get(O);I.light=M}return O}function C(y,R,M,w,O){if(y.visible===!1)return;if(y.layers.test(R.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&O===wi)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);const V=e.update(y),W=y.material;if(Array.isArray(W)){const L=V.groups;for(let F=0,B=L.length;F<B;F++){const $=L[F],te=W[$.materialIndex];if(te&&te.visible){const xe=A(y,te,w,O);y.onBeforeShadow(n,y,R,M,V,xe,$),n.renderBufferDirect(M,null,V,xe,y,$),y.onAfterShadow(n,y,R,M,V,xe,$)}}}else if(W.visible){const L=A(y,W,w,O);y.onBeforeShadow(n,y,R,M,V,L,null),n.renderBufferDirect(M,null,V,L,y,null),y.onAfterShadow(n,y,R,M,V,L,null)}}const I=y.children;for(let V=0,W=I.length;V<W;V++)C(I[V],R,M,w,O)}function N(y){y.target.removeEventListener("dispose",N);for(const M in l){const w=l[M],O=y.target.uuid;O in w&&(w[O].dispose(),delete w[O])}}}function gm(n,e){function t(){let D=!1;const ae=new yt;let X=null;const ge=new yt(0,0,0,0);return{setMask:function(re){X!==re&&!D&&(n.colorMask(re,re,re,re),X=re)},setLocked:function(re){D=re},setClear:function(re,J,ye,Le,_t){_t===!0&&(re*=Le,J*=Le,ye*=Le),ae.set(re,J,ye,Le),ge.equals(ae)===!1&&(n.clearColor(re,J,ye,Le),ge.copy(ae))},reset:function(){D=!1,X=null,ge.set(-1,0,0,0)}}}function i(){let D=!1,ae=!1,X=null,ge=null,re=null;return{setReversed:function(J){if(ae!==J){const ye=e.get("EXT_clip_control");J?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),ae=J;const Le=re;re=null,this.setClear(Le)}},getReversed:function(){return ae},setTest:function(J){J?se(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(J){X!==J&&!D&&(n.depthMask(J),X=J)},setFunc:function(J){if(ae&&(J=kc[J]),ge!==J){switch(J){case Ec:n.depthFunc(n.NEVER);break;case bc:n.depthFunc(n.ALWAYS);break;case Tc:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case Sc:n.depthFunc(n.EQUAL);break;case xc:n.depthFunc(n.GEQUAL);break;case Mc:n.depthFunc(n.GREATER);break;case _c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=J}},setLocked:function(J){D=J},setClear:function(J){re!==J&&(re=J,ae&&(J=1-J),n.clearDepth(J))},reset:function(){D=!1,X=null,ge=null,re=null,ae=!1}}}function a(){let D=!1,ae=null,X=null,ge=null,re=null,J=null,ye=null,Le=null,_t=null;return{setTest:function(et){D||(et?se(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(et){ae!==et&&!D&&(n.stencilMask(et),ae=et)},setFunc:function(et,Mn,fn){(X!==et||ge!==Mn||re!==fn)&&(n.stencilFunc(et,Mn,fn),X=et,ge=Mn,re=fn)},setOp:function(et,Mn,fn){(J!==et||ye!==Mn||Le!==fn)&&(n.stencilOp(et,Mn,fn),J=et,ye=Mn,Le=fn)},setLocked:function(et){D=et},setClear:function(et){_t!==et&&(n.clearStencil(et),_t=et)},reset:function(){D=!1,ae=null,X=null,ge=null,re=null,J=null,ye=null,Le=null,_t=null}}}const s=new t,o=new i,r=new a,c=new WeakMap,l=new WeakMap;let f={},u={},d={},p=new WeakMap,g=[],S=null,h=!1,m=null,E=null,A=null,C=null,N=null,y=null,R=null,M=new Ee(0,0,0),w=0,O=!1,T=null,I=null,V=null,W=null,L=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,$=0;const te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(te)[1]),B=$>=1):te.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),B=$>=2);let xe=null,Ce={};const Se=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),$e=new yt().fromArray(Se),Be=new yt().fromArray(De);function K(D,ae,X,ge){const re=new Uint8Array(4),J=n.createTexture();n.bindTexture(D,J),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<X;ye++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(ae+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return J}const pe={};pe[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),se(n.DEPTH_TEST),o.setFunc(Ds),At(!1),ut(lo),se(n.CULL_FACE),lt(En);function se(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function Ie(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function Pe(D,ae){return d[D]!==ae?(n.bindFramebuffer(D,ae),d[D]=ae,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ae),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function Re(D,ae){let X=g,ge=!1;if(D){X=p.get(ae),X===void 0&&(X=[],p.set(ae,X));const re=D.textures;if(X.length!==re.length||X[0]!==n.COLOR_ATTACHMENT0){for(let J=0,ye=re.length;J<ye;J++)X[J]=n.COLOR_ATTACHMENT0+J;X.length=re.length,ge=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ge=!0);ge&&n.drawBuffers(X)}function ft(D){return S!==D?(n.useProgram(D),S=D,!0):!1}const We={[Si]:n.FUNC_ADD,[kl]:n.FUNC_SUBTRACT,[Fl]:n.FUNC_REVERSE_SUBTRACT};We[Bc]=n.MIN,We[zc]=n.MAX;const Je={[Jl]:n.ZERO,[$l]:n.ONE,[Ql]:n.SRC_COLOR,[Kl]:n.SRC_ALPHA,[Zl]:n.SRC_ALPHA_SATURATE,[ql]:n.DST_COLOR,[jl]:n.DST_ALPHA,[Xl]:n.ONE_MINUS_SRC_COLOR,[Yl]:n.ONE_MINUS_SRC_ALPHA,[Wl]:n.ONE_MINUS_DST_COLOR,[Vl]:n.ONE_MINUS_DST_ALPHA,[Hl]:n.CONSTANT_COLOR,[Gl]:n.ONE_MINUS_CONSTANT_COLOR,[zl]:n.CONSTANT_ALPHA,[Bl]:n.ONE_MINUS_CONSTANT_ALPHA};function lt(D,ae,X,ge,re,J,ye,Le,_t,et){if(D===En){h===!0&&(Ie(n.BLEND),h=!1);return}if(h===!1&&(se(n.BLEND),h=!0),D!==wc){if(D!==m||et!==O){if((E!==Si||N!==Si)&&(n.blendEquation(n.FUNC_ADD),E=Si,N=Si),et)switch(D){case qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ui:n.blendFunc(n.ONE,n.ONE);break;case fo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case co:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",D);break}else switch(D){case qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ui:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fo:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case co:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",D);break}A=null,C=null,y=null,R=null,M.set(0,0,0),w=0,m=D,O=et}return}re=re||ae,J=J||X,ye=ye||ge,(ae!==E||re!==N)&&(n.blendEquationSeparate(We[ae],We[re]),E=ae,N=re),(X!==A||ge!==C||J!==y||ye!==R)&&(n.blendFuncSeparate(Je[X],Je[ge],Je[J],Je[ye]),A=X,C=ge,y=J,R=ye),(Le.equals(M)===!1||_t!==w)&&(n.blendColor(Le.r,Le.g,Le.b,_t),M.copy(Le),w=_t),m=D,O=!1}function He(D,ae){D.side===tn?Ie(n.CULL_FACE):se(n.CULL_FACE);let X=D.side===Qt;ae&&(X=!X),At(X),D.blending===qi&&D.transparent===!1?lt(En):lt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const ge=D.stencilWrite;r.setTest(ge),ge&&(r.setMask(D.stencilWriteMask),r.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),r.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),P(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(D){T!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),T=D)}function ut(D){D!==yc?(se(n.CULL_FACE),D!==I&&(D===lo?n.cullFace(n.BACK):D===Ac?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),I=D}function Xt(D){D!==V&&(B&&n.lineWidth(D),V=D)}function P(D,ae,X){D?(se(n.POLYGON_OFFSET_FILL),(W!==ae||L!==X)&&(W=ae,L=X,o.getReversed()&&(ae=-ae),n.polygonOffset(ae,X))):Ie(n.POLYGON_OFFSET_FILL)}function wt(D){D?se(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function Ye(D){D===void 0&&(D=n.TEXTURE0+F-1),xe!==D&&(n.activeTexture(D),xe=D)}function at(D,ae,X){X===void 0&&(xe===null?X=n.TEXTURE0+F-1:X=xe);let ge=Ce[X];ge===void 0&&(ge={type:void 0,texture:void 0},Ce[X]=ge),(ge.type!==D||ge.texture!==ae)&&(xe!==X&&(n.activeTexture(X),xe=X),n.bindTexture(D,ae||pe[D]),ge.type=D,ge.texture=ae)}function de(){const D=Ce[xe];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function mt(){try{n.compressedTexImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function b(){try{n.compressedTexImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function v(){try{n.texSubImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function k(){try{n.texSubImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function ne(){try{n.texStorage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function ce(){try{n.texStorage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function Y(){try{n.texImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function q(){try{n.texImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function me(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function _e(D,ae){u[D]!==ae&&(n.pixelStorei(D,ae),u[D]=ae)}function oe(D){$e.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),$e.copy(D))}function ie(D){Be.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Be.copy(D))}function Ne(D,ae){let X=l.get(ae);X===void 0&&(X=new WeakMap,l.set(ae,X));let ge=X.get(D);ge===void 0&&(ge=n.getUniformBlockIndex(ae,D.name),X.set(D,ge))}function Oe(D,ae){const ge=l.get(ae).get(D);c.get(ae)!==ge&&(n.uniformBlockBinding(ae,ge,D.__bindingPointIndex),c.set(ae,ge))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},xe=null,Ce={},d={},p=new WeakMap,g=[],S=null,h=!1,m=null,E=null,A=null,C=null,N=null,y=null,R=null,M=new Ee(0,0,0),w=0,O=!1,T=null,I=null,V=null,W=null,L=null,$e.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:se,disable:Ie,bindFramebuffer:Pe,drawBuffers:Re,useProgram:ft,setBlending:lt,setMaterial:He,setFlipSided:At,setCullFace:ut,setLineWidth:Xt,setPolygonOffset:P,setScissorTest:wt,activeTexture:Ye,bindTexture:at,unbindTexture:de,compressedTexImage2D:mt,compressedTexImage3D:b,texImage2D:Y,texImage3D:q,pixelStorei:_e,getParameter:me,updateUBOMapping:Ne,uniformBlockBinding:Oe,texStorage2D:ne,texStorage3D:ce,texSubImage2D:v,texSubImage3D:k,compressedTexSubImage2D:j,compressedTexSubImage3D:ee,scissor:oe,viewport:ie,reset:qe}}function vm(n,e,t,i,a,s,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,f=new WeakMap,u=new Set;let d;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(b,v){return g?new OffscreenCanvas(b,v):Lc("canvas")}function h(b,v,k){let j=1;const ee=mt(b);if((ee.width>k||ee.height>k)&&(j=k/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const ne=Math.floor(j*ee.width),ce=Math.floor(j*ee.height);d===void 0&&(d=S(ne,ce));const Y=v?S(ne,ce):d;return Y.width=ne,Y.height=ce,Y.getContext("2d").drawImage(b,0,0,ne,ce),Ze("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ne+"x"+ce+")."),Y}else return"data"in b&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),b;return b}function m(b){return b.generateMipmaps}function E(b){n.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(b,v,k,j,ee,ne=!1){if(b!==null){if(n[b]!==void 0)return n[b];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ce;j&&(ce=e.get("EXT_texture_norm16"),ce||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8),k===n.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),k===n.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),v===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8),k===n.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),k===n.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),k===n.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),v===n.RGBA){const q=ne?Ir:dt.getTransfer(ee);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=q===ot?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),k===n.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function N(b,v){let k;return b?v===null||v===Qn||v===Pi?k=n.DEPTH24_STENCIL8:v===On?k=n.DEPTH32F_STENCIL8:v===ea&&(k=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Qn||v===Pi?k=n.DEPTH_COMPONENT24:v===On?k=n.DEPTH_COMPONENT32F:v===ea&&(k=n.DEPTH_COMPONENT16),k}function y(b,v){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Tn&&b.minFilter!==Ct?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function R(b){const v=b.target;v.removeEventListener("dispose",R),w(v),v.isVideoTexture&&f.delete(v),v.isHTMLTexture&&u.delete(v)}function M(b){const v=b.target;v.removeEventListener("dispose",M),T(v)}function w(b){const v=i.get(b);if(v.__webglInit===void 0)return;const k=b.source,j=p.get(k);if(j){const ee=j[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&O(b),Object.keys(j).length===0&&p.delete(k)}i.remove(b)}function O(b){const v=i.get(b);n.deleteTexture(v.__webglTexture);const k=b.source,j=p.get(k);delete j[v.__cacheKey],o.memory.textures--}function T(b){const v=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let ee=0;ee<v.__webglFramebuffer[j].length;ee++)n.deleteFramebuffer(v.__webglFramebuffer[j][ee]);else n.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)n.deleteFramebuffer(v.__webglFramebuffer[j]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const k=b.textures;for(let j=0,ee=k.length;j<ee;j++){const ne=i.get(k[j]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(k[j])}i.remove(b)}let I=0;function V(){I=0}function W(){return I}function L(b){I=b}function F(){const b=I;return b>=a.maxTextures&&Ze("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+a.maxTextures),I+=1,b}function B(b){const v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function $(b,v){const k=i.get(b);if(b.isVideoTexture&&at(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&k.__version!==b.version){const j=b.image;if(j===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(k,b,v);return}}else b.isExternalTexture&&(k.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function te(b,v){const k=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&k.__version!==b.version){Ie(k,b,v);return}else b.isExternalTexture&&(k.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function xe(b,v){const k=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&k.__version!==b.version){Ie(k,b,v);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function Ce(b,v){const k=i.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&k.__version!==b.version){Pe(k,b,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}const Se={[$n]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[dr]:n.MIRRORED_REPEAT},De={[Tn]:n.NEAREST,[fr]:n.NEAREST_MIPMAP_NEAREST,[Ai]:n.NEAREST_MIPMAP_LINEAR,[Ct]:n.LINEAR,[Xi]:n.LINEAR_MIPMAP_NEAREST,[on]:n.LINEAR_MIPMAP_LINEAR},$e={[sc]:n.NEVER,[ac]:n.ALWAYS,[ic]:n.LESS,[ts]:n.LEQUAL,[nc]:n.EQUAL,[es]:n.GEQUAL,[tc]:n.GREATER,[ec]:n.NOTEQUAL};function Be(b,v){if(v.type===On&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ct||v.magFilter===Xi||v.magFilter===Ai||v.magFilter===on||v.minFilter===Ct||v.minFilter===Xi||v.minFilter===Ai||v.minFilter===on)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,Se[v.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Se[v.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Se[v.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,De[v.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,De[v.minFilter]),v.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,$e[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Tn||v.minFilter!==Ai&&v.minFilter!==on||v.type===On&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function K(b,v){let k=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",R));const j=v.source;let ee=p.get(j);ee===void 0&&(ee={},p.set(j,ee));const ne=B(v);if(ne!==b.__cacheKey){ee[ne]===void 0&&(ee[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ee[ne].usedTimes++;const ce=ee[b.__cacheKey];ce!==void 0&&(ee[b.__cacheKey].usedTimes--,ce.usedTimes===0&&O(v)),b.__cacheKey=ne,b.__webglTexture=ee[ne].texture}return k}function pe(b,v,k){return Math.floor(Math.floor(b/k)/v)}function se(b,v,k,j){const ne=b.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,j,v.data);else{ne.sort((_e,oe)=>_e.start-oe.start);let ce=0;for(let _e=1;_e<ne.length;_e++){const oe=ne[ce],ie=ne[_e],Ne=oe.start+oe.count,Oe=pe(ie.start,v.width,4),qe=pe(oe.start,v.width,4);ie.start<=Ne+1&&Oe===qe&&pe(ie.start+ie.count-1,v.width,4)===Oe?oe.count=Math.max(oe.count,ie.start+ie.count-oe.start):(++ce,ne[ce]=ie)}ne.length=ce+1;const Y=t.getParameter(n.UNPACK_ROW_LENGTH),q=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let _e=0,oe=ne.length;_e<oe;_e++){const ie=ne[_e],Ne=Math.floor(ie.start/4),Oe=Math.ceil(ie.count/4),qe=Ne%v.width,D=Math.floor(Ne/v.width),ae=Oe,X=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,qe,D,ae,X,k,j,v.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Ie(b,v,k){let j=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=n.TEXTURE_3D);const ee=K(b,v),ne=v.source;t.bindTexture(j,b.__webglTexture,n.TEXTURE0+k);const ce=i.get(ne);if(ne.version!==ce.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const X=dt.getPrimaries(dt.workingColorSpace),ge=v.colorSpace===Yn?null:dt.getPrimaries(v.colorSpace),re=v.colorSpace===Yn||X===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let q=h(v.image,!1,a.maxTextureSize);q=de(v,q);const me=s.convert(v.format,v.colorSpace),_e=s.convert(v.type);let oe=C(v.internalFormat,me,_e,v.normalized,v.colorSpace,v.isVideoTexture);Be(j,v);let ie;const Ne=v.mipmaps,Oe=v.isVideoTexture!==!0,qe=ce.__version===void 0||ee===!0,D=ne.dataReady,ae=y(v,q);if(v.isDepthTexture)oe=N(v.format===li,v.type),qe&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,oe,q.width,q.height):t.texImage2D(n.TEXTURE_2D,0,oe,q.width,q.height,0,me,_e,null));else if(v.isDataTexture)if(Ne.length>0){Oe&&qe&&t.texStorage2D(n.TEXTURE_2D,ae,oe,Ne[0].width,Ne[0].height);for(let X=0,ge=Ne.length;X<ge;X++)ie=Ne[X],Oe?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ie.width,ie.height,me,_e,ie.data):t.texImage2D(n.TEXTURE_2D,X,oe,ie.width,ie.height,0,me,_e,ie.data);v.generateMipmaps=!1}else Oe?(qe&&t.texStorage2D(n.TEXTURE_2D,ae,oe,q.width,q.height),D&&se(v,q,me,_e)):t.texImage2D(n.TEXTURE_2D,0,oe,q.width,q.height,0,me,_e,q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Oe&&qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,oe,Ne[0].width,Ne[0].height,q.depth);for(let X=0,ge=Ne.length;X<ge;X++)if(ie=Ne[X],v.format!==Sn)if(me!==null)if(Oe){if(D)if(v.layerUpdates.size>0){const re=ho(ie.width,ie.height,v.format,v.type);for(const J of v.layerUpdates){const ye=ie.data.subarray(J*re/ie.data.BYTES_PER_ELEMENT,(J+1)*re/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,J,ie.width,ie.height,1,me,ye)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ie.width,ie.height,q.depth,me,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,oe,ie.width,ie.height,q.depth,0,ie.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,ie.width,ie.height,q.depth,me,_e,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,oe,ie.width,ie.height,q.depth,0,me,_e,ie.data)}else{Oe&&qe&&t.texStorage2D(n.TEXTURE_2D,ae,oe,Ne[0].width,Ne[0].height);for(let X=0,ge=Ne.length;X<ge;X++)ie=Ne[X],v.format!==Sn?me!==null?Oe?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,ie.width,ie.height,me,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,X,oe,ie.width,ie.height,0,ie.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ie.width,ie.height,me,_e,ie.data):t.texImage2D(n.TEXTURE_2D,X,oe,ie.width,ie.height,0,me,_e,ie.data)}else if(v.isDataArrayTexture)if(Oe){if(qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,oe,q.width,q.height,q.depth),D)if(v.layerUpdates.size>0){const X=ho(q.width,q.height,v.format,v.type);for(const ge of v.layerUpdates){const re=q.data.subarray(ge*X/q.data.BYTES_PER_ELEMENT,(ge+1)*X/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,q.width,q.height,1,me,_e,re)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,me,_e,q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,q.width,q.height,q.depth,0,me,_e,q.data);else if(v.isData3DTexture)Oe?(qe&&t.texStorage3D(n.TEXTURE_3D,ae,oe,q.width,q.height,q.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,me,_e,q.data)):t.texImage3D(n.TEXTURE_3D,0,oe,q.width,q.height,q.depth,0,me,_e,q.data);else if(v.isFramebufferTexture){if(qe)if(Oe)t.texStorage2D(n.TEXTURE_2D,ae,oe,q.width,q.height);else{let X=q.width,ge=q.height;for(let re=0;re<ae;re++)t.texImage2D(n.TEXTURE_2D,re,oe,X,ge,0,me,_e,null),X>>=1,ge>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){const X=n.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),q.parentNode!==X){X.appendChild(q),u.add(v),X.onpaint=Le=>{const _t=Le.changedElements;for(const et of u)_t.includes(et.image)&&(et.needsUpdate=!0)},X.requestPaint();return}const ge=0,re=n.RGBA,J=n.RGBA,ye=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,ge,re,J,ye,q),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Oe&&qe){const X=mt(Ne[0]);t.texStorage2D(n.TEXTURE_2D,ae,oe,X.width,X.height)}for(let X=0,ge=Ne.length;X<ge;X++)ie=Ne[X],Oe?D&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,me,_e,ie):t.texImage2D(n.TEXTURE_2D,X,oe,me,_e,ie);v.generateMipmaps=!1}else if(Oe){if(qe){const X=mt(q);t.texStorage2D(n.TEXTURE_2D,ae,oe,X.width,X.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,_e,q)}else t.texImage2D(n.TEXTURE_2D,0,oe,me,_e,q);m(v)&&E(j),ce.__version=ne.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Pe(b,v,k){if(v.image.length!==6)return;const j=K(b,v),ee=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+k);const ne=i.get(ee);if(ee.version!==ne.__version||j===!0){t.activeTexture(n.TEXTURE0+k);const ce=dt.getPrimaries(dt.workingColorSpace),Y=v.colorSpace===Yn?null:dt.getPrimaries(v.colorSpace),q=v.colorSpace===Yn||ce===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const me=v.isCompressedTexture||v.image[0].isCompressedTexture,_e=v.image[0]&&v.image[0].isDataTexture,oe=[];for(let J=0;J<6;J++)!me&&!_e?oe[J]=h(v.image[J],!0,a.maxCubemapSize):oe[J]=_e?v.image[J].image:v.image[J],oe[J]=de(v,oe[J]);const ie=oe[0],Ne=s.convert(v.format,v.colorSpace),Oe=s.convert(v.type),qe=C(v.internalFormat,Ne,Oe,v.normalized,v.colorSpace),D=v.isVideoTexture!==!0,ae=ne.__version===void 0||j===!0,X=ee.dataReady;let ge=y(v,ie);Be(n.TEXTURE_CUBE_MAP,v);let re;if(me){D&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,qe,ie.width,ie.height);for(let J=0;J<6;J++){re=oe[J].mipmaps;for(let ye=0;ye<re.length;ye++){const Le=re[ye];v.format!==Sn?Ne!==null?D?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,0,0,Le.width,Le.height,Ne,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,qe,Le.width,Le.height,0,Le.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,0,0,Le.width,Le.height,Ne,Oe,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,qe,Le.width,Le.height,0,Ne,Oe,Le.data)}}}else{if(re=v.mipmaps,D&&ae){re.length>0&&ge++;const J=mt(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,qe,J.width,J.height)}for(let J=0;J<6;J++)if(_e){D?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,oe[J].width,oe[J].height,Ne,Oe,oe[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,oe[J].width,oe[J].height,0,Ne,Oe,oe[J].data);for(let ye=0;ye<re.length;ye++){const _t=re[ye].image[J].image;D?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,0,0,_t.width,_t.height,Ne,Oe,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,qe,_t.width,_t.height,0,Ne,Oe,_t.data)}}else{D?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ne,Oe,oe[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qe,Ne,Oe,oe[J]);for(let ye=0;ye<re.length;ye++){const Le=re[ye];D?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,0,0,Ne,Oe,Le.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,qe,Ne,Oe,Le.image[J])}}}m(v)&&E(n.TEXTURE_CUBE_MAP),ne.__version=ee.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Re(b,v,k,j,ee,ne){const ce=s.convert(k.format,k.colorSpace),Y=s.convert(k.type),q=C(k.internalFormat,ce,Y,k.normalized,k.colorSpace),me=i.get(v),_e=i.get(k);if(_e.__renderTarget=v,!me.__hasExternalTextures){const oe=Math.max(1,v.width>>ne),ie=Math.max(1,v.height>>ne);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ne,q,oe,ie,v.depth,0,ce,Y,null):t.texImage2D(ee,ne,q,oe,ie,0,ce,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),Ye(v)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ee,_e.__webglTexture,0,wt(v)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ee,_e.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(b,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,b),v.depthBuffer){const j=v.depthTexture,ee=j&&j.isDepthTexture?j.type:null,ne=N(v.stencilBuffer,ee),ce=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ye(v)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(v),ne,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(v),ne,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ne,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,b)}else{const j=v.textures;for(let ee=0;ee<j.length;ee++){const ne=j[ee],ce=s.convert(ne.format,ne.colorSpace),Y=s.convert(ne.type),q=C(ne.internalFormat,ce,Y,ne.normalized,ne.colorSpace);Ye(v)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(v),q,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(v),q,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,q,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(b,v,k){const j=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(v.depthTexture);if(ee.__renderTarget=v,(!ee.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),j){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,v.depthTexture.addEventListener("dispose",R)),ee.__webglTexture===void 0){ee.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Be(n.TEXTURE_CUBE_MAP,v.depthTexture);const me=s.convert(v.depthTexture.format),_e=s.convert(v.depthTexture.type);let oe;v.depthTexture.format===hi?oe=n.DEPTH_COMPONENT24:v.depthTexture.format===li&&(oe=n.DEPTH24_STENCIL8);for(let ie=0;ie<6;ie++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,oe,v.width,v.height,0,me,_e,null)}}else $(v.depthTexture,0);const ne=ee.__webglTexture,ce=wt(v),Y=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,q=v.depthTexture.format===li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===hi)Ye(v)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,Y,ne,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,q,Y,ne,0);else if(v.depthTexture.format===li)Ye(v)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,Y,ne,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,q,Y,ne,0);else throw new Error("Unknown depthTexture format")}function Je(b){const v=i.get(b),k=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){const j=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){const ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=j}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let j=0;j<6;j++)We(v.__webglFramebuffer[j],b,j);else{const j=b.texture.mipmaps;j&&j.length>0?We(v.__webglFramebuffer[0],b,0):We(v.__webglFramebuffer,b,0)}else if(k){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=n.createRenderbuffer(),ft(v.__webglDepthbuffer[j],b,!1);else{const ee=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ne)}}else{const j=b.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ft(v.__webglDepthbuffer,b,!1);else{const ee=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(b,v,k){const j=i.get(b);v!==void 0&&Re(j.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Je(b)}function He(b){const v=b.texture,k=i.get(b),j=i.get(v);b.addEventListener("dispose",M);const ee=b.textures,ne=b.isWebGLCubeRenderTarget===!0,ce=ee.length>1;if(ce||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=v.version,o.memory.textures++),ne){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let q=0;q<v.mipmaps.length;q++)k.__webglFramebuffer[Y][q]=n.createFramebuffer()}else k.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)k.__webglFramebuffer[Y]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ce)for(let Y=0,q=ee.length;Y<q;Y++){const me=i.get(ee[Y]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&Ye(b)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<ee.length;Y++){const q=ee[Y];k.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);const me=s.convert(q.format,q.colorSpace),_e=s.convert(q.type),oe=C(q.internalFormat,me,_e,q.normalized,q.colorSpace,b.isXRRenderTarget===!0),ie=wt(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,oe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(k.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Be(n.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps&&v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)Re(k.__webglFramebuffer[Y][q],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,q);else Re(k.__webglFramebuffer[Y],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);m(v)&&E(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let Y=0,q=ee.length;Y<q;Y++){const me=ee[Y],_e=i.get(me);let oe=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(oe=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,_e.__webglTexture),Be(oe,me),Re(k.__webglFramebuffer,b,me,n.COLOR_ATTACHMENT0+Y,oe,0),m(me)&&E(oe)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Y=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,j.__webglTexture),Be(Y,v),v.mipmaps&&v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)Re(k.__webglFramebuffer[q],b,v,n.COLOR_ATTACHMENT0,Y,q);else Re(k.__webglFramebuffer,b,v,n.COLOR_ATTACHMENT0,Y,0);m(v)&&E(Y),t.unbindTexture()}b.depthBuffer&&Je(b)}function At(b){const v=b.textures;for(let k=0,j=v.length;k<j;k++){const ee=v[k];if(m(ee)){const ne=A(b),ce=i.get(ee).__webglTexture;t.bindTexture(ne,ce),E(ne),t.unbindTexture()}}}const ut=[],Xt=[];function P(b){if(b.samples>0){if(Ye(b)===!1){const v=b.textures,k=b.width,j=b.height;let ee=n.COLOR_BUFFER_BIT;const ne=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(b),Y=v.length>1;if(Y)for(let me=0;me<v.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);const q=b.texture.mipmaps;q&&q.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let me=0;me<v.length;me++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);const _e=i.get(v[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,k,j,0,0,k,j,ee,n.NEAREST),c===!0&&(ut.length=0,Xt.length=0,ut.push(n.COLOR_ATTACHMENT0+me),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ut.push(ne),Xt.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Xt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let me=0;me<v.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);const _e=i.get(v[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){const v=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function wt(b){return Math.min(a.maxSamples,b.samples)}function Ye(b){const v=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function at(b){const v=o.render.frame;f.get(b)!==v&&(f.set(b,v),b.update())}function de(b,v){const k=b.colorSpace,j=b.format,ee=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||k!==cn&&k!==Yn&&(dt.getTransfer(k)===ot?(j!==Sn||ee!==gn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",k)),v}function mt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.getTextureUnits=W,this.setTextureUnits=L,this.setTexture2D=$,this.setTexture2DArray=te,this.setTexture3D=xe,this.setTextureCube=Ce,this.rebindTextures=lt,this.setupRenderTarget=He,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=P,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Ye,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function _m(n,e){function t(i,a=Yn){let s;const o=dt.getTransfer(a);if(i===gn)return n.UNSIGNED_BYTE;if(i===mr)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hc)return n.BYTE;if(i===pc)return n.SHORT;if(i===ea)return n.UNSIGNED_SHORT;if(i===_r)return n.INT;if(i===Qn)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===mc)return n.ALPHA;if(i===gc)return n.RGB;if(i===Sn)return n.RGBA;if(i===hi)return n.DEPTH_COMPONENT;if(i===li)return n.DEPTH_STENCIL;if(i===vc)return n.RED;if(i===pr)return n.RED_INTEGER;if(i===pi)return n.RG;if(i===hr)return n.RG_INTEGER;if(i===ur)return n.RGBA_INTEGER;if(i===va||i===_a||i===Ma||i===xa)if(o===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ns||i===Ps||i===Ls||i===Us)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ns)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ps)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ls)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Us)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Os||i===Fs||i===ks||i===Bs||i===zs||i===ka||i===Gs)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Os||i===Fs)return o===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ks)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bs)return s.COMPRESSED_R11_EAC;if(i===zs)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return s.COMPRESSED_RG11_EAC;if(i===Gs)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hs||i===Vs||i===Ws||i===Ys||i===Xs||i===js||i===qs||i===Zs||i===Ks||i===Qs||i===$s||i===Js||i===eo||i===to)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hs)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vs)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ws)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ys)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xs)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===js)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qs)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zs)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ks)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qs)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$s)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Js)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eo)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===to)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===no||i===io||i===ao)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===no)return o===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===io)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ao)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===so||i===oo||i===Ba||i===ro)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===so)return s.COMPRESSED_RED_RGTC1_EXT;if(i===oo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ba)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ro)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Mm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xm=`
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

}`;class Sm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vt({vertexShader:Mm,fragmentShader:xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Vt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tm extends Pl{constructor(e,t){super();const i=this;let a=null,s=1,o=null,r="local-floor",c=1,l=null,f=null,u=null,d=null,p=null,g=null;const S=typeof XRWebGLBinding<"u",h=new Sm,m={},E=t.getContextAttributes();let A=null,C=null;const N=[],y=[],R=new Qe;let M=null;const w=new qn;w.viewport=new yt;const O=new qn;O.viewport=new yt;const T=[w,O],I=new Ll;let V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pe=N[K];return pe===void 0&&(pe=new ga,N[K]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(K){let pe=N[K];return pe===void 0&&(pe=new ga,N[K]=pe),pe.getGripSpace()},this.getHand=function(K){let pe=N[K];return pe===void 0&&(pe=new ga,N[K]=pe),pe.getHandSpace()};function L(K){const pe=y.indexOf(K.inputSource);if(pe===-1)return;const se=N[pe];se!==void 0&&(se.update(K.inputSource,K.frame,l||o),se.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){a.removeEventListener("select",L),a.removeEventListener("selectstart",L),a.removeEventListener("selectend",L),a.removeEventListener("squeeze",L),a.removeEventListener("squeezestart",L),a.removeEventListener("squeezeend",L),a.removeEventListener("end",F),a.removeEventListener("inputsourceschange",B);for(let K=0;K<N.length;K++){const pe=y[K];pe!==null&&(y[K]=null,N[K].disconnect(pe))}V=null,W=null,h.reset();for(const K in m)delete m[K];e.setRenderTarget(A),p=null,d=null,u=null,a=null,C=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){r=K,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(a,t)),u},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(A=e.getRenderTarget(),a.addEventListener("select",L),a.addEventListener("selectstart",L),a.addEventListener("selectend",L),a.addEventListener("squeeze",L),a.addEventListener("squeezestart",L),a.addEventListener("squeezeend",L),a.addEventListener("end",F),a.addEventListener("inputsourceschange",B),E.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(R),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Ie=null,Pe=null;E.depth&&(Pe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=E.stencil?li:hi,Ie=E.stencil?Pi:Qn);const Re={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Re),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new ln(d.textureWidth,d.textureHeight,{format:Sn,type:gn,depthTexture:new ui(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const se={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,se),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new ln(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await a.requestReferenceSpace(r),Be.setContext(a),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function B(K){for(let pe=0;pe<K.removed.length;pe++){const se=K.removed[pe],Ie=y.indexOf(se);Ie>=0&&(y[Ie]=null,N[Ie].disconnect(se))}for(let pe=0;pe<K.added.length;pe++){const se=K.added[pe];let Ie=y.indexOf(se);if(Ie===-1){for(let Re=0;Re<N.length;Re++)if(Re>=y.length){y.push(se),Ie=Re;break}else if(y[Re]===null){y[Re]=se,Ie=Re;break}if(Ie===-1)break}const Pe=N[Ie];Pe&&Pe.connect(se)}}const $=new Q,te=new Q;function xe(K,pe,se){$.setFromMatrixPosition(pe.matrixWorld),te.setFromMatrixPosition(se.matrixWorld);const Ie=$.distanceTo(te),Pe=pe.projectionMatrix.elements,Re=se.projectionMatrix.elements,ft=Pe[14]/(Pe[10]-1),We=Pe[14]/(Pe[10]+1),Je=(Pe[9]+1)/Pe[5],lt=(Pe[9]-1)/Pe[5],He=(Pe[8]-1)/Pe[0],At=(Re[8]+1)/Re[0],ut=ft*He,Xt=ft*At,P=Ie/(-He+At),wt=P*-He;if(pe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(wt),K.translateZ(P),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Pe[10]===-1)K.projectionMatrix.copy(pe.projectionMatrix),K.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Ye=ft+P,at=We+P,de=ut-wt,mt=Xt+(Ie-wt),b=Je*We/at*Ye,v=lt*We/at*Ye;K.projectionMatrix.makePerspective(de,mt,b,v,Ye,at),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ce(K,pe){pe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let pe=K.near,se=K.far;h.texture!==null&&(h.depthNear>0&&(pe=h.depthNear),h.depthFar>0&&(se=h.depthFar)),I.near=O.near=w.near=pe,I.far=O.far=w.far=se,(V!==I.near||W!==I.far)&&(a.updateRenderState({depthNear:I.near,depthFar:I.far}),V=I.near,W=I.far),I.layers.mask=K.layers.mask|6,w.layers.mask=I.layers.mask&-5,O.layers.mask=I.layers.mask&-3;const Ie=K.parent,Pe=I.cameras;Ce(I,Ie);for(let Re=0;Re<Pe.length;Re++)Ce(Pe[Re],Ie);Pe.length===2?xe(I,w,O):I.projectionMatrix.copy(w.projectionMatrix),Se(K,I,Ie)};function Se(K,pe,se){se===null?K.matrix.copy(pe.matrixWorld):(K.matrix.copy(se.matrixWorld),K.matrix.invert(),K.matrix.multiply(pe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pe.projectionMatrix),K.projectionMatrixInverse.copy(pe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ul*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(I)},this.getCameraTexture=function(K){return m[K]};let De=null;function $e(K,pe){if(f=pe.getViewerPose(l||o),g=pe,f!==null){const se=f.views;p!==null&&(e.setRenderTargetFramebuffer(C,p.framebuffer),e.setRenderTarget(C));let Ie=!1;se.length!==I.cameras.length&&(I.cameras.length=0,Ie=!0);for(let We=0;We<se.length;We++){const Je=se[We];let lt=null;if(p!==null)lt=p.getViewport(Je);else{const At=u.getViewSubImage(d,Je);lt=At.viewport,We===0&&(e.setRenderTargetTextures(C,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(C))}let He=T[We];He===void 0&&(He=new qn,He.layers.enable(We),He.viewport=new yt,T[We]=He),He.matrix.fromArray(Je.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Je.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(lt.x,lt.y,lt.width,lt.height),We===0&&(I.matrix.copy(He.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ie===!0&&I.cameras.push(He)}const Pe=a.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&S){u=i.getBinding();const We=u.getDepthInformation(se[0]);We&&We.isValid&&We.texture&&h.init(We,a.renderState)}if(Pe&&Pe.includes("camera-access")&&S){e.state.unbindTexture(),u=i.getBinding();for(let We=0;We<se.length;We++){const Je=se[We].camera;if(Je){let lt=m[Je];lt||(lt=new vr,m[Je]=lt);const He=u.getCameraImage(Je);lt.sourceTexture=He}}}}for(let se=0;se<N.length;se++){const Ie=y[se],Pe=N[se];Ie!==null&&Pe!==void 0&&Pe.update(Ie,pe,l||o)}De&&De(K,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),g=null}const Be=new Wr;Be.setAnimationLoop($e),this.setAnimationLoop=function(K){De=K},this.dispose=function(){}}}const bm=new Gt,Qr=new Xe;Qr.set(-1,0,0,0,1,0,0,0,1);function Em(n,e){function t(h,m){h.matrixAutoUpdate===!0&&h.updateMatrix(),m.value.copy(h.matrix)}function i(h,m){m.color.getRGB(h.fogColor.value,Sr(n)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function a(h,m,E,A,C){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(h,m):m.isMeshLambertMaterial?(s(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(h,m),u(h,m)):m.isMeshPhongMaterial?(s(h,m),f(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(h,m),d(h,m),m.isMeshPhysicalMaterial&&p(h,m,C)):m.isMeshMatcapMaterial?(s(h,m),g(h,m)):m.isMeshDepthMaterial?s(h,m):m.isMeshDistanceMaterial?(s(h,m),S(h,m)):m.isMeshNormalMaterial?s(h,m):m.isLineBasicMaterial?(o(h,m),m.isLineDashedMaterial&&r(h,m)):m.isPointsMaterial?c(h,m,E,A):m.isSpriteMaterial?l(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.bumpMap&&(h.bumpMap.value=m.bumpMap,t(m.bumpMap,h.bumpMapTransform),h.bumpScale.value=m.bumpScale,m.side===Qt&&(h.bumpScale.value*=-1)),m.normalMap&&(h.normalMap.value=m.normalMap,t(m.normalMap,h.normalMapTransform),h.normalScale.value.copy(m.normalScale),m.side===Qt&&h.normalScale.value.negate()),m.displacementMap&&(h.displacementMap.value=m.displacementMap,t(m.displacementMap,h.displacementMapTransform),h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,h.emissiveMapTransform)),m.specularMap&&(h.specularMap.value=m.specularMap,t(m.specularMap,h.specularMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);const E=e.get(m),A=E.envMap,C=E.envMapRotation;A&&(h.envMap.value=A,h.envMapRotation.value.setFromMatrix4(bm.makeRotationFromEuler(C)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Qr),h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap&&(h.lightMap.value=m.lightMap,h.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,h.lightMapTransform)),m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,h.aoMapTransform))}function o(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform))}function r(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function c(h,m,E,A){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*E,h.scale.value=A*.5,m.map&&(h.map.value=m.map,t(m.map,h.uvTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function l(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function f(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function u(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function d(h,m){h.metalness.value=m.metalness,m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,h.metalnessMapTransform)),h.roughness.value=m.roughness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,h.roughnessMapTransform)),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function p(h,m,E){h.ior.value=m.ior,m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,h.sheenColorMapTransform)),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,h.sheenRoughnessMapTransform))),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,h.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(h.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qt&&h.clearcoatNormalScale.value.negate())),m.dispersion>0&&(h.dispersion.value=m.dispersion),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,h.iridescenceMapTransform)),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=E.texture,h.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,h.transmissionMapTransform)),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(h.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(h.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,h.specularColorMapTransform)),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,m){m.matcap&&(h.matcap.value=m.matcap)}function S(h,m){const E=e.get(m).light;h.referencePosition.value.setFromMatrixPosition(E.matrixWorld),h.nearDistance.value=E.shadow.camera.near,h.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function ym(n,e,t,i){let a={},s={},o=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,A){const C=A.program;i.uniformBlockBinding(E,C)}function l(E,A){let C=a[E.id];C===void 0&&(g(E),C=f(E),a[E.id]=C,E.addEventListener("dispose",h));const N=A.program;i.updateUBOMapping(E,N);const y=e.render.frame;s[E.id]!==y&&(d(E),s[E.id]=y)}function f(E){const A=u();E.__bindingPointIndex=A;const C=n.createBuffer(),N=E.__size,y=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,N,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,C),C}function u(){for(let E=0;E<r;E++)if(o.indexOf(E)===-1)return o.push(E),E;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const A=a[E.id],C=E.uniforms,N=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let y=0,R=C.length;y<R;y++){const M=Array.isArray(C[y])?C[y]:[C[y]];for(let w=0,O=M.length;w<O;w++){const T=M[w];if(p(T,y,w,N)===!0){const I=T.__offset,V=Array.isArray(T.value)?T.value:[T.value];let W=0;for(let L=0;L<V.length;L++){const F=V[L],B=S(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,I+W,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):ArrayBuffer.isView(F)?T.__data.set(new F.constructor(F.buffer,F.byteOffset,T.__data.length)):(F.toArray(T.__data,W),W+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,A,C,N){const y=E.value,R=A+"_"+C;if(N[R]===void 0)return typeof y=="number"||typeof y=="boolean"?N[R]=y:ArrayBuffer.isView(y)?N[R]=y.slice():N[R]=y.clone(),!0;{const M=N[R];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return N[R]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function g(E){const A=E.uniforms;let C=0;const N=16;for(let R=0,M=A.length;R<M;R++){const w=Array.isArray(A[R])?A[R]:[A[R]];for(let O=0,T=w.length;O<T;O++){const I=w[O],V=Array.isArray(I.value)?I.value:[I.value];for(let W=0,L=V.length;W<L;W++){const F=V[W],B=S(F),$=C%N,te=$%B.boundary,xe=$+te;C+=te,xe!==0&&N-xe<B.storage&&(C+=N-xe),I.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=C,C+=B.storage}}}const y=C%N;return y>0&&(C+=N-y),E.__size=C,E.__cache={},this}function S(E){const A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=48,A.storage=48):E.isMatrix4?(A.boundary=64,A.storage=64):E.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",E),A}function h(E){const A=E.target;A.removeEventListener("dispose",h);const C=o.indexOf(A.__bindingPointIndex);o.splice(C,1),n.deleteBuffer(a[A.id]),delete a[A.id],delete s[A.id]}function m(){for(const E in a)n.deleteBuffer(a[E]);o=[],a={},s={}}return{bind:c,update:l,dispose:m}}const Am=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let hn=null;function wm(){return hn===null&&(hn=new cr(Am,16,16,pi,kn),hn.name="DFG_LUT",hn.minFilter=Ct,hn.magFilter=Ct,hn.wrapS=Ji,hn.wrapT=Ji,hn.generateMipmaps=!1,hn.needsUpdate=!0),hn}class Cm{constructor(e={}){const{canvas:t=Il(),context:i=null,depth:a=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=gn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const S=p,h=new Set([ur,hr,pr]),m=new Set([gn,Qn,ea,Pi,mr,gr]),E=new Uint32Array(4),A=new Int32Array(4),C=new Q;let N=null,y=null;const R=[],M=[];let w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let T=!1,I=null;this._outputColorSpace=Wt;let V=0,W=0,L=null,F=-1,B=null;const $=new yt,te=new yt;let xe=null;const Ce=new Ee(0);let Se=0,De=t.width,$e=t.height,Be=1,K=null,pe=null;const se=new yt(0,0,De,$e),Ie=new yt(0,0,De,$e);let Pe=!1;const Re=new lr;let ft=!1,We=!1;const Je=new Gt,lt=new Q,He=new yt,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function Xt(){return L===null?Be:1}let P=i;function wt(_,U){return t.getContext(_,U)}try{const _={alpha:!0,depth:a,stencil:s,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Rl}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",Le,!1),P===null){const U="webgl2";if(P=wt(U,_),P===null)throw wt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw rt("WebGLRenderer: "+_.message),_}let Ye,at,de,mt,b,v,k,j,ee,ne,ce,Y,q,me,_e,oe,ie,Ne,Oe,qe,D,ae,X;function ge(){Ye=new wh(P),Ye.init(),D=new _m(P,Ye),at=new Mh(P,Ye,e,D),de=new gm(P,Ye),at.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),mt=new Rh(P),b=new nm,v=new vm(P,Ye,de,b,at,D,mt),k=new Ah(O),j=new Pd(P),ae=new vh(P,j),ee=new Ch(P,j,mt,ae),ne=new Nh(P,ee,j,ae,mt),Ne=new Dh(P,at,v),_e=new xh(b),ce=new tm(O,k,Ye,at,ae,_e),Y=new Em(O,b),q=new am,me=new dm(Ye),ie=new gh(O,k,de,ne,g,c),oe=new mm(O,ne,at),X=new ym(P,mt,at,de),Oe=new _h(P,Ye,mt),qe=new Ih(P,Ye,mt),mt.programs=ce.programs,O.capabilities=at,O.extensions=Ye,O.properties=b,O.renderLists=q,O.shadowMap=oe,O.state=de,O.info=mt}ge(),S!==gn&&(w=new Lh(S,t.width,t.height,a,s));const re=new Tm(O,P);this.xr=re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const _=Ye.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Ye.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(_){_!==void 0&&(Be=_,this.setSize(De,$e,!1))},this.getSize=function(_){return _.set(De,$e)},this.setSize=function(_,U,H=!0){if(re.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}De=_,$e=U,t.width=Math.floor(_*Be),t.height=Math.floor(U*Be),H===!0&&(t.style.width=_+"px",t.style.height=U+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,_,U)},this.getDrawingBufferSize=function(_){return _.set(De*Be,$e*Be).floor()},this.setDrawingBufferSize=function(_,U,H){De=_,$e=U,Be=H,t.width=Math.floor(_*H),t.height=Math.floor(U*H),this.setViewport(0,0,_,U)},this.setEffects=function(_){if(S===gn){rt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let U=0;U<_.length;U++)if(_[U].isOutputPass===!0){Ze("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy($)},this.getViewport=function(_){return _.copy(se)},this.setViewport=function(_,U,H,z){_.isVector4?se.set(_.x,_.y,_.z,_.w):se.set(_,U,H,z),de.viewport($.copy(se).multiplyScalar(Be).round())},this.getScissor=function(_){return _.copy(Ie)},this.setScissor=function(_,U,H,z){_.isVector4?Ie.set(_.x,_.y,_.z,_.w):Ie.set(_,U,H,z),de.scissor(te.copy(Ie).multiplyScalar(Be).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(_){de.setScissorTest(Pe=_)},this.setOpaqueSort=function(_){K=_},this.setTransparentSort=function(_){pe=_},this.getClearColor=function(_){return _.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(_=!0,U=!0,H=!0){let z=0;if(_){let G=!1;if(L!==null){const he=L.texture.format;G=h.has(he)}if(G){const he=L.texture.type,Me=m.has(he),ue=ie.getClearColor(),be=ie.getClearAlpha(),Ae=ue.r,Ue=ue.g,ke=ue.b;Me?(E[0]=Ae,E[1]=Ue,E[2]=ke,E[3]=be,P.clearBufferuiv(P.COLOR,0,E)):(A[0]=Ae,A[1]=Ue,A[2]=ke,A[3]=be,P.clearBufferiv(P.COLOR,0,A))}else z|=P.COLOR_BUFFER_BIT}U&&(z|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),I=_},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ie.dispose(),q.dispose(),me.dispose(),b.dispose(),k.dispose(),ne.dispose(),ae.dispose(),X.dispose(),ce.dispose(),re.dispose(),re.removeEventListener("sessionstart",xs),re.removeEventListener("sessionend",Ss),Gn.stop()};function J(_){_.preventDefault(),Cs("WebGLRenderer: Context Lost."),T=!0}function ye(){Cs("WebGLRenderer: Context Restored."),T=!1;const _=mt.autoReset,U=oe.enabled,H=oe.autoUpdate,z=oe.needsUpdate,G=oe.type;ge(),mt.autoReset=_,oe.enabled=U,oe.autoUpdate=H,oe.needsUpdate=z,oe.type=G}function Le(_){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function _t(_){const U=_.target;U.removeEventListener("dispose",_t),et(U)}function et(_){Mn(_),b.remove(_)}function Mn(_){const U=b.get(_).programs;U!==void 0&&(U.forEach(function(H){ce.releaseProgram(H)}),_.isShaderMaterial&&ce.releaseShaderCache(_))}this.renderBufferDirect=function(_,U,H,z,G,he){U===null&&(U=At);const Me=G.isMesh&&G.matrixWorld.determinant()<0,ue=bl(_,U,H,z,G);de.setMaterial(z,Me);let be=H.index,Ae=1;if(z.wireframe===!0){if(be=ee.getWireframeAttribute(H),be===void 0)return;Ae=2}const Ue=H.drawRange,ke=H.attributes.position;let we=Ue.start*Ae,tt=(Ue.start+Ue.count)*Ae;he!==null&&(we=Math.max(we,he.start*Ae),tt=Math.min(tt,(he.start+he.count)*Ae)),be!==null?(we=Math.max(we,0),tt=Math.min(tt,be.count)):ke!=null&&(we=Math.max(we,0),tt=Math.min(tt,ke.count));const Mt=tt-we;if(Mt<0||Mt===1/0)return;ae.setup(G,z,ue,H,be);let gt,nt=Oe;if(be!==null&&(gt=j.get(be),nt=qe,nt.setIndex(gt)),G.isMesh)z.wireframe===!0?(de.setLineWidth(z.wireframeLinewidth*Xt()),nt.setMode(P.LINES)):nt.setMode(P.TRIANGLES);else if(G.isLine){let Ut=z.linewidth;Ut===void 0&&(Ut=1),de.setLineWidth(Ut*Xt()),G.isLineSegments?nt.setMode(P.LINES):G.isLineLoop?nt.setMode(P.LINE_LOOP):nt.setMode(P.LINE_STRIP)}else G.isPoints?nt.setMode(P.POINTS):G.isSprite&&nt.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))nt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ut=G._multiDrawStarts,ve=G._multiDrawCounts,jt=G._multiDrawCount,je=be?j.get(be).bytesPerElement:1,$t=b.get(z).currentProgram.getUniforms();for(let un=0;un<jt;un++)$t.setValue(P,"_gl_DrawID",un),nt.render(Ut[un]/je,ve[un])}else if(G.isInstancedMesh)nt.renderInstances(we,Mt,G.count);else if(H.isInstancedBufferGeometry){const Ut=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ve=Math.min(H.instanceCount,Ut);nt.renderInstances(we,Mt,ve)}else nt.render(we,Mt)};function fn(_,U,H){_.transparent===!0&&_.side===tn&&_.forceSinglePass===!1?(_.side=Qt,_.needsUpdate=!0,Gi(_,U,H),_.side=an,_.needsUpdate=!0,Gi(_,U,H),_.side=tn):Gi(_,U,H)}this.compile=function(_,U,H=null){H===null&&(H=_),y=me.get(H),y.init(U),M.push(y),H.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),_!==H&&_.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),y.setupLights();const z=new Set;return _.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const he=G.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){const ue=he[Me];fn(ue,H,G),z.add(ue)}else fn(he,H,G),z.add(he)}),y=M.pop(),z},this.compileAsync=function(_,U,H=null){const z=this.compile(_,U,H);return new Promise(G=>{function he(){if(z.forEach(function(Me){b.get(Me).currentProgram.isReady()&&z.delete(Me)}),z.size===0){G(_);return}setTimeout(he,10)}Ye.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let pa=null;function Sl(_){pa&&pa(_)}function xs(){Gn.stop()}function Ss(){Gn.start()}const Gn=new Wr;Gn.setAnimationLoop(Sl),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(_){pa=_,re.setAnimationLoop(_),_===null?Gn.stop():Gn.start()},re.addEventListener("sessionstart",xs),re.addEventListener("sessionend",Ss),this.render=function(_,U){if(U!==void 0&&U.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;I!==null&&I.renderStart(_,U);const H=re.enabled===!0&&re.isPresenting===!0,z=w!==null&&(L===null||H)&&w.begin(O,L);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),_.isScene===!0&&_.onBeforeRender(O,_,U,L),y=me.get(_,M.length),y.init(U),y.state.textureUnits=v.getTextureUnits(),M.push(y),Je.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Re.setFromProjectionMatrix(Je,Is,U.reversedDepth),We=this.localClippingEnabled,ft=_e.init(this.clippingPlanes,We),N=q.get(_,R.length),N.init(),R.push(N),re.enabled===!0&&re.isPresenting===!0){const Me=O.xr.getDepthSensingMesh();Me!==null&&ma(Me,U,-1/0,O.sortObjects)}ma(_,U,0,O.sortObjects),N.finish(),O.sortObjects===!0&&N.sort(K,pe),ut=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ut&&ie.addToRenderList(N,_),this.info.render.frame++,ft===!0&&_e.beginShadows();const G=y.state.shadowsArray;if(oe.render(G,_,U),ft===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(z&&w.hasRenderPass())===!1){const Me=N.opaque,ue=N.transmissive;if(y.setupLights(),U.isArrayCamera){const be=U.cameras;if(ue.length>0)for(let Ae=0,Ue=be.length;Ae<Ue;Ae++){const ke=be[Ae];bs(Me,ue,_,ke)}ut&&ie.render(_);for(let Ae=0,Ue=be.length;Ae<Ue;Ae++){const ke=be[Ae];Ts(N,_,ke,ke.viewport)}}else ue.length>0&&bs(Me,ue,_,U),ut&&ie.render(_),Ts(N,_,U)}L!==null&&W===0&&(v.updateMultisampleRenderTarget(L),v.updateRenderTargetMipmap(L)),z&&w.end(O),_.isScene===!0&&_.onAfterRender(O,_,U),ae.resetDefaultState(),F=-1,B=null,M.pop(),M.length>0?(y=M[M.length-1],v.setTextureUnits(y.state.textureUnits),ft===!0&&_e.setGlobalState(O.clippingPlanes,y.state.camera)):y=null,R.pop(),R.length>0?N=R[R.length-1]:N=null,I!==null&&I.renderEnd()};function ma(_,U,H,z){if(_.visible===!1)return;if(_.layers.test(U.layers)){if(_.isGroup)H=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(U);else if(_.isLightProbeGrid)y.pushLightProbeGrid(_);else if(_.isLight)y.pushLight(_),_.castShadow&&y.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Re.intersectsSprite(_)){z&&He.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Je);const Me=ne.update(_),ue=_.material;ue.visible&&N.push(_,Me,ue,H,He.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Re.intersectsObject(_))){const Me=ne.update(_),ue=_.material;if(z&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),He.copy(_.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),He.copy(Me.boundingSphere.center)),He.applyMatrix4(_.matrixWorld).applyMatrix4(Je)),Array.isArray(ue)){const be=Me.groups;for(let Ae=0,Ue=be.length;Ae<Ue;Ae++){const ke=be[Ae],we=ue[ke.materialIndex];we&&we.visible&&N.push(_,Me,we,H,He.z,ke)}}else ue.visible&&N.push(_,Me,ue,H,He.z,null)}}const he=_.children;for(let Me=0,ue=he.length;Me<ue;Me++)ma(he[Me],U,H,z)}function Ts(_,U,H,z){const{opaque:G,transmissive:he,transparent:Me}=_;y.setupLightsView(H),ft===!0&&_e.setGlobalState(O.clippingPlanes,H),z&&de.viewport($.copy(z)),G.length>0&&zi(G,U,H),he.length>0&&zi(he,U,H),Me.length>0&&zi(Me,U,H),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function bs(_,U,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[z.id]===void 0){const we=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[z.id]=new ln(1,1,{generateMipmaps:!0,type:we?kn:gn,minFilter:on,samples:Math.max(4,at.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const he=y.state.transmissionRenderTarget[z.id],Me=z.viewport||$;he.setSize(Me.z*O.transmissionResolutionScale,Me.w*O.transmissionResolutionScale);const ue=O.getRenderTarget(),be=O.getActiveCubeFace(),Ae=O.getActiveMipmapLevel();O.setRenderTarget(he),O.getClearColor(Ce),Se=O.getClearAlpha(),Se<1&&O.setClearColor(16777215,.5),O.clear(),ut&&ie.render(H);const Ue=O.toneMapping;O.toneMapping=vn;const ke=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),y.setupLightsView(z),ft===!0&&_e.setGlobalState(O.clippingPlanes,z),zi(_,H,z),v.updateMultisampleRenderTarget(he),v.updateRenderTargetMipmap(he),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let tt=0,Mt=U.length;tt<Mt;tt++){const gt=U[tt],{object:nt,geometry:Ut,material:ve,group:jt}=gt;if(ve.side===tn&&nt.layers.test(z.layers)){const je=ve.side;ve.side=Qt,ve.needsUpdate=!0,Es(nt,H,z,Ut,ve,jt),ve.side=je,ve.needsUpdate=!0,we=!0}}we===!0&&(v.updateMultisampleRenderTarget(he),v.updateRenderTargetMipmap(he))}O.setRenderTarget(ue,be,Ae),O.setClearColor(Ce,Se),ke!==void 0&&(z.viewport=ke),O.toneMapping=Ue}function zi(_,U,H){const z=U.isScene===!0?U.overrideMaterial:null;for(let G=0,he=_.length;G<he;G++){const Me=_[G],{object:ue,geometry:be,group:Ae}=Me;let Ue=Me.material;Ue.allowOverride===!0&&z!==null&&(Ue=z),ue.layers.test(H.layers)&&Es(ue,U,H,be,Ue,Ae)}}function Es(_,U,H,z,G,he){_.onBeforeRender(O,U,H,z,G,he),_.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),G.onBeforeRender(O,U,H,z,_,he),G.transparent===!0&&G.side===tn&&G.forceSinglePass===!1?(G.side=Qt,G.needsUpdate=!0,O.renderBufferDirect(H,U,z,G,_,he),G.side=an,G.needsUpdate=!0,O.renderBufferDirect(H,U,z,G,_,he),G.side=tn):O.renderBufferDirect(H,U,z,G,_,he),_.onAfterRender(O,U,H,z,G,he)}function Gi(_,U,H){U.isScene!==!0&&(U=At);const z=b.get(_),G=y.state.lights,he=y.state.shadowsArray,Me=G.state.version,ue=ce.getParameters(_,G.state,he,U,H,y.state.lightProbeGridArray),be=ce.getProgramCacheKey(ue);let Ae=z.programs;z.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;const Ue=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;z.envMap=k.get(_.envMap||z.environment,Ue),z.envMapRotation=z.environment!==null&&_.envMap===null?U.environmentRotation:_.envMapRotation,Ae===void 0&&(_.addEventListener("dispose",_t),Ae=new Map,z.programs=Ae);let ke=Ae.get(be);if(ke!==void 0){if(z.currentProgram===ke&&z.lightsStateVersion===Me)return As(_,ue),ke}else ue.uniforms=ce.getUniforms(_),I!==null&&_.isNodeMaterial&&I.build(_,H,ue),_.onBeforeCompile(ue,O),ke=ce.acquireProgram(ue,be),Ae.set(be,ke),z.uniforms=ue.uniforms;const we=z.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(we.clippingPlanes=_e.uniform),As(_,ue),z.needsLights=yl(_),z.lightsStateVersion=Me,z.needsLights&&(we.ambientLightColor.value=G.state.ambient,we.lightProbe.value=G.state.probe,we.directionalLights.value=G.state.directional,we.directionalLightShadows.value=G.state.directionalShadow,we.spotLights.value=G.state.spot,we.spotLightShadows.value=G.state.spotShadow,we.rectAreaLights.value=G.state.rectArea,we.ltc_1.value=G.state.rectAreaLTC1,we.ltc_2.value=G.state.rectAreaLTC2,we.pointLights.value=G.state.point,we.pointLightShadows.value=G.state.pointShadow,we.hemisphereLights.value=G.state.hemi,we.directionalShadowMatrix.value=G.state.directionalShadowMatrix,we.spotLightMatrix.value=G.state.spotLightMatrix,we.spotLightMap.value=G.state.spotLightMap,we.pointShadowMatrix.value=G.state.pointShadowMatrix),z.lightProbeGrid=y.state.lightProbeGridArray.length>0,z.currentProgram=ke,z.uniformsList=null,ke}function ys(_){if(_.uniformsList===null){const U=_.currentProgram.getUniforms();_.uniformsList=Zi.seqWithValue(U.seq,_.uniforms)}return _.uniformsList}function As(_,U){const H=b.get(_);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Tl(_,U){if(_.length===0)return null;if(_.length===1)return _[0].texture!==null?_[0]:null;C.setFromMatrixPosition(U.matrixWorld);for(let H=0,z=_.length;H<z;H++){const G=_[H];if(G.texture!==null&&G.boundingBox.containsPoint(C))return G}return null}function bl(_,U,H,z,G){U.isScene!==!0&&(U=At),v.resetTextureUnits();const he=U.fog,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,ue=L===null?O.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:dt.workingColorSpace,be=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ae=k.get(z.envMap||Me,be),Ue=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ke=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),we=!!H.morphAttributes.position,tt=!!H.morphAttributes.normal,Mt=!!H.morphAttributes.color;let gt=vn;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(gt=O.toneMapping);const nt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ut=nt!==void 0?nt.length:0,ve=b.get(z),jt=y.state.lights;if(ft===!0&&(We===!0||_!==B)){const st=_===B&&z.id===F;_e.setState(z,_,st)}let je=!1;z.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==jt.state.version||ve.outputColorSpace!==ue||G.isBatchedMesh&&ve.batching===!1||!G.isBatchedMesh&&ve.batching===!0||G.isBatchedMesh&&ve.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ve.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ve.instancing===!1||!G.isInstancedMesh&&ve.instancing===!0||G.isSkinnedMesh&&ve.skinning===!1||!G.isSkinnedMesh&&ve.skinning===!0||G.isInstancedMesh&&ve.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ve.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ve.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ve.instancingMorph===!1&&G.morphTexture!==null||ve.envMap!==Ae||z.fog===!0&&ve.fog!==he||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==_e.numPlanes||ve.numIntersection!==_e.numIntersection)||ve.vertexAlphas!==Ue||ve.vertexTangents!==ke||ve.morphTargets!==we||ve.morphNormals!==tt||ve.morphColors!==Mt||ve.toneMapping!==gt||ve.morphTargetsCount!==Ut||!!ve.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(je=!0):(je=!0,ve.__version=z.version);let $t=ve.currentProgram;je===!0&&($t=Gi(z,U,G),I&&z.isNodeMaterial&&I.onUpdateProgram(z,$t,ve));let un=!1,Cn=!1,ai=!1;const it=$t.getUniforms(),xt=ve.uniforms;if(de.useProgram($t.program)&&(un=!0,Cn=!0,ai=!0),z.id!==F&&(F=z.id,Cn=!0),ve.needsLights){const st=Tl(y.state.lightProbeGridArray,G);ve.lightProbeGrid!==st&&(ve.lightProbeGrid=st,Cn=!0)}if(un||B!==_){de.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),it.setValue(P,"projectionMatrix",_.projectionMatrix),it.setValue(P,"viewMatrix",_.matrixWorldInverse);const Rn=it.map.cameraPosition;Rn!==void 0&&Rn.setValue(P,lt.setFromMatrixPosition(_.matrixWorld)),at.logarithmicDepthBuffer&&it.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&it.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),B!==_&&(B=_,Cn=!0,ai=!0)}if(ve.needsLights&&(jt.state.directionalShadowMap.length>0&&it.setValue(P,"directionalShadowMap",jt.state.directionalShadowMap,v),jt.state.spotShadowMap.length>0&&it.setValue(P,"spotShadowMap",jt.state.spotShadowMap,v),jt.state.pointShadowMap.length>0&&it.setValue(P,"pointShadowMap",jt.state.pointShadowMap,v)),G.isSkinnedMesh){it.setOptional(P,G,"bindMatrix"),it.setOptional(P,G,"bindMatrixInverse");const st=G.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),it.setValue(P,"boneTexture",st.boneTexture,v))}G.isBatchedMesh&&(it.setOptional(P,G,"batchingTexture"),it.setValue(P,"batchingTexture",G._matricesTexture,v),it.setOptional(P,G,"batchingIdTexture"),it.setValue(P,"batchingIdTexture",G._indirectTexture,v),it.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&it.setValue(P,"batchingColorTexture",G._colorsTexture,v));const In=H.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Ne.update(G,H,$t),(Cn||ve.receiveShadow!==G.receiveShadow)&&(ve.receiveShadow=G.receiveShadow,it.setValue(P,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(xt.envMapIntensity.value=U.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=wm()),Cn){if(it.setValue(P,"toneMappingExposure",O.toneMappingExposure),ve.needsLights&&El(xt,ai),he&&z.fog===!0&&Y.refreshFogUniforms(xt,he),Y.refreshMaterialUniforms(xt,z,Be,$e,y.state.transmissionRenderTarget[_.id]),ve.needsLights&&ve.lightProbeGrid){const st=ve.lightProbeGrid;xt.probesSH.value=st.texture,xt.probesMin.value.copy(st.boundingBox.min),xt.probesMax.value.copy(st.boundingBox.max),xt.probesResolution.value.copy(st.resolution)}Zi.upload(P,ys(ve),xt,v)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Zi.upload(P,ys(ve),xt,v),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&it.setValue(P,"center",G.center),it.setValue(P,"modelViewMatrix",G.modelViewMatrix),it.setValue(P,"normalMatrix",G.normalMatrix),it.setValue(P,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){const st=z.uniformsGroups;for(let Rn=0,si=st.length;Rn<si;Rn++){const ws=st[Rn];X.update(ws,$t),X.bind(ws,$t)}}return $t}function El(_,U){_.ambientLightColor.needsUpdate=U,_.lightProbe.needsUpdate=U,_.directionalLights.needsUpdate=U,_.directionalLightShadows.needsUpdate=U,_.pointLights.needsUpdate=U,_.pointLightShadows.needsUpdate=U,_.spotLights.needsUpdate=U,_.spotLightShadows.needsUpdate=U,_.rectAreaLights.needsUpdate=U,_.hemisphereLights.needsUpdate=U}function yl(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(_,U,H){const z=b.get(_);z.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),b.get(_.texture).__webglTexture=U,b.get(_.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:H,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,U){const H=b.get(_);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};const Al=P.createFramebuffer();this.setRenderTarget=function(_,U=0,H=0){L=_,V=U,W=H;let z=null,G=!1,he=!1;if(_){const ue=b.get(_);if(ue.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(P.FRAMEBUFFER,ue.__webglFramebuffer),$.copy(_.viewport),te.copy(_.scissor),xe=_.scissorTest,de.viewport($),de.scissor(te),de.setScissorTest(xe),F=-1;return}else if(ue.__webglFramebuffer===void 0)v.setupRenderTarget(_);else if(ue.__hasExternalTextures)v.rebindTextures(_,b.get(_.texture).__webglTexture,b.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Ue=_.depthTexture;if(ue.__boundDepthTexture!==Ue){if(Ue!==null&&b.has(Ue)&&(_.width!==Ue.image.width||_.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(_)}}const be=_.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(he=!0);const Ae=b.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ae[U])?z=Ae[U][H]:z=Ae[U],G=!0):_.samples>0&&v.useMultisampledRTT(_)===!1?z=b.get(_).__webglMultisampledFramebuffer:Array.isArray(Ae)?z=Ae[H]:z=Ae,$.copy(_.viewport),te.copy(_.scissor),xe=_.scissorTest}else $.copy(se).multiplyScalar(Be).floor(),te.copy(Ie).multiplyScalar(Be).floor(),xe=Pe;if(H!==0&&(z=Al),de.bindFramebuffer(P.FRAMEBUFFER,z)&&de.drawBuffers(_,z),de.viewport($),de.scissor(te),de.setScissorTest(xe),G){const ue=b.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,H)}else if(he){const ue=U;for(let be=0;be<_.textures.length;be++){const Ae=b.get(_.textures[be]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+be,Ae.__webglTexture,H,ue)}}else if(_!==null&&H!==0){const ue=b.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ue.__webglTexture,H)}F=-1},this.readRenderTargetPixels=function(_,U,H,z,G,he,Me,ue=0){if(!(_&&_.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=b.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),be){de.bindFramebuffer(P.FRAMEBUFFER,be);try{const Ae=_.textures[ue],Ue=Ae.format,ke=Ae.type;if(_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ue),!at.textureFormatReadable(Ue)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(ke)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=_.width-z&&H>=0&&H<=_.height-G&&P.readPixels(U,H,z,G,D.convert(Ue),D.convert(ke),he)}finally{const Ae=L!==null?b.get(L).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(_,U,H,z,G,he,Me,ue=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=b.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),be)if(U>=0&&U<=_.width-z&&H>=0&&H<=_.height-G){de.bindFramebuffer(P.FRAMEBUFFER,be);const Ae=_.textures[ue],Ue=Ae.format,ke=Ae.type;if(_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ue),!at.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,we),P.bufferData(P.PIXEL_PACK_BUFFER,he.byteLength,P.STREAM_READ),P.readPixels(U,H,z,G,D.convert(Ue),D.convert(ke),0);const tt=L!==null?b.get(L).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,tt);const Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Dl(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,we),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,he),P.deleteBuffer(we),P.deleteSync(Mt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,U=null,H=0){const z=Math.pow(2,-H),G=Math.floor(_.image.width*z),he=Math.floor(_.image.height*z),Me=U!==null?U.x:0,ue=U!==null?U.y:0;v.setTexture2D(_,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,Me,ue,G,he),de.unbindTexture()};const wl=P.createFramebuffer(),Cl=P.createFramebuffer();this.copyTextureToTexture=function(_,U,H=null,z=null,G=0,he=0){let Me,ue,be,Ae,Ue,ke,we,tt,Mt;const gt=_.isCompressedTexture?_.mipmaps[he]:_.image;if(H!==null)Me=H.max.x-H.min.x,ue=H.max.y-H.min.y,be=H.isBox3?H.max.z-H.min.z:1,Ae=H.min.x,Ue=H.min.y,ke=H.isBox3?H.min.z:0;else{const xt=Math.pow(2,-G);Me=Math.floor(gt.width*xt),ue=Math.floor(gt.height*xt),_.isDataArrayTexture?be=gt.depth:_.isData3DTexture?be=Math.floor(gt.depth*xt):be=1,Ae=0,Ue=0,ke=0}z!==null?(we=z.x,tt=z.y,Mt=z.z):(we=0,tt=0,Mt=0);const nt=D.convert(U.format),Ut=D.convert(U.type);let ve;U.isData3DTexture?(v.setTexture3D(U,0),ve=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(v.setTexture2DArray(U,0),ve=P.TEXTURE_2D_ARRAY):(v.setTexture2D(U,0),ve=P.TEXTURE_2D),de.activeTexture(P.TEXTURE0),de.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),de.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),de.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const jt=de.getParameter(P.UNPACK_ROW_LENGTH),je=de.getParameter(P.UNPACK_IMAGE_HEIGHT),$t=de.getParameter(P.UNPACK_SKIP_PIXELS),un=de.getParameter(P.UNPACK_SKIP_ROWS),Cn=de.getParameter(P.UNPACK_SKIP_IMAGES);de.pixelStorei(P.UNPACK_ROW_LENGTH,gt.width),de.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt.height),de.pixelStorei(P.UNPACK_SKIP_PIXELS,Ae),de.pixelStorei(P.UNPACK_SKIP_ROWS,Ue),de.pixelStorei(P.UNPACK_SKIP_IMAGES,ke);const ai=_.isDataArrayTexture||_.isData3DTexture,it=U.isDataArrayTexture||U.isData3DTexture;if(_.isDepthTexture){const xt=b.get(_),In=b.get(U),st=b.get(xt.__renderTarget),Rn=b.get(In.__renderTarget);de.bindFramebuffer(P.READ_FRAMEBUFFER,st.__webglFramebuffer),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let si=0;si<be;si++)ai&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,b.get(_).__webglTexture,G,ke+si),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,b.get(U).__webglTexture,he,Mt+si)),P.blitFramebuffer(Ae,Ue,Me,ue,we,tt,Me,ue,P.DEPTH_BUFFER_BIT,P.NEAREST);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||_.isRenderTargetTexture||b.has(_)){const xt=b.get(_),In=b.get(U);de.bindFramebuffer(P.READ_FRAMEBUFFER,wl),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,Cl);for(let st=0;st<be;st++)ai?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.__webglTexture,G,ke+st):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xt.__webglTexture,G),it?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,In.__webglTexture,he,Mt+st):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,In.__webglTexture,he),G!==0?P.blitFramebuffer(Ae,Ue,Me,ue,we,tt,Me,ue,P.COLOR_BUFFER_BIT,P.NEAREST):it?P.copyTexSubImage3D(ve,he,we,tt,Mt+st,Ae,Ue,Me,ue):P.copyTexSubImage2D(ve,he,we,tt,Ae,Ue,Me,ue);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else it?_.isDataTexture||_.isData3DTexture?P.texSubImage3D(ve,he,we,tt,Mt,Me,ue,be,nt,Ut,gt.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(ve,he,we,tt,Mt,Me,ue,be,nt,gt.data):P.texSubImage3D(ve,he,we,tt,Mt,Me,ue,be,nt,Ut,gt):_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,he,we,tt,Me,ue,nt,Ut,gt.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,he,we,tt,gt.width,gt.height,nt,gt.data):P.texSubImage2D(P.TEXTURE_2D,he,we,tt,Me,ue,nt,Ut,gt);de.pixelStorei(P.UNPACK_ROW_LENGTH,jt),de.pixelStorei(P.UNPACK_IMAGE_HEIGHT,je),de.pixelStorei(P.UNPACK_SKIP_PIXELS,$t),de.pixelStorei(P.UNPACK_SKIP_ROWS,un),de.pixelStorei(P.UNPACK_SKIP_IMAGES,Cn),he===0&&U.generateMipmaps&&P.generateMipmap(ve),de.unbindTexture()},this.initRenderTarget=function(_){b.get(_).__webglFramebuffer===void 0&&v.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?v.setTextureCube(_,0):_.isData3DTexture?v.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?v.setTexture2DArray(_,0):v.setTexture2D(_,0),de.unbindTexture()},this.resetState=function(){V=0,W=0,L=null,de.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const Im={wastescape:{year:["2025 至今","2025〜現在","2025년~현재","2025 至今","Depuis 2025"],category:["硕士论文项目","修士研究","석사 논문 프로젝트","碩士論文專案","Projet de maîtrise"],caption:["用 Unity 独立开发的挖掘类 Roguelite 游戏。","Unity で個人開発中の採掘ローグライト。","Unity로 혼자 개발 중인 채굴 로그라이트 게임입니다.","用 Unity 獨立開發的挖掘冒險 Roguelite。","Un jeu de fouilles de type roguelite créé en solo avec Unity."],summary:["我正在用 Unity 6.5 独立开发一款 2D 挖掘类 Roguelite 游戏。","Unity 6.5 で 2D 採掘ローグライトを一人で開発しています。","Unity 6.5로 2D 채굴 로그라이트 게임을 혼자 개발하고 있습니다.","我正在用 Unity 6.5 獨立開發一款 2D 挖掘冒險 Roguelite 遊戲。","Je développe en solo un jeu de fouilles en 2D de type roguelite avec Unity 6.5."],detail:["我设计了可复现的地形生成器、网格移动系统和危险物之间的连锁反应，还为玩家挖出的文物做了档案库。","同じ条件で同じ地形を生成する仕組み、マス単位の移動、危険物の連鎖反応を実装しました。発掘した遺物を収める図鑑も作りました。","같은 조건에서 지형을 재현할 수 있는 생성기와 칸 단위 이동 시스템을 만들고, 위험 요소가 연쇄 반응을 일으키도록 설계했습니다. 플레이어가 발굴한 유물을 모아 볼 수 있는 도감도 만들었습니다.","我設計了能重現相同地形的生成器、格狀移動系統和危險物之間的連鎖反應，也為玩家挖出的文物製作了圖鑑。","J’ai conçu un générateur de terrains reproductibles, un système de déplacement sur grille et des réactions en chaîne entre les dangers. J’ai aussi créé un catalogue des artéfacts déterrés."],imageAlt:["挖掘界面中的状态条、工具栏、背包和回收选项","採掘画面のステータスバー、道具、リュックと回収パネル","채굴 화면의 상태 표시줄, 도구 모음, 배낭과 회수 메뉴","挖掘畫面的狀態列、工具列、背包與回收選項","Barre d’état, outils, sac et options de recyclage pendant les fouilles"],tags:[["Unity","C#","程序化生成","HUD 设计"],["Unity","C#","自動生成","HUD デザイン"],["Unity","C#","절차적 생성","HUD 디자인"],["Unity","C#","程序化生成","HUD 設計"],["Unity","C#","Génération procédurale","Interface"]],links:[["在浏览器中试玩（itch.io）","ブラウザで遊ぶ（itch.io）","브라우저에서 플레이하기 (itch.io)","在瀏覽器試玩（itch.io）","Jouer dans le navigateur (itch.io)"]],gallery:[["野外仪表 · HUD","フィールド計器・HUD","탐사 계기판 · HUD","野外探索介面 · HUD","Interface d’exploration"],["背包","リュック","배낭","背包","Sac à dos"],["机器人系统 · HUD","ロボット OS・HUD","로봇 시스템 · HUD","機器人系統 · HUD","Interface du robot"],["展览封面","展示用カバー","전시 포스터","展覽海報","Affiche de l’exposition"]]},"beaver-world":{year:["2026 至今","2026〜現在","2026년~현재","2026 至今","Depuis 2026"],category:["UBC Okanagan · 勤工助学","UBC Okanagan・学内就労","UBC Okanagan · 교내 근로","UBC Okanagan · 校內工讀","UBC Okanagan · Emploi étudiant"],caption:["一款讲述奥肯那根河狸与水资源保护的 3D 游戏。","オカナガンのビーバーと水資源保全を描く 3D ゲーム。","오카나간의 비버와 수자원 보호를 다룬 3D 교육 게임입니다.","一款探討奧肯那根地區河狸與水資源保育的 3D 遊戲。","Un jeu 3D sur les castors et la protection de l’eau dans l’Okanagan."],summary:["我在这款关注奥肯那根地区河狸与水资源保护的 3D 教育游戏中担任技术美术和开发者。","オカナガン地方のビーバーと水資源保全を扱う 3D 教育ゲームに、テクニカルアーティスト兼開発者として参加しました。","오카나간 지역의 비버와 수자원 보호를 다룬 3D 교육 게임에 테크니컬 아티스트 겸 개발자로 참여했습니다.","我在這款以奧肯那根地區河狸與水資源保育為主題的 3D 教育遊戲中，負責技術美術與程式開發。","J’ai travaillé comme artiste technique et développeur sur ce jeu éducatif en 3D consacré aux castors et à la protection de l’eau dans l’Okanagan."],detail:["我制作了一套植被生成工具，按各场景的生态规则，在五个面积各为 4 平方公里的场景中生成树木、灌木和草地。优化后，每帧的三角形数量从 2.55 亿降至约 4000 万，纹理内存从 3.5 GB 降至 1.7 GB。我还制作了山火和灾后植被恢复效果，并设计了主菜单及其实时 3D 背景。","各シーンの生態条件に合わせ、樹木や低木、草を自動配置するツールを開発しました。対象は各 4 km² の 5 シーンです。1 フレームの三角形数を 2 億 5500 万から約 4000 万に、テクスチャメモリを 3.5 GB から 1.7 GB に削減しました。山火事と植生の回復を表現し、メインメニューとリアルタイム 3D 背景も制作しました。","각각 4km²에 달하는 다섯 개의 장면에 나무와 관목, 풀을 자동으로 배치하는 도구를 만들었습니다. 장면마다 다른 생태 조건을 반영했습니다. 최적화를 통해 프레임당 삼각형 수를 2억 5,500만 개에서 약 4,000만 개로, 텍스처 메모리 사용량을 3.5GB에서 1.7GB로 줄였습니다. 산불과 그 이후 식생이 회복되는 과정도 구현했습니다. 메인 메뉴와 실시간 3D 배경을 디자인했습니다.","我製作了一套植被生成工具，依照各地的生態條件，在五個各占 4 平方公里的場景中配置樹木、灌木與草地。經過效能最佳化，每幀的三角形數量從 2.55 億降到約 4,000 萬，貼圖記憶體用量從 3.5 GB 降到 1.7 GB。我也製作了森林野火與災後植被復育的效果，並設計主選單和即時算繪的 3D 背景。","J’ai créé un outil qui répartit les arbres, les arbustes et les herbes selon les conditions écologiques de cinq scènes de 4 km² chacune. Mes optimisations ont ramené le nombre de triangles par image de 255 à environ 40 millions et la mémoire des textures de 3,5 à 1,7 Go. J’ai aussi créé les effets de feu de forêt et de repousse, puis conçu le menu principal et son décor 3D en temps réel."],tags:[["Unity HDRP","程序化生成","性能优化"],["Unity HDRP","自動生成","最適化"],["Unity HDRP","절차적 생성","성능 최적화"],["Unity HDRP","程序化生成","效能最佳化"],["Unity HDRP","Génération procédurale","Optimisation"]],imageAlt:["夕阳下的河岸和实时渲染的 Beaver World 主菜单","夕暮れの川辺をリアルタイムで描画する Beaver World のメインメニュー","해 질 무렵의 강변을 실시간으로 렌더링한 Beaver World 메인 메뉴","夕陽下的河岸與即時算繪的 Beaver World 主選單","Menu de Beaver World sur une rive au coucher du soleil, rendu en temps réel"],links:[["项目网站","プロジェクトサイト","프로젝트 웹사이트","專案網站","Site du projet"]],gallery:[["主菜单","メインメニュー","메인 메뉴","主選單","Menu principal"],["过火后的森林","焼け跡の森","산불이 지나간 숲","野火過後的森林","Forêt après le feu"],["01   烧焦的河岸","01   焼けた川岸","01   불에 탄 강변","01   焦黑的河岸","01   Rive calcinée"],["02   新芽初生","02   芽吹き","02   돋아나는 새싹","02   新芽萌發","02   Premières pousses"],["03   灌木回归","03   低木の再生","03   다시 자란 관목","03   灌木重生","03   Retour des arbustes"],["04   湿地","04   湿地","04   습지","04   濕地","04   Milieu humide"],["四个阶段对比","4 段階の比較","네 단계 비교","四個階段的比較","Comparaison des quatre étapes"]]},"destination-imagination":{caption:["VR 游乐体验，虚拟驾驶舱与实体布景一一对应。","実物のセットと仮想の操縦席を重ねた VR ライド。","실제 세트와 가상 조종석을 맞춰 만든 VR 놀이기구입니다.","虛擬駕駛艙和實體布景相互對應的 VR 乘坐體驗。","Une attraction en RV où le cockpit virtuel reproduit le décor réel."],summary:["这是学生团队为 2018 年 SCAD Day 展览用虚幻引擎开发的 VR 游乐体验。","2018 年の SCAD Day に向け、学生チームで Unreal Engine を使って制作した VR ライドです。","2018년 SCAD Day 전시를 위해 학생 팀이 Unreal Engine으로 제작한 VR 놀이기구입니다.","這是學生團隊為 2018 年 SCAD Day 展覽，以 Unreal Engine 開發的 VR 乘坐體驗。","Notre équipe étudiante a créé cette attraction en réalité virtuelle avec Unreal Engine pour le salon SCAD Day de 2018."],detail:["作为场景美术，我按照舞台美术团队搭建的实体布景，在 VR 中还原了飞船驾驶舱。","背景アーティストとして、美術チームが組んだ実物のセットに合わせ、宇宙船の操縦席を VR 空間に再現しました。","배경 아티스트로 참여해 무대 미술팀이 만든 실제 세트에 맞춰 우주선 조종석을 VR 공간에 재현했습니다.","我負責場景美術，依照舞台美術團隊搭建的實體布景，在虛擬實境中重現太空船的駕駛艙。","Comme artiste d’environnement, j’ai recréé en réalité virtuelle le cockpit du vaisseau à partir du décor construit par l’équipe de scénographie."],imageAlt:["2018 年 SCAD Day 展览现场的 VR 体验","SCAD Day 2018 での VR ライドの実演","2018년 SCAD Day에서 진행한 VR 체험","2018 年 SCAD Day 展覽現場的 VR 體驗","Démonstration en réalité virtuelle au salon SCAD Day de 2018"],tags:[["Unreal Engine","VR","场景美术"],["Unreal Engine","VR","背景美術"],["Unreal Engine","VR","배경 아트"],["Unreal Engine","VR","場景美術"],["Unreal Engine","RV","Décors"]],links:[["虚幻引擎专题报道","Unreal Engine 特集記事","Unreal Engine 특집 기사","Unreal Engine 專題報導","Article d’Unreal Engine"],["观看视频（YouTube）","動画を見る（YouTube）","영상 보기 (YouTube)","觀看影片（YouTube）","Voir la vidéo (YouTube)"]],gallery:[["舞台实景","舞台セット","무대 세트","舞台布景","Décor sur scène"],["舞台上的演员","舞台上の出演者","무대 위의 배우","舞台上的演員","Interprètes sur scène"],["舞台灯光","舞台照明","무대 조명","舞台燈光","Éclairage de scène"],["展览入口","展示入口","전시장 입구","展場入口","Entrée du salon"],["头显内画面","ヘッドセット内の映像","헤드셋 속 화면","頭戴式顯示器中的畫面","Vue dans le casque"]]},"material-transition-study":{title:["材质过渡研究","マテリアル遷移の研究","재질 전환 연구","材質轉換研究","Transition de matériaux"],caption:["实时着色器逐渐显露锈层下的金属表面。","さびの下の金属が現れるリアルタイムシェーダー。","녹 아래의 금속이 서서히 드러나는 실시간 셰이더입니다.","即時著色器逐漸顯露鏽層下的金屬表面。","Un nuanceur révèle peu à peu le métal sous la rouille."],summary:["这款实时材质能让锈蚀的金属表面逐渐恢复如新。","さびた金属が徐々に新品へ変わるリアルタイムマテリアルです。","녹슨 금속이 새것처럼 변하는 과정을 실시간으로 보여 주는 머티리얼입니다.","這款即時材質能讓鏽蝕的金屬表面逐漸恢復如新。","Ce matériau en temps réel redonne progressivement à une surface rouillée l’aspect du métal neuf."],detail:["我在虚幻引擎 4 中制作了程序化遮罩，用它控制材质变化时哪些区域先褪去铁锈，露出下方的金属。","Unreal Engine 4 でプロシージャルマスクを作り、さびが落ちて金属が現れる範囲を制御しました。","Unreal Engine 4에서 절차적 마스크를 만들고 금속 표면의 어느 부분부터 녹이 사라지는지 조절했습니다.","我在 Unreal Engine 4 裡製作了程序化遮罩，控制材質轉換時哪些區域會先褪去鐵鏽，露出底下的金屬。","Dans Unreal Engine 4, j’ai créé un masque procédural pour déterminer où la rouille disparaît en premier et laisse voir le métal pendant la transition."],imageAlt:["虚幻引擎中的材质过渡节点图","Unreal Engine のマテリアル遷移グラフ","Unreal Engine의 재질 전환 노드 그래프","Unreal Engine 中的材質轉換節點圖","Graphe de transition des matériaux dans Unreal Engine"],tags:[["材质","视觉特效"],["マテリアル","視覚効果"],["머티리얼","시각 효과"],["材質","視覺特效"],["Matériaux","Effets visuels"]],links:[["观看视频（YouTube）","動画を見る（YouTube）","영상 보기 (YouTube)","觀看影片（YouTube）","Voir la vidéo (YouTube)"]],gallery:[["模型对照图","モデル比較","모델 비교","模型對照圖","Comparaison des modèles"],["锈蚀","さび","녹슨 상태","鏽蝕","Rouillé"],["过渡中","変化の途中","전환 중","轉換中","Transition"],["崭新","新品","새것","嶄新","Neuf"],["材质节点图","マテリアルグラフ","머티리얼 노드 그래프","材質節點圖","Graphe du matériau"],["场景","シーン","장면","場景","Scène"]]}},Yo={"Design studies":["设计探索","デザインの検討","디자인 탐구","設計探索","Études de conception"],"After the wildfire":["山火过后","山火事のあと","산불이 지나간 뒤","野火過後","Après le feu de forêt"],"Vegetation and performance":["植被生成与性能优化","植生の生成と最適化","식생 생성과 성능 최적화","植被生成與效能最佳化","Végétation et performance"],"Surface study":["表面材质研究","表面の研究","표면 재질 연구","表面材質研究","Étude de surface"],"Live show":["现场演出","実演","현장 공연","現場演出","Spectacle sur scène"]},$r=n=>Yo[n]?Zn(n,...Yo[n]):n;function rs(n){const e=Im[n.id];if(Tt==="en"||!e)return n;const t={...n};for(const[i,a]of Object.entries(e))i==="links"||i==="gallery"||(t[i]=Zn(n[i],...a));return e.year&&(t.subtitle=t.category+" · "+t.year),t.links=n.links.map((i,a)=>({...i,label:e.links[a]?Zn(i.label,...e.links[a]):i.label})),t.gallery=n.gallery.map((i,a)=>({...i,caption:e.gallery[a]?Zn(i.caption,...e.gallery[a]):i.caption})),n.video&&(t.video={...n.video,ariaLabel:t.imageAlt}),t}function Jr(n,e){return{preprinted:e!=="en"&&n!=="research"&&n!=="cv",sticker:"textures/labels/"+(e==="en"?"":e+"/")+n+".svg"}}function Rm({works:n=[],publications:e=[]}={}){const t=[{id:"about",code:"SUN-01",title:"BIO",subtitle:"UBC Okanagan · MA IGS",category:"CORE",group:"core",year:"2026",accentColor:"#5B4FE8",shellTint:"#50525a",badge:"BIO",route:"#about",targetSection:"about",summary:"Zhehao Sun — Game Designer & HCI Researcher, supervised by Dr. Megan Smith."},{id:"research",code:"SUN-02",title:"RESEARCH",subtitle:`${e.length} Papers · 2026 DOI`,category:"CORE",group:"core",year:"2026",accentColor:"#1E6FE6",shellTint:"#184596",translucency:.77,badge:`${e.length} DOI`,route:"#research",targetSection:"research",summary:`Complete index of ${e.length} peer-reviewed 2026 publications with verified DOI links.`},{id:"cv",code:"SUN-03",title:"CV",subtitle:"CV · PDF · Contact",category:"CORE",group:"core",year:"2026",accentColor:"#0F8B78",shellTint:"#08794c",translucency:.82,badge:"PDF",route:"#cv",targetSection:"cv",summary:"Embedded CV preview, direct PDF download, and verified academic links."},{id:"works",code:"SUN-04",title:"WORKS",subtitle:`${n.length} Projects · Drawer`,category:"CORE",group:"core",year:"2018–26",accentColor:"#D96B27",shellTint:"#c53922",translucency:.45,badge:`${n.length} PRJ`,route:"#works",targetSection:"works",summary:`Extensible project shelf (${n.length} works). Projects populate the Works selector.`}],[i,a,s,o]=t,r={id:"contact",title:"CONTACT",badge:"MAIL",subtitle:"Contact & Profiles",category:"CORE",group:"core",year:"2026",accentColor:"#ffbb16",shellTint:"#50525a",route:"#contact",targetSection:"contact"};return[{...i,title:"ABOUT"},a,o,s,r].map((c,l)=>({...c,code:"SUN-0"+(l+1),title:Tt==="en"?c.title:Rr(c.id),...Jr(c.id,Tt),subtitle:Zn(c.subtitle,"掌机作品集","ポートフォリオ","포트폴리오","掌機作品集","Portfolio")}))}const Nt={source:"fallback-default",boot:{staticNoiseMs:650,logoDropMs:1150,holdLogoMs:1100,zoomIntoScreenMs:750,durationMs:3650,dropDurationMs:1150,holdMs:1100,zoomDurationMs:750,wordmark:"ZhehaoSun",subtitle:"GAME DESIGN",easing:"cubic-bezier(0.22, 1, 0.36, 1)"},rackSpring:{stiffness:340,damping:22,mass:1,overshoot:.097,settleMs:364},stagger:{neighborDelayMs:33,neighborShiftX:.08,maxAffectedNeighbors:3},hover:{pullOutZ:.26,liftY:.14,tiltXDeg:-6.5,scale:1.06},shelfHover:{focusScale:1.82,pullOutZ:.62,pullOutY:-.22,consoleTiltForwardDeg:54,consoleTiltMs:420,staggerMs:33},cartridgeInsert:{detachAndFlip180Ms:340,dropIntoSlotMs:390,seatSnapMs:120,tiltUprightMs:240,screenBootFlashMs:140,zoomToReadingMs:460,totalDurationMs:1690},transitionShutter220:{durationMs:205,scanlineIntensity:.42,rgbOffsetPx:2.5,sparkCount:64},transitionEject850:{durationMs:850,pullBackMs:220,insertMs:380,flashZoomMs:250},zzzArchiveFilter:{accentYellow:"#E8F700",backgroundDim:.34,scanlinePitchPx:3,scanlineOpacity:.06,grainOpacity:.04,unselectedDim:.42},scanline:{opacity:.04,pitchPx:3},chromaticAberration:{maxOffsetPx:2.5,peakAt:.35},palette:{shellGlacier:"#9CA3C4",shellWarmGrey:"#C9C4B8",accentAmber:"#F5B82E",accentYellow:"#E8F700",accentCyan:"#38BDF8",accentLime:"#A7E82B",paperBg:"#F4F5F8",paperInk:"#111622"},audioBootNotes:[{note:"C6",freqHz:1048.58,startMs:0,durationMs:70,gain:.16,wave:"square"},{note:"C7",freqHz:2080.51,startMs:70,durationMs:703,gain:.12,wave:"square"}]};function Jt(n,e){return{...n,...e&&typeof e=="object"?e:{}}}async function Dm(){try{const n=await fetch("./data/motion-spec.json",{cache:"no-store"});if(!n.ok)return Nt;const e=await n.json();return!e||typeof e!="object"?Nt:{...Nt,...e,source:"data/motion-spec.json",boot:Jt(Nt.boot,e.boot),rackSpring:Jt(Nt.rackSpring,e.rackSpring),stagger:Jt(Nt.stagger,e.stagger),hover:Jt(Nt.hover,e.hover),shelfHover:Jt(Nt.shelfHover,e.shelfHover),cartridgeInsert:Jt(Nt.cartridgeInsert,e.cartridgeInsert),transitionShutter220:Jt(Nt.transitionShutter220,e.transitionShutter220),transitionEject850:Jt(Nt.transitionEject850,e.transitionEject850),zzzArchiveFilter:Jt(Nt.zzzArchiveFilter,e.zzzArchiveFilter),scanline:Jt(Nt.scanline,e.scanline),chromaticAberration:Jt(Nt.chromaticAberration,e.chromaticAberration),palette:Jt(Nt.palette,e.palette),audioBootNotes:Array.isArray(e.audioBootNotes)&&e.audioBootNotes.length?e.audioBootNotes:Nt.audioBootNotes}}catch{return Nt}}var Nm={en:{male:"not-again",female:"not-again-female"},zh:{male:"not-again-zh",female:"not-again-zh-female"},ja:{male:"not-again-ja",female:"not-again-ja-female"},ko:{male:"not-again-ko",female:"not-again-ko-female"},fr:{male:"not-again-fr",female:"not-again-fr-female"},"zh-hant":{male:"not-again-zh-hant",female:"not-again-zh-hant-female"}};class Pm{constructor(e=null,t="male",i="en"){this.enabled=!1,this.ctx=null,this.masterGain=null,this.motionSpec=e,this.lastHoverAt=0,this.mechanical=null,this.samples=new Map,this.loading=new Map,this.previewId=0,this.setVoice(t,i)}setMotionSpec(e){this.motionSpec=e}setEnabled(e){return this.enabled=!!e,this.enabled?(this._ensureContext(),navigator.userActivation?.hasBeenActive&&this.unlock()):(this.previewId++,this.mechanical?.stop()),this.masterGain&&this.masterGain.gain.setTargetAtTime(this.enabled?.14:0,this.ctx.currentTime,.006),this.enabled}unlock(){if(!this.enabled)return;const e=this._ensureContext();e&&(e.state==="suspended"&&(this.unlocking=e.resume().catch(()=>{})),this._loadSample("cartridge"))}setVoice(e,t){this.cancelVoicePreview();const i=e==="female";this.breathSample=i?"breath":"breath-male",this.lineSample=Nm[t]?.[i?"female":"male"]}async previewVoice(){if(!this.enabled)return;const e=++this.previewId,t=()=>e===this.previewId&&this.enabled&&this.ctx?.state==="running";if(await this.prepareRepair(),!t())return;const i=()=>{t()&&this._playSample(this.breathSample)};this._playSample(this.lineSample)?this.mechanical.addEventListener("ended",i,{once:!0}):i()}cancelVoicePreview(){this.previewId++,this.stopSample(this.lineSample),this.stopSample(this.breathSample)}prepareRepair(){return Promise.all([this.lineSample&&this._loadSample(this.lineSample),this._loadSample(this.breathSample)])}_loadSample(e){const{ctx:t,samples:i,loading:a}=this;if(!this.enabled||!t||i.has(e))return;if(a.has(e))return a.get(e);const s=fetch(`./audio/${e}.wav`).then(o=>{if(!o.ok)throw new Error(`Missing ${e} sample`);return o.arrayBuffer()}).then(o=>t.decodeAudioData(o)).then(o=>i.set(e,o)).catch(()=>{}).finally(()=>a.delete(e));return a.set(e,s),s}stopSample(e){this.mechanical&&this.mechanical.buffer===this.samples.get(e)&&this.mechanical.stop()}_ensureContext(){if(this.ctx)return this.ctx;const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;try{return this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.14,this.masterGain.connect(this.ctx.destination),this.ctx}catch{return null}}_tone({freqHz:e=440,endFreqHz:t=null,startOffsetSec:i=0,durationSec:a=.08,gain:s=.14,wave:o="square"}){const r=this._ensureContext();if(!r||!this.masterGain)return;const c=r.currentTime+Math.max(0,i),l=r.createOscillator(),f=r.createGain();l.type=o,l.frequency.setValueAtTime(e,c),t&&t>0&&l.frequency.exponentialRampToValueAtTime(t,c+a),f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(s,c+.006),f.gain.exponentialRampToValueAtTime(1e-4,c+a),l.connect(f),f.connect(this.masterGain),l.start(c),l.stop(c+a+.02)}_noiseBurst({startOffsetSec:e=0,durationSec:t=.09,gain:i=.05,filterFreqHz:a=1800}){const s=this._ensureContext();if(!s||!this.masterGain)return;const o=Math.max(128,Math.floor(s.sampleRate*t)),r=s.createBuffer(1,o,s.sampleRate),c=r.getChannelData(0);for(let p=0;p<o;p+=1)c[p]=(Math.random()*2-1)*(1-p/o);const l=s.createBufferSource();l.buffer=r;const f=s.createBiquadFilter();f.type="bandpass",f.frequency.value=a,f.Q.value=1.4;const u=s.createGain(),d=s.currentTime+Math.max(0,e);u.gain.setValueAtTime(i,d),u.gain.exponentialRampToValueAtTime(1e-4,d+t),l.connect(f),f.connect(u),u.connect(this.masterGain),l.start(d),l.stop(d+t+.02)}_playSample(e,t=0,i,a=1){const s=this.samples.get(e);if(!s)return!1;this.mechanical?.stop();const o=this.ctx.createBufferSource(),r=this.ctx.createGain();return this.mechanical=o,o.buffer=s,r.gain.value=a,o.connect(r),r.connect(this.masterGain),o.onended=()=>{this.mechanical===o&&(this.mechanical=null)},o.start(0,t,i??s.duration),!0}_keyClick(e,t){const i=t==="rubber",a=t==="switch",s=(e?.56:1)*(i?.54:a?1.18:.88),o=(e?1.36:1)*(i?.68:a?1.19:1)*(.97+.06*Math.random());this._noiseBurst({durationSec:.023,gain:.35*s,filterFreqHz:2350*o}),this._noiseBurst({durationSec:.048,gain:.22*s,filterFreqHz:670*o,startOffsetSec:.002}),this._tone({freqHz:368*o,endFreqHz:174*o,durationSec:.037,gain:.095*s,wave:"sine"})}play(e,t){const i=this.ctx;if(!(!this.enabled||!i)){if(i.state!=="running"){if(e==="key-down"&&this.unlocking){const a=performance.now()+55;this.unlocking.then(()=>{this.enabled&&i.state==="running"&&performance.now()<a&&this._keyClick(!1,t)})}return}if(e==="secret"||e.startsWith("star-")){(e==="secret"?[392,523.25,659.25,1046.5]:e==="star-5"?[1174.66,987.77,1174.66,1567.98,2093]:[[523.25,659.25,783.99,987.77,1174.66][Number(e.slice(-1))-1]]).forEach((o,r)=>{this._tone({freqHz:o,wave:"triangle",gain:.23,durationSec:.46,startOffsetSec:r*.098}),this._tone({freqHz:o*2.002,wave:"sine",gain:.053,durationSec:.23,startOffsetSec:r*.098})});return}switch(e){case"key-down":case"key-up":return this._keyClick(e==="key-up",t);case"static":{this._noiseBurst({durationSec:.14,gain:.045,filterFreqHz:2200});break}case"boot":case"logo":{const a=e==="logo"?.24*(t??825)/825:1;if(i.state==="suspended")break;[698,880,1047,698,880,1047,466].forEach((s,o)=>{const r=o*.049*a,c=(o===6?2.1:.69)*a;this._tone({freqHz:s,startOffsetSec:r,durationSec:c,gain:.27,wave:"triangle"}),this._tone({freqHz:s*2.002,startOffsetSec:r,durationSec:c*.71,gain:.062,wave:"sine"})});break}case"confirm":if(i.state==="running")for(const[a,s]of[[2093,.29],[4186,.082],[6278,.023]])this._tone({freqHz:a,gain:s,durationSec:1.45,wave:"sine"});break;case"not-again":return this._playSample(this.lineSample)?this.samples.get(this.lineSample).duration*1e3:0;case"breath":if(this._playSample(this.breathSample))break;this._noiseBurst({durationSec:.42,gain:.115,filterFreqHz:1350});break;case"hover":{const a=performance.now();if(a-this.lastHoverAt<55)return;this.lastHoverAt=a,this._noiseBurst({durationSec:.022,gain:.04,filterFreqHz:3200}),this._tone({freqHz:720,endFreqHz:980,durationSec:.03,gain:.065,wave:"triangle"});break}case"select":{this._tone({freqHz:340,endFreqHz:620,durationSec:.075,gain:.09,wave:"triangle"}),this._noiseBurst({startOffsetSec:.02,durationSec:.04,gain:.03,filterFreqHz:1500});break}case"slide":{this._playSample("cartridge",0,.25,.59)||this._noiseBurst({durationSec:.11,gain:.07,filterFreqHz:1300});break}case"insert":{if(this._playSample("cartridge",.25,.25,.98))break;this._noiseBurst({durationSec:.055,gain:.05,filterFreqHz:950}),this._tone({freqHz:220,endFreqHz:110,startOffsetSec:.04,durationSec:.05,gain:.14,wave:"square"});break}case"seat":case"latch":{this._noiseBurst({durationSec:.035,gain:.09,filterFreqHz:1400}),this._tone({freqHz:160,endFreqHz:72,durationSec:.055,gain:.19,wave:"square"}),this._tone({freqHz:1320,endFreqHz:1760,startOffsetSec:.045,durationSec:.045,gain:.07,wave:"triangle"});break}case"eject":case"browse":{if(e==="eject"&&this._playSample("cartridge",.5,.56,.93))break;this._tone({freqHz:240,endFreqHz:520,durationSec:.065,gain:.09,wave:"triangle"}),this._noiseBurst({durationSec:.03,gain:.04,filterFreqHz:2400});break}case"shutter":{this._tone({freqHz:1240,endFreqHz:310,durationSec:.048,gain:.12,wave:"sawtooth"}),this._tone({freqHz:880,endFreqHz:1320,startOffsetSec:.05,durationSec:.055,gain:.08,wave:"triangle"});break}case"page":case"open":{this._tone({freqHz:880,endFreqHz:1318.5,durationSec:.055,gain:.1,wave:"triangle"});break}case"back":case"return":{this._tone({freqHz:587.33,endFreqHz:392,durationSec:.075,gain:.1,wave:"triangle"});break}case"toggle":case"switch":{this._tone({freqHz:760,durationSec:.032,gain:.07,wave:"square"});break}}}}dispose(){this.previewId++,this.ctx&&(this.samples=new Map,this.mechanical=null,this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null)}}function ct(n,e="",t=!1,i=null){if(!n?.src)return"";const a=i?.caption||n.caption,s=Tt!=="en"&&a&&e!=="Live show"?a:$r(e||n.caption||"Image");return`<figure class="work-figure">
    <button type="button" class="frame" ${i?.src?`data-original="${Ot(Ii(i.src))}"`:""} data-frame="${Ot(s)}" aria-label="${Ot(pt("Enlarge {0}",s))}">
      <img src="${Ot(Ii(n.src))}" alt="${Ot(n.caption||s)}" loading="${t?"eager":"lazy"}" decoding="async">
    </button>
    <figcaption>${Ot(s)}</figcaption>
  </figure>`}const ri=n=>`<h2 class="chapter">${Ot($r(n))}</h2>`,xn=(n,e="")=>`<div class="work-gallery-grid ${e}">${n.join("")}</div>`;function Lm(n,e,t,i){const{gallery:a=[],summary:s="",detail:o=""}=n,r={src:n.image||n.landscape,caption:n.imageAlt||n.title},c=`<div class="work-copy">
    <p class="summary">${Ot(s)}</p>
    ${i?`<p class="tag-row">${i}</p>`:""}
    ${t?`<div class="cta-row">${t}</div>`:""}
  </div>`,l=o&&o!==s?`<p class="explanation">${Ot(o)}</p>`:"";switch(n.id){case"wastescape":return`<div class="work-lead">
          ${ct(r,"Field Instrument · HUD",!0,a[0])}
          <div>${c}${l}</div>
        </div>
        ${ri("Design studies")}
        ${xn([ct(a[2],"Robot OS · HUD"),ct(a[1],"Backpack"),ct(a[3],"Exhibition cover")],"studies")}`;case"beaver-world":return`<div class="work-lead">
          <div class="work-media">${e}</div>${c}
        </div>
        ${ri("After the wildfire")}
        ${xn([ct(a[2],"01   Burned riverbank"),ct(a[3],"02   First regrowth"),ct(a[4],"03   Shrubs return"),ct(a[5],"04   Wetland")],"cycles")}
        ${ri("Vegetation and performance")}${l}
        ${xn([ct(a[1],"Burnt forest"),ct(a[6],"All four cycles")])}
        ${ct(a[0],"Main menu")}`;case"destination-imagination":return`${xn([ct(a[0],"On stage",!0),ct(a[4],"In the headset",!0)],"paired")}
        <div class="work-notes">${c}${l}</div>
        ${ri("SCAD Day 2018")}
        ${xn([ct(a[3],"Exhibition entrance"),ct(a[1],"Performer on stage")])}
        ${xn([ct(a[2],"Stage lighting"),ct(r,"Live show")],"inventory")}`;case"material-transition-study":return`${xn([ct(a[1],"Rusted",!0),ct(a[2],"Transition",!0),ct(a[3],"New",!0)],"states")}
        <div class="work-notes">${c}${l}</div>
        ${ri("Surface study")}${xn([ct(a[0],"Model sheet"),ct(a[5],"Scene")])}
        ${ri("Unreal Engine 4")}${ct(a[4],"Material graph")}`;default:return`<div class="work-lead"><div>${e||ct(r,n.title,!0)}</div>
        <div>${c}${l}</div></div>${xn(a.map(f=>ct(f)))}`}}function Um(n,e){const t=[...e.querySelectorAll("[data-frame]")];if(!t.length)return null;const i=document.createElement("div");i.className="frame-viewer",i.hidden=!0,i.innerHTML=`<div class="viewer-stage"><button type="button" class="magnify" aria-label="${pt("Zoom in")}"><img alt=""></button></div>
    <div class="viewer-controls">
      <button class="previous" type="button" aria-label="${pt("Previous image")}"></button>
      <span aria-live="polite"></span>
      <button class="next" type="button" aria-label="${pt("Next image")}"></button>
      <button class="leave" type="button"><i>B</i> <span>${pt("Back")}</span></button>
    </div>`,e.append(i);const[a,s]=e.children,o=i.querySelector(".viewer-stage"),r=i.querySelector(".magnify"),c=r.querySelector("img");let l,f,u;function d(S){o.classList.toggle("zoomed",S),r.setAttribute("aria-label",pt(S?"Zoom out":"Zoom in")),o.scrollLeft=(o.scrollWidth-o.clientWidth)/2,o.scrollTop=(o.scrollHeight-o.clientHeight)/2}function p(S){if(i.hidden)return;l=(S+t.length)%t.length;const h=t[l],m=h.querySelector("img");c.src=h.dataset.original||m.src,c.alt=m.alt,i.querySelector("span").textContent=`${l+1} / ${t.length}   ${h.dataset.frame}`,d(!1),r.focus({preventScroll:!0})}function g(){i.hidden=!0,a.hidden=s.hidden=!1,n.scrollTop=u,f.focus({preventScroll:!0})}return t.forEach((S,h)=>{S.onclick=()=>{f=S,u=n.scrollTop,s.querySelector("video")?.pause(),a.hidden=s.hidden=!0,i.hidden=!1,n.scrollTop=0,p(h)}}),i.querySelector(".previous").onclick=()=>p(l-1),i.querySelector(".next").onclick=()=>p(l+1),i.querySelector(".leave").onclick=g,r.onclick=()=>d(!o.classList.contains("zoomed")),c.onload=()=>{i.hidden||d(o.classList.contains("zoomed"))},S=>{if(i.hidden)return!1;if(S==="BtnB")g();else if(S==="BtnA")r.click();else if(S==="Right"||S==="Left")p(l+(S==="Right"?1:-1));else if(S==="Down"||S==="Up")o.scrollBy({top:(S==="Down"?1:-1)*o.clientHeight*.5});else return!1;return!0}}class Om{constructor(e,t,{reducedMotion:i=!1,onClose:a}={}){this.dialog=e,this.shell=t,this.reducedMotion=i,this.onClose=a,this.currentWorkId=null,this.dialog.addEventListener("close",()=>{if(this.dialog.open)return;this._pauseAndClearMedia(),this.dialog.returnValue="";const s=this.currentWorkId;this.currentWorkId=null,this.onClose?.(s)})}setReducedMotion(e){this.reducedMotion=!!e}_pauseAndClearMedia(){this.viewer=null;const e=this.shell.querySelector("video");e&&(e.pause(),e.removeAttribute("src"),e.replaceChildren(),e.load()),this.shell.innerHTML=""}open(e,t=[]){if(!e)return;this._pauseAndClearMedia(),this.currentWorkId=e.id,this.dialog.scrollTop=0;const i=(e.tags||[]).map(l=>`<span>${Ot(l)}</span>`).join(" · "),a=t.map((l,f)=>l.workId===e.id?`<a class="btn-primary" href="#paper/${f}" data-related title="${Ot(l.title)}">${pt("Related paper")}</a>`:"").join(""),s=(e.links||[]).map(l=>`
        <a class="btn-primary" href="${Ii(l.href)}" target="_blank" rel="noopener">
          ${Ot(l.label)}
        </a>
      `).join("")+a,o=e.video?`<div class="work-video-wrap">
      <video controls muted playsinline loop preload="metadata" class="picked"
        width="${Number(e.video.width||1280)}" height="${Number(e.video.height||720)}"
        aria-label="${Ot(e.video.ariaLabel||e.title)}"
        poster="${Ii(e.video.poster||e.image||"")}"
        src="${Ii(e.video.src)}"></video></div>`:"";this.shell.dataset.project=e.id,this.shell.style.setProperty("--work-accent",e.accentColor||"#4c3fd4"),this.shell.innerHTML=`
      <div class="work-dialog-header">
        <div>
          <p class="section-eyebrow">${Ot(e.subtitle||e.category||"Selected Work")}</p>
          <h1 id="work-dialog-title" tabindex="-1">${Ot(e.title)}</h1>
        </div>
        ${Gc()}
        <form method="dialog">
          <button type="submit" value="close" class="reader-close-btn" autofocus aria-label="${Ot(pt("Close {0} details",e.title))}">
            <i>B</i> <span>${pt("Back")}</span>
          </button>
        </form>
      </div>
      <div class="work-dialog-body">
        ${Lm(e,o,s,i)}
      </div>
    `,this.viewer=Um(this.dialog,this.shell);const r=this.shell.querySelectorAll(".frame,video,.btn-primary");for(const l of r)l.addEventListener("focus",()=>{for(const f of r)f.classList.toggle("picked",f===l)});if(!this.dialog.open){this.dialog.show(),this.dialog.scrollTop=0;const l=this.shell.querySelector(".frame,video,.btn-primary");(l?.matches("video")?this.shell.querySelector("h1"):l)?.focus({preventScroll:!0})}const c=this.shell.querySelector("video");c&&!this.reducedMotion&&(c.muted=!0,c.play().catch(()=>{}))}close(){this.dialog.open&&this.dialog.close()}}const ls=["UUDDLR","LRBABA"],Ra=ls.join(""),Fm={Up:"U",Down:"D",Left:"L",Right:"R",BtnB:"B",BtnA:"A"},Xo=7e3;function km({host:n,control:e,announce:t,audio:i,state:a}){const s=n.querySelector(".reader-surface");let o="",r=0,c=null;function l(){if(o="",!c)return;const{panel:d,game:p,focus:g}=c;c=null,p?.stop(),d.remove(),s.inert=!1,g?.isConnected&&g.focus({preventScroll:!0})}async function f(){const d=document.createElement("section");d.id="star-ferry",d.setAttribute("aria-label",pt("Star Ferry")),d.tabIndex=-1;const p=c={panel:d,focus:document.activeElement};i.play("secret");try{const{startFerry:g}=await rr(async()=>{const{startFerry:S}=await import("./starFerry-Df-odV6l.js");return{startFerry:S}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);if(p!==c)return;s.inert=!0,n.append(d),p.game=g({panel:d,control:e,state:a,audio:i,announce:t}),d.focus({preventScroll:!0})}catch(g){if(p!==c)return;s.inert=!0,d.className="game ferry-error",d.innerHTML=`<p>${pt("Star Ferry couldn’t load.")}</p>
        <div class="commands"><button data-key="BtnA"><i>A</i><span>${pt("Reload page")}</span></button>
        <button data-key="BtnB"><i>B</i><span>${pt("Back")}</span></button></div>`,p.failed=!0;for(const S of d.querySelectorAll("button"))S.onclick=()=>e(S.dataset.key);n.append(d),d.focus({preventScroll:!0}),t(pt("Unable to load Star Ferry. A reloads the page, B returns to the menu.")),console.error(g)}}function u(d,p=!1){if(c)return d==="BtnB"||d==="BtnSelect"?(l(),i.play("return"),t(pt("Back to main menu."))):c.failed&&d==="BtnA"&&!p?location.reload():c.game?.press(d),!0;if(p)return!1;const g=performance.now();for(g-r>Xo&&(o=""),r=g,o+=Fm[d]||"-";!Ra.startsWith(o);)o=o.slice(1);return o===Ra?(o="",f(),!0):o.length>=9?(i.play("hover"),!0):!1}return{press:u,reset:l,get active(){return!!c},get expectsA(){return Ra[o.length]==="A"&&performance.now()-r<=Xo}}}class ci{value=0;velocity=0;snap(e=0){this.value=e,this.velocity=0}step(e,t,i,a){const s=this.value-t,o=this.velocity;if(!s&&!o)return!1;const r=i*a,c=i*Math.sqrt(1-a*a),l=Math.exp(-r*e),f=l*Math.cos(c*e),u=l*Math.sin(c*e)/c,d=s*f+(o+r*s)*u;return this.velocity=o*f-(r*o+i*i*s)*u,Math.abs(d)+Math.abs(this.velocity)/i<1e-4?(this.snap(t),!1):(this.value=t+d,!0)}}class el{spring=new ci;held=new Set;down=!1;hover=!1;minimum=0;constructor(e,t=!1,i=null){this.sound=e,this.edge=i,this.soft=t}press(e){e!=null&&this.held.add(e),this.down&&this.minimum>0&&this.released&&this.lift(),this.released=!1,!this.down&&(this.down=!0,this.minimum=e==null?.075:.048,this.edge?.(!0))}release(e){this.held.delete(e)&&!this.held.size&&(this.released=!0,this.minimum<=0&&this.lift())}lift(){this.down=!1,this.minimum=0,this.edge?.(!1)}get moving(){return!!(this.spring.velocity||this.minimum||this.down&&!this.held.size)}reset(){this.held.clear(),this.minimum=0,this.down=this.released=this.hover=this.contact=!1,this.spring.snap()}step(e,t=!1){const{spring:i,soft:a}=this;this.down&&this.minimum<=0&&!this.held.size&&this.lift();const s=this.down?1:this.hover&&!t?.16:0;return t?i.snap(s):this.down?i.step(e,1,a?78:101,.84):i.step(e,s,a?49:64,a?.78:.6),this.down&&(this.minimum=Math.max(0,this.minimum-e)),i.value>1&&i.snap(1),this.down&&!this.contact&&i.value>=.72?(this.contact=!0,this.sound(!0)):!this.down&&this.contact&&i.value<=.32&&(this.contact=!1,this.sound(!1)),i.value}}function Bm(n,e){const t=n.querySelector(".cap"),i=matchMedia("(prefers-reduced-motion: reduce)"),a=new ci,s=new el(g=>e(g?"key-down":"key-up","switch"));let o=0,r=0,c=0;function l(g){const S=Math.max(.001,Math.min(.05,(g-r)/1e3));r=g;const h=s.step(S,i.matches);i.matches?a.snap():a.step(S,s.down?c:0,53,.53),t.style.setProperty("--press",h.toFixed(4)),t.style.setProperty("--rock",a.value.toFixed(4)),o=s.moving||a.velocity?requestAnimationFrame(l):0}function f(){o||(r=performance.now(),o=requestAnimationFrame(l))}function u(g){g.pointerType!=="mouse"||n.disabled||(s.hover=g.type==="pointerenter",f())}n.addEventListener("pointerenter",u),n.addEventListener("pointerleave",u),n.addEventListener("keydown",g=>{if(!(!["Enter"," "].includes(g.key)||g.altKey||g.ctrlKey||g.metaKey)){if(g.repeat)return g.preventDefault();c=0,s.press(g.code||g.key),f()}});function d(g){s.held.has(g)&&(s.release(g),f())}window.addEventListener("keyup",g=>d(g.code||g.key),!0);function p(){s.reset(),a.snap(),f()}return i.addEventListener("change",p),window.addEventListener("blur",p),{release:d,reset:p,press(g){const S=n.getBoundingClientRect();c=Math.max(-1,Math.min(1,2*(g.clientX-S.left)/S.width-1)),s.press(g.pointerId),f()}}}function zm({select:n,play:e,onExpand:t,preview:i,pressButton:a}){const s=document.createElement("div");s.id="language-rack",s.innerHTML=`
    <button type="button" class="handle" aria-expanded="false" aria-controls="language-tray">
      <b class="cap" aria-hidden="true">
        ${Hc("language")}
        <svg class="engraving" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/>
          <path d="M2 12h20M4 6.4Q12 9 20 6.4M4 17.6Q12 15 20 17.6"/>
        </svg>
        <span translate="no"></span>
      </b>
    </button>
    <div id="language-tray" role="group" translate="no" inert>
      ${Object.entries(mo).map(([T,I])=>`<button type="button" data-locale="${T}" lang="${Ha(T)}">${I}</button>`).join("")}
    </div>`;const o=document.getElementById("stage-canvas");o.after(s);const r=s.querySelector(".handle"),c=s.querySelector("#language-tray"),l=Bm(r,e),f=r.querySelector("span"),u=[...c.children],d=()=>u.find(T=>T.dataset.locale===Tt);let p,g,S,h=!1,m=null;function E(){const T=Va(),I=T===null;if(S!==I&&(R(),S=I,s.classList.toggle("dropdown",S),S&&s.removeAttribute("style")),S)return;const{right:V,size:W,top:L,tray:F}=T;s.style.right=V+"px",s.style.top=L+"px",s.style.setProperty("--dial",W+"px"),s.style.setProperty("--tray",F+"px")}function A(T){f.lang=Ha(T),f.textContent=Vc[T]}function C(){const T=pt("Language")+" · "+mo[Tt];r.title=T,r.setAttribute("aria-label",T),A(Tt),c.setAttribute("aria-label",pt("Language"));for(const I of u)I.setAttribute("aria-pressed",String(I.dataset.locale===Tt))}function N(T){if(T===m)return;m?.classList.remove("under"),m=T,T?.classList.add("under");const I=T?.dataset.locale;A(I||Tt),i(I===Tt?null:I||null),T&&I!==Tt&&e("hover")}function y(){!c.inert||r.disabled||(r.setAttribute("aria-expanded","true"),c.inert=!1,t(!0))}function R(){clearTimeout(g),p&&(l.release(p.id),h=!0),p=null,s.classList.remove("sliding"),!c.inert&&(N(null),r.setAttribute("aria-expanded","false"),c.inert=!0,t(!1))}function M(T,I=!1){T&&n(T.dataset.locale),R(),I?r.focus({preventScroll:!0}):s.contains(document.activeElement)&&document.activeElement.blur()}function w(T,I){const V=u.indexOf(m||d()),W=u[(V+T+u.length)%u.length];N(W),I&&W.focus({preventScroll:!0})}r.onclick=T=>{if(!(h&&T.detail)){if(!c.inert)return R();y(),T.detail||d().focus({preventScroll:!0})}};for(const T of u)T.onclick=I=>{!c.inert&&!(h&&I.detail)&&M(T,!I.detail)},T.onfocus=()=>{!p&&!c.inert&&N(T)};function O(T){const I=c.getBoundingClientRect();if(S){if(c.inert||T.clientX<I.left||T.clientX>=I.right||T.clientY<I.top||T.clientY>=I.bottom)return null;const L=u[1].offsetTop!==u[0].offsetTop;return u.find(F=>{const B=F.getBoundingClientRect();return L?T.clientY<B.bottom+1:T.clientX<B.right+1})||u.at(-1)}if(c.inert||T.clientY<I.top-5||T.clientY>I.bottom+5||T.clientX<I.left||T.clientX>=I.right-4)return null;let V=null,W=1/0;for(const L of u){const F=L.getBoundingClientRect(),B=Math.hypot(T.clientX-F.x-F.width/2,T.clientY-F.y-F.height/2);B<W&&(W=B,V=L)}return V}return s.onpointerdown=T=>{const I=T.target.closest("button");!I||I.disabled||!T.isPrimary||T.button!==0||(h=!1,p={id:T.pointerId,x:T.clientX,y:T.clientY,button:I},I.setPointerCapture(T.pointerId),I!==r?N(I):(l.press(T),c.inert&&(g=setTimeout(()=>{h=!0,y()},260))))},s.onpointermove=T=>{if(!p){!c.inert&&T.pointerType==="mouse"&&N(O(T));return}p.id===T.pointerId&&(!p.moved&&Math.hypot(T.clientX-p.x,T.clientY-p.y)<7||(p.moved=h=!0,clearTimeout(g),(T.clientX<p.x-6||S&&T.clientY>p.y+6)&&(s.classList.add("sliding"),y()),N(O(T))))},s.onpointerup=T=>{if(p?.id!==T.pointerId)return;l.release(T.pointerId),clearTimeout(g);const{moved:I,button:V}=p;if(p=null,!I)return;const W=O(T);if(!W&&V===r&&document.elementFromPoint(T.clientX,T.clientY)?.closest(".handle")===r){s.classList.remove("sliding");return}M(W)},s.onpointercancel=s.onlostpointercapture=T=>{p?.id===T.pointerId&&R()},s.onpointerleave=T=>{!p&&T.pointerType==="mouse"&&N(null)},s.onfocusout=T=>{!p&&!s.contains(T.relatedTarget)&&R()},document.addEventListener("keydown",T=>{if(T.ctrlKey||T.metaKey||T.altKey||T.key==="Tab"||T.defaultPrevented)return;if(c.inert){T.target===r&&["Enter"," "].includes(T.key)&&T.stopPropagation(),S&&T.target===r&&["ArrowDown","ArrowUp"].includes(T.key)&&(T.preventDefault(),T.stopPropagation(),y(),d().focus({preventScroll:!0}));return}const I=T.key.toLowerCase(),V={arrowleft:-1,arrowup:S?-1:-3,l:-1,arrowright:1,arrowdown:S?1:3,r:1};if(T.stopPropagation(),I==="home"||I==="end"){T.preventDefault();const W=I==="home"?u[0]:u.at(-1);N(W),W.focus({preventScroll:!0})}else Object.hasOwn(V,I)?(T.preventDefault(),w(V[I],!0)):["escape","backspace","b","enter"," ","a"].includes(I)&&(T.preventDefault(),T.repeat||M(["escape","backspace","b"].includes(I)?null:m||d(),!0))}),o.addEventListener("click",T=>{if(c.inert||p)return;const I=a(T);!S&&(I==="Up"||I==="Down")?w(I==="Up"?-3:3,!1):["Left","Up","BtnL"].includes(I)?w(-1,!1):["Right","Down","BtnR"].includes(I)?w(1,!1):M(I==="BtnA"||I==="BtnStart"?m||d():null)}),document.addEventListener("pointerdown",T=>{!c.inert&&T.target!==o&&!s.contains(T.target)&&R()},!0),window.addEventListener("blur",R),window.addEventListener("resize",()=>{p&&R(),E()}),E(),C(),{sync:C,get open(){return!c.inert},setBusy(T){T&&(R(),l.reset()),r.disabled=T}}}const jo="sunami.zoomHintSeen",Ki=4e3;function Gm(n){const e=(r,c)=>r+Math.random()*(c-r),t=matchMedia("(prefers-reduced-motion: reduce)").matches,i=["white","bolt","star","robot","bone","claw","paw","race"],a=[{angle:-115,size:.82},{angle:-94,size:1},{angle:-68,size:1.08},{angle:-39,size:.92},{angle:-11,size:1.1}],s=[];a.forEach((r,c)=>{if(t&&c%2)return;let l=c===2?0:e(35,480);for(;l<Ki-540;){const f=l<Ki-880&&Math.random()<.52,u=Math.min(e(490,650)+(f?255:0),Ki-l);if(s.push({i:c,start:l,life:u,taps:f?2:1}),t)break;l+=u+e(145,420)}});const o=new Map;for(const{i:r,start:c,life:l,taps:f}of s.sort((u,d)=>u.start-d.start)){const{angle:u,size:d}=a[r],p=i.filter(E=>!o.has(E)),g=p.length?p:i.filter(E=>o.get(E)<=c),S=g[Math.floor(Math.random()*g.length)];o.set(S,c+l);const h=document.createElement("b");h.className="zoom-hand",h.dataset.spot=r,h.dataset.glove=S;const m=h.style;m.setProperty("--turn",(u+e(-5,5)).toFixed(1)+"deg"),m.setProperty("--size",(d*e(.83,1.1)).toFixed(2)),m.setProperty("--start",Math.round(c)+"ms"),m.setProperty("--life",Math.round(l)+"ms"),m.setProperty("--taps",f),n.append(h)}}function Hm({state:n,settings:e,secret:t},i=!1){let a,s,o,r,c=!1;if(!i)try{c=localStorage.getItem(jo)==="1"}catch{}function l(){if(!(i||c)){c=!0;try{localStorage.setItem(jo,"1")}catch{}}}function f(){clearTimeout(a),r&&document.removeEventListener("visibilitychange",r),r=null,s&&delete s.dataset.zoomHint,o?.remove(),o=s=null}function u(){return!It()&&n.mode==="landing"&&n.whole&&!n.stageFailed&&!e.open&&!t.active&&n.experiments.expA==="framed_zoom"}function d(p,g=0){f(),!(c||!u()||!p)&&(a=setTimeout(()=>{if(!u())return;if(document.hidden){r=()=>d(p,g),document.addEventListener("visibilitychange",r,{once:!0});return}const S=document.querySelector(".menu-page .view-key");!S?.offsetWidth||!S.querySelector("kbd")?.offsetWidth||(l(),s=S,o=document.createElement("b"),o.className=p==="d"?"zoom-fan":"zoom-hand",o.setAttribute("aria-hidden","true"),p==="d"&&Gm(o),s.append(o),s.dataset.zoomHint=p,a=setTimeout(f,Ki))},g))}return{play:d,clear:f,remember:l}}function tl(n,e,t,i){const s=new Float32Array(65),o=new Q,r=new Float32Array(8),c=[e.min.x,e.max.x].flatMap(d=>[e.min.y,e.max.y].map(p=>[d,p]));for(let d=0;d<=64;d++){i(d/64),n.updateMatrix();let p=0,g=0;for(const[S,h]of c){o.set(S,h,0).applyMatrix4(n.matrix).project(t);const m=o.x*t.aspect;p+=(m-r[g])**2+(o.y-r[g+1])**2,r[g++]=m,r[g++]=o.y}d&&(s[d]=s[d-1]+Math.sqrt(p)*.25)}const l=s[64],f=ze(1-l/1.25,.18,.5);function u(d){return d>.5?1-u(1-d):d>=f?(d-f*.5)/(1-f):.5*(d-f/Math.PI*Math.sin(Math.PI*d/f))/(1-f)}return d=>{const p=l*u(d);let g=1;for(;g<64&&s[g]<p;)g++;const S=(p-s[g-1])/Math.max(1e-6,s[g]-s[g-1]);i((g-1+S)/64)}}function qo(n,e){const{shelf:t,camera:i,consoleRig:a}=n,s=t.flyingGroup,o=a.getSlotMount(),{seatedScale:r,seatedOffsetZ:c}=o.userData,l=new Q(0,.155*r,c);a.root.worldToLocal(o.localToWorld(l)),l.multiplyScalar(n._targetConsoleScale).applyEuler(n._targetConsoleRot).add(n._targetConsolePos);const f=o.getWorldScale(new Q).x/a.root.scale.x*n._targetConsoleScale*r,{startPos:u,startRot:d,startScale:p,consolePitchRad:g}=e;return tl(s,t.cardBounds,i,S=>{const h=Math.sin(Math.PI*S);s.position.lerpVectors(u,l,S),s.position.z+=.31*h,s.rotation.set(Te(d.x,g,S),Te(d.y,Math.PI,S),d.z*(1-S)),s.scale.setScalar(Te(p,f,S)),t._clearRail(s,ze((s.position.z-.01)/.2,0,1))})}const Zo={a:{edge:.14,reach:.026,blur:1.02,flare:.55,glass:.62},b:{edge:.27,reach:.061,blur:1.12,flare:1,glass:1},c:{edge:.42,reach:.093,blur:1.28,flare:1.52,glass:1.34}},yn={};function nl(n){Object.hasOwn(Zo,n)||(n="c"),Object.assign(yn,Zo[n]);const e=document.documentElement;e.dataset.fx=n,e.style.setProperty("--glass-weight",yn.glass),e.style.setProperty("--cue-weight",yn.flare)}nl(new URLSearchParams(location.search).get("fx"));function Ko(n,e){if(e===Wc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Wa||e===Dr){let t=n.getIndex();if(t===null){const o=[],r=n.getAttribute("position");if(r!==void 0){for(let c=0;c<r.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,a=[];if(e===Wa)for(let o=1;o<=i;o++)a.push(t.getX(0)),a.push(t.getX(o)),a.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(a.push(t.getX(o)),a.push(t.getX(o+1)),a.push(t.getX(o+2))):(a.push(t.getX(o+2)),a.push(t.getX(o+1)),a.push(t.getX(o)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(a),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Vm(n){const e=new Map,t=new Map,i=n.clone();return il(n,i,function(a,s){e.set(s,a),t.set(a,s)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const s=a,o=e.get(a),r=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=r.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function il(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)il(n.children[i],e.children[i],t)}class cs extends Yc{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qm(t)}),this.register(function(t){return new Zm(t)}),this.register(function(t){return new ag(t)}),this.register(function(t){return new sg(t)}),this.register(function(t){return new og(t)}),this.register(function(t){return new Qm(t)}),this.register(function(t){return new $m(t)}),this.register(function(t){return new Jm(t)}),this.register(function(t){return new eg(t)}),this.register(function(t){return new jm(t)}),this.register(function(t){return new tg(t)}),this.register(function(t){return new Km(t)}),this.register(function(t){return new ig(t)}),this.register(function(t){return new ng(t)}),this.register(function(t){return new Ym(t)}),this.register(function(t){return new Qo(t,Ge.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qo(t,Ge.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new rg(t)})}load(e,t,i,a){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Ri.extractUrlBase(e);o=Ri.resolveURL(l,this.path)}else o=Ri.extractUrlBase(e);this.manager.itemStart(e);const r=function(l){a?a(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Nr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(f){t(f),s.manager.itemEnd(e)},r)}catch(f){r(f)}},i,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,a){let s;const o={},r={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===al){try{o[Ge.KHR_BINARY_GLTF]=new lg(e)}catch(u){a&&a(u);return}s=JSON.parse(o[Ge.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Sg(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const u=this.pluginCallbacks[f](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){const u=s.extensionsUsed[f],d=s.extensionsRequired||[];switch(u){case Ge.KHR_MATERIALS_UNLIT:o[u]=new Xm;break;case Ge.KHR_DRACO_MESH_COMPRESSION:o[u]=new cg(s,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:o[u]=new dg;break;case Ge.KHR_MESH_QUANTIZATION:o[u]=new fg;break;default:d.indexOf(u)>=0&&r[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(r),l.parse(i,a)}parseAsync(e,t){const i=this;return new Promise(function(a,s){i.parse(e,t,a,s)})}}function Wm(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function bt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ym{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let a=t.cache.get(i);if(a)return a;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const f=new Ee(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],cn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ln(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new jc(f),l.distance=u;break;case"spot":l=new Xc(f),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),pn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),a=Promise.resolve(l),t.cache.add(i,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],r=(s.extensions&&s.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(c){return i._getNodeRef(t.cache,r,c)})}}class Xm{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return Zt}extendParams(e,t,i){const a=[];e.color=new Ee(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}s.baseColorTexture!==void 0&&a.push(i.assignTexture(e,"map",s.baseColorTexture,Wt))}return Promise.all(a)}}class jm{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class qm{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return bt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(s,s)}return Promise.all(a)}}class Zm{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){return bt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Km{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return bt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class Qm{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){return bt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],cn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Wt)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class $m{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return bt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class Jm{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){return bt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const s=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(s[0],s[1],s[2],cn),Promise.all(a)}}class eg{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){return bt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class tg{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){return bt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const s=i.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(s[0],s[1],s[2],cn),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Wt)),Promise.all(a)}}class ng{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){return bt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class ig{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return bt(this.parser,e,this.name)!==null?dn:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class ag{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,a=i.textures[e];if(!a.extensions||!a.extensions[this.name])return null;const s=a.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class sg{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],r=a.images[o.source];let c=i.textureLoader;if(r.uri){const l=i.options.manager.getHandler(r.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}}class og{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],r=a.images[o.source];let c=i.textureLoader;if(r.uri){const l=i.options.manager.getHandler(r.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}}class Qo{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(r){const c=a.byteOffset||0,l=a.byteLength||0,f=a.count,u=a.byteStride,d=new Uint8Array(r,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,u,d,a.mode,a.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(f*u);return o.decodeGltfBuffer(new Uint8Array(p),f,u,d,a.mode,a.filter),p})})}else return null}}class rg{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const l of a.primitives)if(l.mode!==en.TRIANGLES&&l.mode!==en.TRIANGLE_STRIP&&l.mode!==en.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=i.extensions[this.name].attributes,r=[],c={};for(const l in o)r.push(this.parser.getDependency("accessor",o[l]).then(f=>(c[l]=f,c[l])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(l=>{const f=l.pop(),u=f.isGroup?f.children:[f],d=l[0].count,p=[];for(const g of u){const S=new Gt,h=new Q,m=new is,E=new Q(1,1,1),A=new qc(g.geometry,g.material,d);for(let C=0;C<d;C++)c.TRANSLATION&&h.fromBufferAttribute(c.TRANSLATION,C),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,C),c.SCALE&&E.fromBufferAttribute(c.SCALE,C),A.setMatrixAt(C,S.compose(h,m,E));for(const C in c)if(C==="_COLOR_0"){const N=c[C];A.instanceColor=new Zc(N.array,N.itemSize,N.normalized)}else C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"&&g.geometry.setAttribute(C,c[C]);Pr.prototype.copy.call(A,g),this.parser.assignFinalMaterial(A),p.push(A)}return f.isGroup?(f.clear(),f.add(...p),f):p[0]}))}}const al="glTF",Ei=12,$o={JSON:1313821514,BIN:5130562};class lg{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ei),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==al)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-Ei,s=new DataView(e,Ei);let o=0;for(;o<a;){const r=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===$o.JSON){const l=new Uint8Array(e,Ei+o,r);this.content=i.decode(l)}else if(c===$o.BIN){const l=Ei+o;this.body=e.slice(l,l+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class cg{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,r={},c={},l={};for(const f in o){const u=qa[f]||f.toLowerCase();r[u]=o[f]}for(const f in e.attributes){const u=qa[f]||f.toLowerCase();if(o[f]!==void 0){const d=i.accessors[e.attributes[f]],p=di[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(u,d){a.decodeDracoFile(f,function(p){for(const g in p.attributes){const S=p.attributes[g],h=c[g];h!==void 0&&(S.normalized=h)}u(p)},r,l,cn,d)})})}}class dg{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class fg{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}}class sl extends dd{constructor(e,t,i,a){super(e,t,i,a)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let o=0;o!==a;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,a){const s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,c=r*2,l=r*3,f=a-t,u=(i-t)/f,d=u*u,p=d*u,g=e*l,S=g-l,h=-2*p+3*d,m=p-d,E=1-h,A=m-d+u;for(let C=0;C!==r;C++){const N=o[S+C+r],y=o[S+C+c]*f,R=o[g+C+r],M=o[g+C]*f;s[C]=E*N+A*y+h*R+m*M}return s}}const ug=new is;class hg extends sl{interpolate_(e,t,i,a){const s=super.interpolate_(e,t,i,a);return ug.fromArray(s).normalize().toArray(s),s}}const en={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},di={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jo={9728:Tn,9729:Ct,9984:fr,9985:Xi,9986:Ai,9987:on},er={33071:Ji,33648:dr,10497:$n},Da={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Dn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pg={CUBICSPLINE:void 0,LINEAR:Ur,STEP:ld},Na={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mg(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:an})),n.DefaultMaterial}function Hn(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function pn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gg(n,e,t){let i=!1,a=!1,s=!1;for(let l=0,f=e.length;l<f;l++){const u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(a=!0),u.COLOR_0!==void 0&&(s=!0),i&&a&&s)break}if(!i&&!a&&!s)return Promise.resolve(n);const o=[],r=[],c=[];for(let l=0,f=e.length;l<f;l++){const u=e[l];if(i){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(d)}if(a){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;r.push(d)}if(s){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(c)]).then(function(l){const f=l[0],u=l[1],d=l[2];return i&&(n.morphAttributes.position=f),a&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function vg(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _g(n){let e;const t=n.extensions&&n.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pa(t.attributes):e=n.indices+":"+Pa(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,a=n.targets.length;i<a;i++)e+=":"+Pa(n.targets[i]);return e}function Pa(n){let e="";const t=Object.keys(n).sort();for(let i=0,a=t.length;i<a;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Za(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Mg(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const xg=new Gt;class Sg{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const r=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(r)===!0;const c=r.match(/Version\/(\d+)/);a=i&&c?parseInt(c[1],10):-1,s=r.indexOf("Firefox")>-1,o=s?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||s&&o<98?this.textureLoader=new as(this.options.manager):this.textureLoader=new Kc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const r={scene:o[0][a.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:a.asset,parser:i,userData:{}};return Hn(s,r,a),pn(r,a),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(r)})).then(function(){for(const c of r.scenes)c.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){const o=t[a].joints;for(let r=0,c=o.length;r<c;r++)e[o[r]].isBone=!0}for(let a=0,s=e.length;a<s;a++){const o=e[a];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const a=i.clone(),s=(o,r)=>{const c=this.associations.get(o);c!=null&&this.associations.set(r,c);for(const[l,f]of o.children.entries())s(f,r.children[l])};return s(i,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=e(t[i]);if(a)return a}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const s=e(t[a]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let a=this.cache.get(i);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(i,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(s,o){i.load(Ri.resolveURL(t.uri,a.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+a)})}loadAccessor(e){const t=this,i=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){const o=Da[a.type],r=di[a.componentType],c=a.normalized===!0,l=new r(a.count*o);return Promise.resolve(new rn(l,o,c))}const s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(o){const r=o[0],c=Da[a.type],l=di[a.componentType],f=l.BYTES_PER_ELEMENT,u=f*c,d=a.byteOffset||0,p=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,g=a.normalized===!0;let S,h;if(p&&p!==u){const m=Math.floor(d/p),E="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+m+":"+a.count;let A=t.cache.get(E);A||(S=new l(r,m*p,a.count*p/f),A=new Qc(S,p/f),t.cache.add(E,A)),h=new cd(A,c,d%p/f,g)}else r===null?S=new l(a.count*c):S=new l(r,d,a.count*c),h=new rn(S,c,g);if(a.sparse!==void 0){const m=Da.SCALAR,E=di[a.sparse.indices.componentType],A=a.sparse.indices.byteOffset||0,C=a.sparse.values.byteOffset||0,N=new E(o[1],A,a.sparse.count*m),y=new l(o[2],C,a.sparse.count*c);r!==null&&(h=new rn(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let R=0,M=N.length;R<M;R++){const w=N[R];if(h.setX(w,y[R*c]),c>=2&&h.setY(w,y[R*c+1]),c>=3&&h.setZ(w,y[R*c+2]),c>=4&&h.setW(w,y[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=g}return h})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s];let r=this.textureLoader;if(o.uri){const c=i.manager.getHandler(o.uri);c!==null&&(r=c)}return this.loadTextureImage(e,s,r)}loadTextureImage(e,t,i){const a=this,s=this.json,o=s.textures[e],r=s.images[t],c=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(f){f.flipY=!1,f.name=o.name||r.name||"",f.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(f.name=r.uri);const d=(s.samplers||{})[o.sampler]||{};return f.magFilter=Jo[d.magFilter]||Ct,f.minFilter=Jo[d.minFilter]||on,f.wrapS=er[d.wrapS]||$n,f.wrapT=er[d.wrapT]||$n,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Tn&&f.minFilter!==Ct,a.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const i=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=a.images[e],r=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=r.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const f=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(S){const h=new Ga(S);h.needsUpdate=!0,d(h)}),t.load(Ri.resolveURL(u,s.path),g,void 0,p)})}).then(function(u){return l===!0&&r.revokeObjectURL(c),pn(u,o),u.userData.mimeType=o.mimeType||Mg(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=f,f}assignTexture(e,t,i,a){const s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[Ge.KHR_TEXTURE_TRANSFORM]){const r=i.extensions!==void 0?i.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(r){const c=s.associations.get(o);o=s.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),s.associations.set(o,c)}}return a!==void 0&&(o.colorSpace=a),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const r="PointsMaterial:"+i.uuid;let c=this.cache.get(r);c||(c=new $c,ba.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(r,c)),i=c}else if(e.isLine){const r="LineBasicMaterial:"+i.uuid;let c=this.cache.get(r);c||(c=new Jc,ba.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(r,c)),i=c}if(a||s||o){let r="ClonedMaterial:"+i.uuid+":";a&&(r+="derivative-tangents:"),s&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let c=this.cache.get(r);c||(c=i.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),a&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(r,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Et}loadMaterial(e){const t=this,i=this.json,a=this.extensions,s=i.materials[e];let o;const r={},c=s.extensions||{},l=[];if(c[Ge.KHR_MATERIALS_UNLIT]){const u=a[Ge.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(r,s,t))}else{const u=s.pbrMetallicRoughness||{};if(r.color=new Ee(1,1,1),r.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;r.color.setRGB(d[0],d[1],d[2],cn),r.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(r,"map",u.baseColorTexture,Wt)),r.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,r.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(r,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(r,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,r)})))}s.doubleSided===!0&&(r.side=tn);const f=s.alphaMode||Na.OPAQUE;if(f===Na.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,f===Na.MASK&&(r.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Zt&&(l.push(t.assignTexture(r,"normalMap",s.normalTexture)),r.normalScale=new Qe(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;r.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Zt&&(l.push(t.assignTexture(r,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Zt){const u=s.emissiveFactor;r.emissive=new Ee().setRGB(u[0],u[1],u[2],cn)}return s.emissiveTexture!==void 0&&o!==Zt&&l.push(t.assignTexture(r,"emissiveMap",s.emissiveTexture,Wt)),Promise.all(l).then(function(){const u=new o(r);return s.name&&(u.name=s.name),pn(u,s),t.associations.set(u,{materials:e}),s.extensions&&Hn(a,u,s),u})}createUniqueName(e){const t=ed.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,a=this.primitiveCache;function s(r){return i[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(c){return tr(c,r,t)})}const o=[];for(let r=0,c=e.length;r<c;r++){const l=e[r],f=_g(l),u=a[f];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=tr(new Mi,l,t),a[f]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,i=this.json,a=this.extensions,s=i.meshes[e],o=s.primitives,r=[];for(let c=0,l=o.length;c<l;c++){const f=o[c].material===void 0?mg(this.cache):this.getDependency("material",o[c].material);r.push(f)}return r.push(t.loadGeometries(o)),Promise.all(r).then(function(c){const l=c.slice(0,c.length-1),f=c[c.length-1],u=[];for(let p=0,g=f.length;p<g;p++){const S=f[p],h=o[p];let m;const E=l[p];if(h.mode===en.TRIANGLES||h.mode===en.TRIANGLE_STRIP||h.mode===en.TRIANGLE_FAN||h.mode===void 0)m=s.isSkinnedMesh===!0?new td(S,E):new Ve(S,E),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),h.mode===en.TRIANGLE_STRIP?m.geometry=Ko(m.geometry,Dr):h.mode===en.TRIANGLE_FAN&&(m.geometry=Ko(m.geometry,Wa));else if(h.mode===en.LINES)m=new nd(S,E);else if(h.mode===en.LINE_STRIP)m=new id(S,E);else if(h.mode===en.LINE_LOOP)m=new ad(S,E);else if(h.mode===en.POINTS)m=new Lr(S,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(m.geometry.morphAttributes).length>0&&vg(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),pn(m,s),h.extensions&&Hn(a,m,h),t.assignFinalMaterial(m),u.push(m)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Hn(a,u[0],s),u[0];const d=new Lt;s.extensions&&Hn(a,d,s),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new qn(Ft.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new oa(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),pn(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let a=0,s=t.joints.length;a<s;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const s=a.pop(),o=a,r=[],c=[];for(let l=0,f=o.length;l<f;l++){const u=o[l];if(u){r.push(u);const d=new Gt;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new sd(r,c)})}loadAnimation(e){const t=this.json,i=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,o=[],r=[],c=[],l=[],f=[];for(let u=0,d=a.channels.length;u<d;u++){const p=a.channels[u],g=a.samplers[p.sampler],S=p.target,h=S.node,m=a.parameters!==void 0?a.parameters[g.input]:g.input,E=a.parameters!==void 0?a.parameters[g.output]:g.output;S.node!==void 0&&(o.push(this.getDependency("node",h)),r.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",E)),l.push(g),f.push(S))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(c),Promise.all(l),Promise.all(f)]).then(function(u){const d=u[0],p=u[1],g=u[2],S=u[3],h=u[4],m=[];for(let A=0,C=d.length;A<C;A++){const N=d[A],y=p[A],R=g[A],M=S[A],w=h[A];if(N===void 0)continue;N.updateMatrix&&N.updateMatrix();const O=i._createAnimationTracks(N,y,R,M,w);if(O)for(let T=0;T<O.length;T++)m.push(O[T])}const E=new od(s,void 0,m);return pn(E,a),E})}createNodeMesh(e){const t=this.json,i=this,a=t.nodes[e];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(s){const o=i._getNodeRef(i.meshCache,a.mesh,s);return a.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let c=0,l=a.weights.length;c<l;c++)r.morphTargetInfluences[c]=a.weights[c]}),o})}loadNode(e){const t=this.json,i=this,a=t.nodes[e],s=i._loadNodeShallow(e),o=[],r=a.children||[];for(let l=0,f=r.length;l<f;l++)o.push(i.getDependency("node",r[l]));const c=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const f=l[0],u=l[1],d=l[2];d!==null&&f.traverse(function(p){p.isSkinnedMesh&&p.bind(d,xg)});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);if(f.userData.pivot!==void 0&&u.length>0){const p=f.userData.pivot,g=u[0];f.pivot=new Q().fromArray(p),f.position.x-=p[0],f.position.y-=p[1],f.position.z-=p[2],g.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?a.createUniqueName(s.name):"",r=[],c=a._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&r.push(c),s.camera!==void 0&&r.push(a.getDependency("camera",s.camera).then(function(l){return a._getNodeRef(a.cameraCache,s.camera,l)})),a._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){r.push(l)}),this.nodeCache[e]=Promise.all(r).then(function(l){let f;if(s.isBone===!0?f=new rd:l.length>1?f=new Lt:l.length===1?f=l[0]:f=new Pr,f!==l[0])for(let u=0,d=l.length;u<d;u++)f.add(l[u]);if(s.name&&(f.userData.name=s.name,f.name=o),pn(f,s),s.extensions&&Hn(i,f,s),s.matrix!==void 0){const u=new Gt;u.fromArray(s.matrix),f.applyMatrix4(u)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!a.associations.has(f))a.associations.set(f,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){const u=a.associations.get(f);a.associations.set(f,{...u})}return a.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],a=this,s=new Lt;i.name&&(s.name=a.createUniqueName(i.name)),pn(s,i),i.extensions&&Hn(t,s,i);const o=i.nodes||[],r=[];for(let c=0,l=o.length;c<l;c++)r.push(a.getDependency("node",o[c]));return Promise.all(r).then(function(c){for(let f=0,u=c.length;f<u;f++){const d=c[f];d.parent!==null?s.add(Vm(d)):s.add(d)}const l=f=>{const u=new Map;for(const[d,p]of a.associations)(d instanceof ba||d instanceof Ga)&&u.set(d,p);return f.traverse(d=>{const p=a.associations.get(d);p!=null&&u.set(d,p)}),u};return a.associations=l(s),s})}_createAnimationTracks(e,t,i,a,s){const o=[],r=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Dn[s.path]===Dn.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(r);let f;switch(Dn[s.path]){case Dn.weights:f=vo;break;case Dn.rotation:f=_o;break;case Dn.translation:case Dn.scale:f=go;break;default:switch(i.itemSize){case 1:f=vo;break;case 2:case 3:default:f=go;break}break}const u=a.interpolation!==void 0?pg[a.interpolation]:Ur,d=this._getArrayFromAccessor(i);for(let p=0,g=c.length;p<g;p++){const S=new f(c[p]+"."+Dn[s.path],t.array,d,u);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),o.push(S)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Za(t.constructor),a=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)a[s]=t[s]*i;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const a=this instanceof _o?hg:sl;return new a(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Tg(n,e,t){const i=e.attributes,a=new nn;if(i.POSITION!==void 0){const r=t.json.accessors[i.POSITION],c=r.min,l=r.max;if(c!==void 0&&l!==void 0){if(a.set(new Q(c[0],c[1],c[2]),new Q(l[0],l[1],l[2])),r.normalized){const f=Za(di[r.componentType]);a.min.multiplyScalar(f),a.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const r=new Q,c=new Q;for(let l=0,f=s.length;l<f;l++){const u=s[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){const S=Za(di[d.componentType]);c.multiplyScalar(S)}r.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(r)}n.boundingBox=a;const o=new fd;a.getCenter(o.center),o.radius=a.min.distanceTo(a.max)/2,n.boundingSphere=o}function tr(n,e,t){const i=e.attributes,a=[];function s(o,r){return t.getDependency("accessor",o).then(function(c){n.setAttribute(r,c)})}for(const o in i){const r=qa[o]||o.toLowerCase();r in n.attributes||a.push(s(i[o],r))}if(e.indices!==void 0&&!n.index){const o=t.getDependency("accessor",e.indices).then(function(r){n.setIndex(r)});a.push(o)}return dt.workingColorSpace!==cn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),pn(n,e),Tg(n,e,t),Promise.all(a).then(function(){return e.targets!==void 0?gg(n,e.targets,t):n})}class bg{constructor(e){this.onLoad=e,this.cache=new Map,this.width=512,this.height=256}getTexture(e,t){const i=this._makeKey(e),a=this.cache.get(i);if(a)return a;const s=document.createElement("canvas");s.width=this.width,s.height=this.height;const o=s.getContext("2d",{alpha:!1});t&&e.sticker?o.drawImage(t.image,0,0):this._drawLabel(o,e);const r=new zn(s);if(r.flipY=!1,r.colorSpace=Wt,r.anisotropy=4,r.magFilter=Ct,r.minFilter=on,r.needsUpdate=!0,e.sticker||e.image){const c=new Image;c.onload=()=>{this.cache.get(i)===r&&(this._drawLabel(o,e,c),r.needsUpdate=!0,this.onLoad?.())},c.src=e.sticker?Oi(e.sticker):e.image}return this.cache.set(i,r),r}retainOnly(e){const t=new Set(e.map(i=>this._makeKey(i)));for(const[i,a]of this.cache.entries())t.has(i)||(a.dispose(),this.cache.delete(i))}_makeKey(e){return e.sticker?[e.id,e.sticker,e.code,e.preprinted].join("|"):[e.id||"",e.image||"",e.sticker||"",e.code||"",e.title||"",e.subtitle||"",e.category||"",e.year||"",e.accentColor||"",e.doiDisplay||"",e.badge||""].join("|")}_drawLabel(e,t,i){if(t.sticker&&i){if(e.drawImage(i,0,0,512,256),t.preprinted)return;e.save();const u=t.id==="contact"||t.id==="cv";e.fillStyle=u?"#071739":"#fff5d6",e.shadowColor=u?"#fffff0":"#171125",e.shadowBlur=2,e.font="italic 900 16px Arial Black, sans-serif",e.fillText("SUNAMI",13,19),e.textAlign="right",e.font="bold 16px Consolas, monospace",e.fillText(t.code,499,19),e.font="bold 13px Arial, sans-serif",e.fillText("© Z. SUN",499,247),e.restore();return}const a={about:["#ffb5bc","#a23f76"],research:["#9be4ff","#1553c8"],cv:["#abffbd","#068577"],works:["#ffd36d","#e44920"]},[s,o]=a[t.id]||["#ffeab0",t.accentColor],r="#16142b";if(e.save(),e.fillStyle=o,e.fillRect(0,0,512,256),i){const u=Math.max(512/i.width,256/i.height);e.drawImage(i,(512-i.width*u)/2,(256-i.height*u)/2,i.width*u,i.height*u)}else if(t.id==="about")e.save(),e.scale(1.72,1.45),Nd(e.canvas),e.restore();else{e.strokeStyle=s,e.lineWidth=9,e.save(),e.translate(380,120),e.rotate(-.32);for(let u=0;u<10;u++)e.beginPath(),t.id==="research"?e.ellipse(0,0,58,164,u*.32,0,Math.PI*2):t.id==="cv"?e.rect(-110+u*13,-146+u*11,166,207):e.rect(-102,-102,204,204),e.stroke(),t.id!=="research"&&t.id!=="cv"&&(e.scale(.87,.87),e.rotate(.21));e.restore()}const c=e.createLinearGradient(0,0,0,256);c.addColorStop(0,"#09081811"),c.addColorStop(1,"#090818cc"),e.fillStyle=c,e.fillRect(0,0,512,256),e.fillStyle=s,e.fillRect(0,0,152,41),e.font="900 29px Consolas",e.fillStyle=r,e.fillText(t.code,14,30),e.transform(1,0,-.12,1,22,0);const l=t.title.replace(": "," ").split(" "),f=t.title.length>10&&l.length>1?[l.shift(),l.join(" ")]:[t.title];e.font="1000 "+(f.length===2?75:110)+"px Arial Black, sans-serif",e.lineWidth=13,e.lineJoin="round",f.forEach((u,d)=>{const p=209-73*(f.length-d-1);e.strokeStyle=r,e.strokeText(u,28,p,455),e.fillStyle="#fff6df",e.fillText(u,28,p,455)}),e.fillStyle=s,e.fillRect(30,228,454,9),e.restore()}dispose(){this.retainOnly([])}}const St=Object.freeze({id:"menu",title:"SUNAMI.TOP",code:"SUN-00",sticker:"textures/labels/menu-top.svg",prismatic:!0,shellTint:"#407d96",translucency:.95,accentColor:"#ffd879"});class Eg{constructor(e,t,i){this.finish=t,this.spec=e,this.inactiveDim=e.zzzArchiveFilter?.unselectedDimRatio??.42,this.root=new Lt,this.root.name="CartridgeShelfRoot",this.rowGroup=new Lt,this.rowGroup.name="ShelfRowGroup",this.root.add(this.rowGroup),this.loader=new cs,this.labelCache=new bg(i),this.sharedShellGeo=null,this.sharedShellAoMap=null,this.sharedLettering=null,this.sharedExtraParts=[],this.sharedLabelGeo=null,this.goldPinsMat=new Et({color:"#dfbc74",metalness:.76,roughness:.32}),this.railMat=new Et({color:"#191E2A",roughness:.45,metalness:.55}),this.railAccentMat=new Zt({color:"#e9bf83"}),this.isFallback=!1,this.loaded=!1,this.modelFile="cartridge.glb",this.shelfY=1.15,this.railY=.965,this.spacingX=.51,this.span=4.36,this.baseScale=1,this.scrollX=0,this.targetScrollX=0,this.maxScrollX=0,this.slots=[],this.hitTargets=[],this.hoveredId=null,this.focusedId=null,this.insertedId=null,this.browseActive=!1,this.titlePreview=!1,this.railsGroup=new Lt,this.root.add(this.railsGroup),this._buildStaticRail(),this._buildShelfBackdropStrip(),this.flyingGroup=new Lt,this.flyingGroup.visible=!1,this.flyingShellMesh=null,this.flyingGoldMesh=null,this.flyingLabelMesh=null,this.flyingShellMat=new Et({color:"#333",roughness:.36,metalness:.14}),this.flyingLabelMat=t.label(),this.seatedGroup=new Lt,this.seatedGroup.visible=!1,this.seatedShellMesh=null,this.seatedGoldMesh=null,this.seatedLabelMesh=null,this.seatedShellMat=new Et({color:"#333",roughness:.36,metalness:.14}),this.seatedLabelMat=t.label(),this.seatedParent=null,t.install(this.flyingShellMat,"cart"),t.install(this.seatedShellMat,"cart"),this.insertAnim=null,this._tmpVec=new Q,this._tmpColor=new Ee,this._whiteColor=new Ee("#ffffff"),this._dimColor=new Ee("#6a7080")}_buildStaticRail(){const e=new bn(14,.052,.24),t=new Ve(e,this.railMat);t.position.set(0,this.railY,-.02),this.railsGroup.add(t);const i=new bn(14,.008,.02),a=new Ve(i,this.railAccentMat);a.position.set(0,this.railY+.014,.105),this.railsGroup.add(a),this.railBounds=new nn().setFromObject(this.railsGroup),this.movingBounds=new nn}_buildShelfBackdropStrip(){const e=new Vt(14,.85),t=new vt({uniforms:{uTop:{value:new Ee("#090C12")},uBot:{value:new Ee("#040508")}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uBot;
        varying vec2 vUv;
        void main() {
          vec3 col = mix(uBot, uTop, vUv.y);
          float x=fract(vUv.x*95.);
          float bevel=1.-smoothstep(.0,.23,abs(x-.49));
          float slot=smoothstep(.11,.6,vUv.y);
          col+=vec3(.022,.020,.019)*(.55+.6*bevel)*slot;
          col+=vec3(.062,.037,.017)*exp(-vUv.y*14.);
          col+=vec3(.012,.014,.014)*exp(-abs(vUv.x-.5)*9.);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),i=new Ve(e,t);i.position.set(0,this.railY+.425,-.22),i.visible=!0,this.root.add(i),this.backdropStrip=i}setMotionSpec(e){this.spec=e,this.railAccentMat.color.set("#e9bf83")}attachFlyingTo(e,t){this.bodyScene=t,this.topScene=e,e.add(this.flyingGroup)}async init(){if(this.loaded)return;const e=Oi(ud);try{const t=await new Promise((i,a)=>{this.loader.load(e,i,void 0,a)});this._extractSharedGeometries(t.scene),this.isFallback=!1}catch{this._buildFallbackGeometries(),this.isFallback=!0}this.cardBounds=new nn;for(const t of[this.sharedShellGeo,this.sharedLabelGeo,...this.sharedExtraParts.map(i=>i.geo)])t&&(t.boundingBox||t.computeBoundingBox(),this.cardBounds.union(t.boundingBox));this._buildProxyMeshes(),this.loaded=!0}_extractSharedGeometries(e){e.updateMatrixWorld(!0);let t=null,i=null;const a=[];e.traverse(u=>{if(!u.isMesh)return;const d=String(u.material?.name||""),p=String(u.parent?.name||"");u.name==="CartLabel"||p==="CartLabel"||d.includes("Label")?i=u:d==="Mat_CartShell"||u.name==="CartShell"&&!t?t=u:a.push(u)});const s=new nn().setFromObject(e),o=s.getSize(new Q),r=s.getCenter(new Q),l=.475/Math.max(o.x,.01);this.finish.cardSpace.value.set(r.x,r.y,r.z,l);const f=u=>{const d=u.geometry.clone();return d.applyMatrix4(u.matrixWorld),d.translate(-r.x,-r.y,-r.z),d.scale(l,l,l),d.computeBoundingBox(),d};if(t&&(this.sharedShellGeo=f(t),this.sharedLettering=t.material.normalMap,this.sharedLettering&&(this.sharedLettering.channel=1,this.sharedLettering.anisotropy=4),t.material?.aoMap&&(this.sharedShellAoMap=t.material.aoMap,this.sharedShellAoMap.channel=0,this.sharedShellAoMap.flipY=!1,this.sharedShellAoMap.needsUpdate=!0)),this.sharedExtraParts=a.map(u=>{const d=String(u.material?.name||"");let p;d.includes("Gold")?p=this.goldPinsMat:(p=u.material.clone(),d==="Mat_CartCircuit"?(this.finish.circuit.value=p.map,p.map.anisotropy=4):d==="Mat_CartScrew"&&(p.envMapIntensity=1.65));const g=d==="Mat_CartCircuit"||d==="Mat_CartScrew"||d.includes("SlotCavity")||d.includes("Gold");return{geo:f(u),mat:p,ownedMat:p!==this.goldPinsMat,hiddenAtRest:g}}),i)this.sharedLabelGeo=f(i);else{const u=new Vt(.35,.175);u.translate(0,-.01,.02),this.sharedLabelGeo=u}this.sharedShellGeo||(this._buildFallbackGeometries(),this.isFallback=!0)}_buildFallbackGeometries(){this.sharedShellGeo=new bn(.54,.32,.085);const e=new Vt(.4,.19);e.translate(0,.01,.044),this.sharedLabelGeo=e}_buildProxyMeshes(){for(const e of[this.flyingShellMat,this.seatedShellMat])e.normalMap=this.sharedLettering,e.normalScale.setScalar(.96);this.sharedShellAoMap&&(this.flyingShellMat.aoMap=this.sharedShellAoMap,this.flyingShellMat.aoMapIntensity=.72,this.flyingShellMat.needsUpdate=!0,this.seatedShellMat.aoMap=this.sharedShellAoMap,this.seatedShellMat.aoMapIntensity=.72,this.seatedShellMat.needsUpdate=!0),this.flyingShellMesh=new Ve(this.sharedShellGeo,this.flyingShellMat),this.flyingLabelMesh=new Ve(this.sharedLabelGeo,this.flyingLabelMat),this.flyingGroup.add(this.flyingShellMesh,this.flyingLabelMesh);for(const e of this.sharedExtraParts)this.flyingGroup.add(new Ve(e.geo,e.mat));this.seatedShellMesh=new Ve(this.sharedShellGeo,this.seatedShellMat),this.seatedLabelMesh=new Ve(this.sharedLabelGeo,this.seatedLabelMat),this.seatedGroup.add(this.seatedShellMesh,this.seatedLabelMesh);for(const e of this.sharedExtraParts)this.seatedGroup.add(new Ve(e.geo,e.mat))}resize(e){this.span=2.729*e;const t=ta();this.rackFraction=t/innerHeight;const i=(a,s)=>2.729*(.5-a/innerHeight)*(1-s/4.2);this.phoneRow=t?i((t-9)/2,0):null,this.railsGroup.scale.set(1,t?.48:1,t?.25:1),this.railsGroup.position.y=t?i(t-5,.105*.25)-.48*(this.railY+.014):0,this.backdropStrip.position.y=.425+(t?i(t-3,-.22):this.railY),this.railBounds.setFromObject(this.railsGroup),this.slots.length&&this._layout(!0)}setCartridges(e){const t=[St,...e.filter(i=>i.id!==St.id)];if(t.length===this.slots.length&&t.every((i,a)=>i.id===this.slots[a].id)&&t.some((i,a)=>i.sticker!==this.slots[a].cartridge.sticker)){this.slots.forEach((i,a)=>{i.cartridge=t[a],i.labelMat.map=this.labelCache.getTexture(t[a],i.labelMat.map),i.id===this.insertedId&&this._copyLabel(this.seatedLabelMat,i.labelMat)}),this.labelCache.retainOnly(t),this.labelSweep=this.reducedMotion?null:performance.now();return}for(const i of this.slots)this.rowGroup.remove(i.pivot),i.shellMat.dispose(),i.labelMat.dispose();this.slots=[],this.hitTargets=[],this.labelCache.retainOnly(t);for(const[i,a]of t.entries()){const s=new Lt;s.name=`CartPivot_${a.id}`,s.visible=a.id!==this.insertedId;const o=new Ee(a.shellTint||"#50525a"),r=new Et({color:o.clone(),normalMap:this.sharedLettering,normalScale:new Qe(.96,.96),aoMap:this.sharedShellAoMap,aoMapIntensity:this.sharedShellAoMap?.72:0,roughness:.36,metalness:.12,emissive:new Ee(a.accentColor||"#E8F700"),emissiveIntensity:0});this.finish.install(r,"cart"),r.userData.resin.value=this.finish.circuit.value?a.translucency??0:0,r.userData.glitter.value=a.id===St.id?1:0;const c=this.labelCache.getTexture(a),l=this.finish.label(a.prismatic);l.map=c;let f=1;for(const g of a.id)f=Math.imul(16777619,f^g.charCodeAt(0));r.userData.offset.value=l.userData.offset.value=a.id===St.id?.798:(f>>>0)/2147483648-1;const u=new Ve(this.sharedShellGeo,r);u.userData.cartId=a.id,u.renderOrder=6,s.add(u);const d=[];for(const g of this.sharedExtraParts){const S=new Ve(g.geo,g.mat);S.userData.cartId=a.id,S.renderOrder=6,g.hiddenAtRest&&(S.visible=!1,d.push(S)),s.add(S)}const p=new Ve(this.sharedLabelGeo,l);p.userData.cartId=a.id,p.renderOrder=6,s.add(p),this.rowGroup.add(s),this.hitTargets.push(u,p),this.slots.push({id:a.id,cartridge:a,colIndex:i,pivot:s,shellMat:r,labelMat:l,hiddenDetailMeshes:d,baseShellColor:o,baseX:0,goalX:0,posX:0,velX:0,posY:0,velY:0,posZ:0,velZ:0,scl:1,velScl:0,rotX:0,velRotX:0,rotY:0,velRotY:0,rotZ:0,velRotZ:0,targetPosX:0,targetPosY:0,targetPosZ:0,targetScl:1,targetRotX:0,targetRotY:0,targetRotZ:0,delayRemainingMs:0,pendingTargets:null,dimFactor:1})}this._layout(!0)}get rackCards(){return this.slots.filter(e=>e.pivot.visible).map(e=>e.cartridge)}reserveReturn(){this.reserved=!0,this._layout()}setLanguageTray(e){this.languageOpen=e,e||this.labelCache.retainOnly(this.slots.map(t=>t.cartridge)),It()&&this._layout()}previewLanguage(e){const t=e&&this.languageOpen&&Va()?.cover;for(const i of this.slots){if(i.id===St.id||!i.pivot.visible||t&&i.id!==(this.hoveredId||this.focusedId))continue;const a=e?{...i.cartridge,...Jr(i.id,e)}:i.cartridge;i.labelMat.map=this.labelCache.getTexture(a,i.labelMat.map)}}_layout(e=!1){const t=this.slots.length-(this.insertedId&&!this.reserved?1:0),i=Va(),a=i&&!i.cover&&this.languageOpen?i.tray+5:0,s=i?.5-(i.size+i.right+3+a)/innerWidth:.5,o=Math.min(.91,s+.49);this.spacingX=Math.min(.71,this.span*o/Math.max(1,t));const r=Math.min(0,this.span*s-t*this.spacingX/2);this.scaleGoal=Math.min(1.21,this.spacingX/.505),this.fanTravel=Math.max(this.spacingX*.13,this.span*s-r-(t-1)*this.spacingX/2-this.scaleGoal*.24),(e||this.reducedMotion)&&(this.baseScale=this.scaleGoal),this.shelfY=this.phoneRow??1.15-(1-this.baseScale)*.118;let c=0;for(const l of this.slots)l.pivot.visible=l.id!==this.insertedId,!(!this.reserved&&!l.pivot.visible)&&(l.colIndex=c++,l.goalX=r+(l.colIndex-(t-1)/2)*this.spacingX,(e||this.reducedMotion)&&(l.baseX=l.goalX,l.pivot.position.set(l.baseX,this.shelfY,0),l.pivot.scale.setScalar(this.baseScale),this._clearRail(l.pivot)));this.visibleHits=this.hitTargets.filter(l=>l.parent.visible),this._recomputeTargets()}getHitTargets(){return this.visibleHits}getCartridgeCount(){return this.rackCards.length}findById(e){return this.slots.find(t=>t.id===e)||null}getCanScroll(){return this.maxScrollX>.05}scrollShelf(e=1){if(this.maxScrollX<=.01)return;const t=this.spacingX;this.targetScrollX=ze(this.targetScrollX-e*t,-this.maxScrollX,this.maxScrollX)}scrollToEnsureVisible(e){const t=this.findById(e);if(!t||this.maxScrollX<=.01)return;const i=t.baseX+this.targetScrollX,a=this.span*.455-this.spacingX/2;i>a?this.targetScrollX=ze(this.targetScrollX-(i-a),-this.maxScrollX,this.maxScrollX):i<-a&&(this.targetScrollX=ze(this.targetScrollX+(-a-i),-this.maxScrollX,this.maxScrollX))}setBrowseActive(e,{onTitle:t=!1}={}){const i=e&&t;this.browseActive===e&&this.titlePreview===i||(this.browseActive=!!e,this.titlePreview=i,e||(this.focusedId=null),this._recomputeTargets())}setHoveredId(e){const t=e||null;return this.hoveredId===t?!1:(this.hoveredId=t,this._recomputeTargets(),!0)}setFocusedId(e){const t=e||null;return this.focusedId===t?!1:(this.focusedId=t,t&&this.scrollToEnsureVisible(t),this._recomputeTargets(),!0)}getWorldCenterOf(e,t){const i=this.findById(e);return i?(i.pivot.getWorldPosition(t),t):t.set(0,this.shelfY,0)}_clearRail(e,t=0){e.updateMatrix();const i=this.movingBounds.copy(this.cardBounds).applyMatrix4(e.matrix),a=this.railBounds.max,s=a.y+.003-i.min.y,o=t*Math.max(0,a.z+.09-i.min.z);if(e.position.z+=o,s<=0||i.max.y<this.railBounds.min.y-.003)return;const r=Ft.smoothstep(i.min.z+o,a.z+.004,a.z+.082);e.position.y+=s*(1-r)}_recomputeTargets(){const e=this.hoveredId||this.focusedId,t=e&&e!==this.insertedId?this.findById(e):null,i=this.spec.shelfHover||{},a=this.spec.stagger||{};for(const s of this.slots){let o=0,r=0,c=0,l=1,f=0,u=0,d=0,p=0,g=1;if(t&&this.browseActive)if(s.id===t.id){const S=s.baseX+this.targetScrollX,h=Math.max(0,this.span*.42-.47);if(o=ze(S*.84,-h,h)-S,r=(this.titlePreview?-.3:-.425)-Math.max(0,this.baseScale-1)*.43,c=.45,l=Math.min(this.titlePreview?1.74:2.02,this.span*1.22),this.phoneRow!=null||It()&&!this.titlePreview){const E=this.phoneRow==null,A=E?.29:this.titlePreview?.225:.258;o=-S,r=2.729*(.5-A)*(1-c/4.2)-this.shelfY,l=Math.min(l,E?2.37-this.baseScale:1.9)}f=-.18,u=-.28,d=.155,p=0,g=1.1}else{const S=s.colIndex-t.colIndex,h=Math.abs(S);if(g=this.inactiveDim,l=1-.085*this.baseScale,r=-.019,u=.365*Math.sign(S),h<=(i.maxAffectedNeighbors||a.maxAffectedNeighbors||4)){const m=Math.pow(i.pushFalloff||a.pushFalloff||.58,h-1),E=(i.pushDistanceX||.16)*m;o=Math.sign(S)*Math.min(E,this.fanTravel),d=-Math.sign(S)*(i.neighborTiltZ||.05)*m,p=(i.neighborDelayMs||a.neighborDelayMs||33)*h}}else t?s.id===t.id?(r=-.06,c=.25,l=1.28,g=1.08):g=.72:this.browseActive&&(g=.88);s.targetDim=g,p>0?(s.delayRemainingMs=p,s.pendingTargets={tx:o,ty:r,tz:c,ts:l,trx:f,try_:u,trz:d}):(s.delayRemainingMs=0,s.pendingTargets=null,s.targetPosX=o,s.targetPosY=r,s.targetPosZ=c,s.targetScl=l,s.targetRotX=f,s.targetRotY=u,s.targetRotZ=d)}}startInsertRitual(e,t,i,a,s={}){const o=this.findById(e);if(!o)return null;this.releaseInsertedCartridge();const r=new Q;o.pivot.getWorldPosition(r);const c=o.pivot.rotation.clone();let l=o.pivot.scale.x;return s.from&&(r.copy(s.from.pos),c.copy(s.from.rot),l=s.from.scale),this.flyingShellMat.userData.glitter.value=o.shellMat.userData.glitter.value,this.flyingShellMat.color.copy(o.baseShellColor),this.flyingShellMat.userData.resin.value=o.shellMat.userData.resin.value,this.flyingShellMat.emissive.set(o.cartridge.accentColor||"#E8F700"),this.flyingShellMat.emissiveIntensity=.01*this.flyingShellMat.userData.resin.value,this.flyingShellMat.userData.offset.value=o.shellMat.userData.offset.value,this._copyLabel(this.flyingLabelMat,o.labelMat),this.flyingGroup.position.copy(r),this.flyingGroup.rotation.copy(c),this.flyingGroup.scale.setScalar(l),this.topScene.add(this.flyingGroup),this.flyingGroup.visible=!0,this._selectPhysical(o,t),this.insertAnim={cartId:o.id,cart:o.cartridge,startPos:r,startRot:c,startScale:l,endPos:i.clone(),consolePitchRad:a,timeline:s.timeline,seatDone:!1,dropCueFired:!1},o.cartridge}_copyLabel(e,t){e.userData.offset.value=t.userData.offset.value,e.userData.prism.value=t.userData.prism.value,e.map=t.map,e.needsUpdate=!0}_selectPhysical(e,t,i=!1){this.insertedId=e.id,this.seatedParent=t,this.reserved=!1,this.seatedShellMat.color.copy(e.baseShellColor);for(const a of["resin","glitter","offset"])this.seatedShellMat.userData[a].value=e.shellMat.userData[a].value;this._copyLabel(this.seatedLabelMat,e.labelMat),this._layout(i)}seatImmediate(e,t,i=!0){const a=this.findById(e);a&&(this.releaseInsertedCartridge(),this._selectPhysical(a,t,i),t&&this._mountSeated(t))}releaseInsertedCartridge(){this.flyingGroup.visible=!1,this.seatedGroup.visible=!1,this.seatedGroup.removeFromParent(),this.insertAnim=null,this.insertedId=null}_mountSeated(e,t=null){if(!e)return;this.seatedGroup.parent!==e&&e.add(this.seatedGroup);const i=typeof e.userData?.seatedOffsetY=="number"?e.userData.seatedOffsetY:-.022,a=typeof e.userData?.seatedOffsetZ=="number"?e.userData.seatedOffsetZ:-.01,s=t??e.userData?.seatedScale??1.23;this.seatedGroup.position.set(0,i,a),this.seatedGroup.rotation.set(0,Math.PI,0),this.seatedGroup.scale.setScalar(s),this.seatedGroup.visible=!0}setShelfRenderOrder(e){for(const t of this.slots)t.pivot.traverse(i=>{i.isMesh&&(i.renderOrder=e)})}update(e,t,i,a=!1){this.finish.glintTime.value=this.reducedMotion?0:t;const s=this.reducedMotion?1:1-Math.exp(-10*e);this.scrollX=Te(this.scrollX,this.targetScrollX,s),this.rowGroup.position.x=this.scrollX;const o=this.spec.shelfHover||{},r=o.stiffness||290,c=o.damping||22,l=o.mass||1,f=Math.min(e,.033),u=this.reducedMotion?1:1-Math.exp(-e*15),d=this.labelSweep==null?1/0:performance.now()-this.labelSweep,p=this.slots.length-2;(this.reducedMotion||a||d>300+p*48)&&(this.labelSweep=null);const g=(h,m)=>Math.abs(h-m)<1e-4?m:Te(h,m,u);this.baseScale=g(this.baseScale,this.scaleGoal),this.shelfY=this.phoneRow??1.15-(1-this.baseScale)*.118;const S=this.hoveredId||this.focusedId;for(const h of this.slots){h.baseX=g(h.baseX,h.goalX),h.pendingTargets&&(h.delayRemainingMs-=this.reducedMotion?1/0:e*1e3,h.delayRemainingMs<=0&&(h.targetPosX=h.pendingTargets.tx,h.targetPosY=h.pendingTargets.ty,h.targetPosZ=h.pendingTargets.tz,h.targetScl=h.pendingTargets.ts,h.targetRotX=h.pendingTargets.trx,h.targetRotY=h.pendingTargets.try_,h.targetRotZ=h.pendingTargets.trz,h.pendingTargets=null)),h.velX+=((h.targetPosX-h.posX)*r-h.velX*c)/l*f,h.posX+=h.velX*f,h.velY+=((h.targetPosY-h.posY)*r-h.velY*c)/l*f,h.posY+=h.velY*f,h.velZ+=((h.targetPosZ-h.posZ)*r-h.velZ*c)/l*f,h.posZ+=h.velZ*f,h.velScl+=((h.targetScl-h.scl)*r-h.velScl*c)/l*f,h.scl+=h.velScl*f,h.velRotX+=((h.targetRotX-h.rotX)*r-h.velRotX*c)/l*f,h.rotX+=h.velRotX*f,h.velRotY+=((h.targetRotY-h.rotY)*r-h.velRotY*c)/l*f,h.rotY+=h.velRotY*f,h.velRotZ+=((h.targetRotZ-h.rotZ)*r-h.velRotZ*c)/l*f,h.rotZ+=h.velRotZ*f,this.reducedMotion&&(h.posX=h.targetPosX,h.posY=h.targetPosY,h.posZ=h.targetPosZ,h.rotX=h.targetRotX,h.rotY=h.targetRotY,h.rotZ=h.targetRotZ,h.scl=h.targetScl,h.velX=h.velY=h.velZ=h.velRotX=h.velRotY=h.velRotZ=h.velScl=0);const m=Ft.smoothstep(h.posZ,0,.145),E=Ft.smoothstep(h.posZ,.085,.31);h.pivot.position.set(h.baseX+h.posX,this.shelfY+Math.max(-.019,h.posY)+Math.min(0,h.posY+.019)*E,Math.max(-.03,h.posZ));const A=this.labelSweep==null||this.browseActive&&h.id===S?0:Math.sin(Math.PI*ze((d-(p-h.colIndex)*48)/300,0,1));h.pivot.rotation.set(h.rotX-.14*A,h.rotY+.16*A,h.rotZ);const C=(h.scl-1)*(h.scl>1?E:1);h.pivot.scale.setScalar(Math.max(.2,this.baseScale+C)),this._clearRail(h.pivot,m);const N=a?this.inactiveDim:h.targetDim??1;h.dimFactor=Te(h.dimFactor,N,this.reducedMotion?1:1-Math.exp(-e*12));const y=h.dimFactor+.19*A;this._tmpColor.copy(h.baseShellColor).multiplyScalar(Math.min(1.15,y)),h.shellMat.color.copy(this._tmpColor),h.labelMat.color.copy(this._whiteColor).multiplyScalar(y*y);const R=h.id===S&&this.browseActive;R&&!h.catching&&(h.catchAt=t),h.catching=R;const M=R&&!this.reducedMotion?(t-h.catchAt)/.56:1;if(h.labelMat.userData.catchLight.value.set(1.35*M-.68,M<1?yn.flare:0),h.shellMat.emissiveIntensity=Te(h.shellMat.emissiveIntensity,R?.01*h.shellMat.userData.resin.value:0,ze(e*12,0,1)),h.hiddenDetailMeshes&&h.hiddenDetailMeshes.length){const w=R;for(let O=0;O<h.hiddenDetailMeshes.length;O++)h.hiddenDetailMeshes[O].visible=w}}if(this.insertAnim){const h=this.insertAnim,{elapsedMs:m=0,flipMs:E,dropMs:A,snapMs:C}=h.timeline;this.flyingLabelMat.userData.catchLight.value.set(.68-2.5*m/E,this.reducedMotion||m>E*.58?0:yn.flare);const N=E,y=N+A,R=y+C;this.seatedParent&&this.seatedParent.getWorldPosition(h.endPos);let M=1.23,w=-.022,O=-.01;this.seatedParent&&(this.seatedParent.getWorldScale(this._tmpVec),M=this._tmpVec.x*(this.seatedParent.userData?.seatedScale??1.23),w=(this.seatedParent.userData?.seatedOffsetY??-.022)*this._tmpVec.y,O=(this.seatedParent.userData?.seatedOffsetZ??-.01)*this._tmpVec.z);const T=Math.cos(h.consolePitchRad),I=Math.sin(h.consolePitchRad),V=-Math.sin(h.consolePitchRad),W=Math.cos(h.consolePitchRad),L=h.endPos.x,F=h.endPos.y+T*w+V*O,B=h.endPos.z+I*w+W*O,$=L,te=.155*M-w,xe=F+T*te,Ce=B+I*te;if(m<N){const Se=ze(m/E,0,1);if(h.turn){h.turn(Se),i?.("cart_flip_insert",Se);return}const De=sn(Se),$e=Math.sin(Se*Math.PI)*.45;this.flyingGroup.position.set(Te(h.startPos.x,$,De),Te(h.startPos.y,xe,De),Te(h.startPos.z,Ce,De)+$e),this.flyingGroup.rotation.set(Te(h.startRot.x,h.consolePitchRad,De),Te(h.startRot.y,Math.PI,De),Te(h.startRot.z,0,De)),this.flyingGroup.scale.setScalar(Te(h.startScale,M,De)),this._clearRail(this.flyingGroup),i&&i("cart_flip_insert",Se)}else if(m<y){h.dropCueFired||(this.bodyScene.add(this.flyingGroup),h.dropCueFired=!0,i&&i("drop_start",0));const Se=ze((m-N)/A,0,1),De=sn(Se);this.flyingGroup.position.set(Te($,L,De),Te(xe,F,De),Te(Ce,B,De)),this.flyingGroup.rotation.set(h.consolePitchRad,Math.PI,0),this.flyingGroup.scale.setScalar(M),i&&i("cart_drop",Se)}else if(m<R){const Se=ze((m-y)/C,0,1),De=Math.sin(Se*Math.PI)*.008*M;this.flyingGroup.position.set(L,F+T*De,B+I*De),this.flyingGroup.rotation.set(h.consolePitchRad,Math.PI,0),this.flyingGroup.scale.setScalar(M),this.flyingShellMat.emissiveIntensity=(1-Se)*.018*this.flyingShellMat.userData.resin.value,i&&i("cart_seat_snap",Se)}else h.seatDone||(h.seatDone=!0,this.flyingGroup.visible=!1,this._mountSeated(this.seatedParent),this.insertAnim=null,i&&i("cart_seated_done",1))}}getLoadedInfo(){return{modelFile:this.isFallback?"fallback-cartridge":this.modelFile,isFallback:this.isFallback}}dispose(){for(const e of this.slots)e.shellMat.dispose(),e.labelMat.dispose();this.slots=[],this.hitTargets=[],this.sharedShellGeo&&this.sharedShellGeo.dispose(),this.sharedShellAoMap&&this.sharedShellAoMap.dispose(),this.sharedLettering?.dispose(),this.finish.circuit.value?.dispose(),this.finish.circuit.value=null;for(const e of this.sharedExtraParts)e.geo.dispose(),e.ownedMat&&(e.mat.map&&e.mat.map!==this.finish.circuit.value&&e.mat.map.dispose(),e.mat.dispose());this.sharedExtraParts=[],this.sharedLabelGeo&&this.sharedLabelGeo.dispose(),this.backdropStrip&&(this.backdropStrip.geometry.dispose(),this.backdropStrip.material.dispose()),this.railsGroup.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()}),this.goldPinsMat.dispose(),this.railMat.dispose(),this.railAccentMat.dispose(),this.flyingShellMat.dispose(),this.flyingLabelMat.dispose(),this.seatedShellMat.dispose(),this.seatedLabelMat.dispose(),this.labelCache.dispose()}}function yg(n){const e=n.width.value,t=new vt({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,uniforms:n,vertexShader:`
      varying vec2 q;
      void main(){
        q=vec2((uv.x-.5)*.70,uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 q;
      uniform float seconds,strength;
      float noise(vec2 p){
        vec2 f=fract(p),i=floor(p);
        f=f*f*(3.-2.*f);
        vec4 v=dot(i,vec2(1.,73.))+vec4(0.,1.,73.,74.);
        v=fract(sin(v)*43758.545);
        return mix(mix(v.x,v.y,f.x),mix(v.z,v.w,f.x),f.y);
      }
      void main(){
        float t=seconds, y=q.y;
        // Travel from a slightly off-centre source. The tail follows the same
        // route as the front, leaving clear air while the film evaporates.
        float age=t-.179*y;
        float pulse=smoothstep(.0,.048,age)*(1.-smoothstep(.155,.362,age));
        float envelope=smoothstep(.015,.31,y)*(1.-smoothstep(.868,.99,y))*pulse;
        if(envelope<.002)discard;
        float fan=smoothstep(.64,.99,y);
        float along=4.55*y-25.4*t;
        float center=-.125+.115*y+.013*sin(5.8*y-12.*t)+.018*sin(along*.65);
        float width=.032+.063*y+.093*fan;
        float x=(q.x-center)/width;
        float bend=noise(vec2(1.72*x,along*.35))-.5;
        float crosswind=x+.27*bend+.08*sin(along*1.32+x);
        float soft=exp(-crosswind*crosswind*1.58);
        float folds=noise(vec2(4.5*crosswind,along*.91));
        float fine=noise(vec2(13.*crosswind,along*1.52));
        float head=(age-.057-.026*crosswind*crosswind)*31.;
        float mist=soft*(.46+.64*folds+.23*fine+.48*exp(-head*head));
        float wisps=0.;
        for(int i=0;i<3;i++){
          float k=float(i);
          float lane=(k-1.)*.56+.135*sin(along*.71+3.*k)+.05*sin(9.*y+2.*k);
          float dx=(crosswind-lane)*mix(9.,4.5,fan);
          wisps+=exp(-dx*dx)*smoothstep(.2,.8,noise(vec2(9.3*k,along*.63+k)));
        }
        float density=envelope*(mist*.226+wisps*.142)*(.60+.34*strength);
        vec3 tint=mix(vec3(.94,.87,.70),vec3(.63,.82,.95),smoothstep(.05,.88,y));
        gl_FragColor=vec4(tint,min(.36,density));
        #include <colorspace_fragment>
      }`}),i=new Ve(new Vt(.7*e,.42*e),t);return i.name="Incoming breath",i.position.set(0,n.edgeY.value-.178*e,.012*e),i.renderOrder=33,i.visible=!1,i}function Ag(n){const{seatedShellMesh:e,seatedGroup:t,goldPinsMat:i,cardBounds:a}=n,s=new vt({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{seconds:{value:0},strength:{value:1},edgeY:{value:a.min.y},width:{value:a.max.x-a.min.x}},vertexShader:`
      uniform float edgeY,width;
      varying vec3 p,n,eye;
      void main(){
        p=vec3(position.x,position.y-edgeY,position.z)/width;
        vec4 v=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;
        eye=-v.xyz;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec3 p,n,eye;
      uniform float seconds,strength;
      vec3 hash(vec2 ij){
        vec3 q=fract(ij.xyx*vec3(.1031,.11369,.13787));
        q+=dot(q,q.yzx+19.19);
        return fract((q.xxy+q.yzz)*q.zyx);
      }
      float grain(vec2 v){
        vec2 i=floor(v),f=fract(v);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i).x,hash(i+vec2(1,0)).x,f.x),
                   mix(hash(i+vec2(0,1)).x,hash(i+1.).x,f.x),f.y);
      }
      void main(){
        if(p.y>.107 || p.z<-.063 || abs(p.x)>.43)discard;
        vec3 N=normalize(n);
        float facing=clamp(dot(N,normalize(eye)),0.,1.);
        // Stable nucleation sites on the plastic, board and plated pads.
        // Never translate the noise as the condensate evaporates.
        vec2 uv=vec2(p.x,p.y+.79*p.z);
        float coverageNoise=grain(uv*vec2(21.,52.))*.59+grain(uv*73.)*.26+grain(uv*195.)*.15;
        float metal=1.-smoothstep(.009,.027,abs(p.z));
        vec2 d=vec2((p.x+.023-.35*p.y)/.365,p.y/.089);
        float radius=length(d)+.25*(coverageNoise-.5);
        float t=seconds;
        // Audio peaks around 150 ms. The edges fog later and dry first.
        float arrived=smoothstep(.17,.294,t-.14*radius);
        float dry=smoothstep(.565,.876,t+.215*radius-.08*(coverageNoise-.5));
        float film=arrived*(1.-dry)*(1.-smoothstep(.47,1.08,radius));

        // Tiny wet highlights are fixed in place. Fade them below pixel size.
        vec2 grid=uv*63.;
        vec3 seed=hash(floor(grid));
        vec2 delta=fract(grid)-.22-.56*seed.xy;
        float aa=clamp(max(fwidth(grid.x),fwidth(grid.y))*.46,.022,.43);
        if(film<.005)discard;
        float size=(.042+.118*seed.z)*smoothstep(.08,.76,film);
        float bead=(1.-smoothstep(size-aa,size+aa,length(delta)))*smoothstep(.58,.89,seed.z);
        float glint=1.-smoothstep(.009,.068+aa,length(delta+size*vec2(.46,-.49)));
        float rim=pow(1.-facing,2.);
        float sky=clamp(.58-.65*p.x+.20*N.z+.45*rim,.36,1.);
        vec3 frost=mix(vec3(.31,.46,.57),vec3(.70,.84,.90),sky);
        frost=mix(frost,vec3(.88,.86,.69),.18*metal);
        float textureGain=.82+.34*coverageNoise;
        float amount=(.69+.26*strength)*film;
        vec3 light=frost*(.67+.35*facing)*textureGain;
        light=mix(light,vec3(.09,.15,.17),.78*bead);
        light+=vec3(1.,.99,.86)*1.4*glint*bead;
        // The recessed wall stays dark. On the pads the gold shows through.
        float occlusion=smoothstep(-.033,-.008,p.z);
        float scatter=mix(.36,.71,metal)*(.42+.58*occlusion);
        float density=amount*(scatter*(.73+.54*coverageNoise)+.28*bead);
        gl_FragColor=vec4(light,min(.82,density));
        #include <colorspace_fragment>
      }`});function o(c){const l=new Ve(c.geometry,s);return l.renderOrder=32,l}const r=o(e);r.name="Contact condensation",r.visible=!1;for(const c of t.children){const l=c.material;(l===i||l?.name==="Mat_CartCircuit"||l?.name==="Mat_CartSlotCavity")&&r.add(o(c))}return r.air=yg(s.uniforms),r.add(r.air),r.dispose=()=>{r.removeFromParent(),s.dispose(),r.air.material.dispose(),r.air.geometry.dispose()},t.add(r),r}function wg(n,e,t){n.material.uniforms.seconds.value=e/1e3,n.material.uniforms.strength.value=t,n.visible=e>0&&e<900,n.air.visible=e>0&&e<545}function Kn(n){return{pos:n.position.clone(),rot:n.rotation.clone(),scale:n.scale.x}}const _n=n=>sn(ze(n,0,1));function Qi(n,e,t=!1){const i=n.consoleRig;t&&!n.mist&&(n.mist=Ag(n.shelf),n.renderer.compile(n.mist,n.camera,n.shelfScene)),n.effects.cancel(),n.viewTween=null,n.peek=null,n.returning=!1,n._setHoveredId(null),n.shelf.setBrowseActive(!1),t||n.shelf.reserveReturn();const a=n.motionSpec.shelfHover?.consolePitchDeg??54,s=new Q,o=new Di,r=n.handoff.computeBrowseConsolePose(i,n.camera,a,s,o);n.transitionState={mode:"extract",targetId:e,repair:t,startWallMs:performance.now(),duration:ss(n.experiments.swapSpeed).extractMs,origin:Kn(i.root),pos:s,rot:o,scale:r,seatY:n.shelf.seatedGroup.position.y},n.state="transition",n.phase="cart_eject",n.screenRenderer.begin("off"),n.shellMaterials.setLedState("off",n._elapsedSec),n._emitState(n.state,{phase:n.phase,sectionId:e})}function Cg(n,e,t){const i=t*930/e.duration,{shelf:a,consoleRig:s}=n,o=a.seatedGroup,r=s.root,c=s.getSlotMount(),l=a.findById(a.insertedId),f=_n(i/310);if(r.position.lerpVectors(e.origin.pos,e.pos,f),r.scale.setScalar(Te(e.origin.scale,e.scale,f)),r.rotation.set(Te(e.origin.rot.x,e.rot.x,f),e.origin.rot.y*(1-f),e.origin.rot.z*(1-f)),i<245)return;if(e.pulled||(e.pulled=!0,n.effects.setAccent(l?.cartridge.accentColor),n.effects.seat(n,!0),n.onAudioCue("eject")),!e.free){if(o.position.y=Te(e.seatY,.155*c.userData.seatedScale,_n((i-245)/260)),i<505)return;a.topScene.attach(o),e.free=Kn(o),e.free.rot.set(e.rot.x,Math.PI,0)}if(a.insertedId===St.id){const p=ze((i-505)/650,0,1);return e.targetId?(ds(n,e,p),p<1?void 0:(a.releaseInsertedCartridge(),n.transitionState=null,n.openSection(e.targetId))):nr(n,e,p)}const u=ze((i-505)/425,0,1),d=_n(u);if(!e.turn||e.aspect!==n.camera.aspect){const p=l.pivot.getWorldPosition(new Q);let g=l.pivot.getWorldScale(n._tmpVecB).x;e.aspect=n.camera.aspect,e.repair&&(p.set(0,e.aspect<.82?.34:.51,.48),g=Math.min(2.97,e.aspect*4));const S=h=>{o.position.lerpVectors(e.free.pos,p,h),o.position.z+=.31*Math.sin(Math.PI*h),o.rotation.set(Te(e.free.rot.x,e.repair?-.66:0,h),Math.PI*(1-h),0),o.scale.setScalar(Te(e.free.scale,g,h)),a._clearRail(o,Kt.evenTurn?ze((o.position.z-.01)/.2,0,1):Math.sin(Math.PI*h))};e.turn=Kt.evenTurn?tl(o,a.cardBounds,n.camera,S):S}if(e.turn(Kt.evenTurn?u:d),e.repair){const p=n.handoff.computeBootConsolePose(s,n.camera,n._tmpVecB,n._targetConsoleRot);n._tmpVecB.y=-.57,r.position.lerpVectors(e.pos,n._tmpVecB,d),r.rotation.x=e.rot.x*(1-d);const g=n.camera.aspect<.82,S=p*(g?1.04:.71);r.scale.setScalar(Te(e.scale,S,d))}if(!(d<1)){if(e.repair){n._contact("contact_pins");return}a.releaseInsertedCartridge(),n.transitionState=null,e.targetId?n.openSection(e.targetId):nr(n,e,1)}}function ds(n,e,t){const{shelf:i,camera:{aspect:a}}=n,s=i.seatedGroup,o=_n(t/.58),r=_n((t-.64)/.36),c=_n((t-.34)/.51),l=1-(1-r)**3,f=i.findById(St.id),u=e.pickup??Kn(f.pivot);s.position.copy(e.free.pos),s.position.x=Te(e.free.pos.x,-(.07+.13*c)*Math.min(1,a),o),s.position.y=Te(e.free.pos.y,.365+.04*c,o),s.position.z=Te(e.free.pos.z,.76,o),s.position.lerp(u.pos,r),s.rotation.set(Te(e.free.rot.x,-.18+.16*c,o)*(1-l),Te(Math.PI,.16-.31*c,o)*(1-l),(.08+.12*c)*o*(1-l));const d=Te(e.free.scale,Math.min(2.84,3.45*a),o),p=u.scale*(1-.15*Ft.smoothstep(1-r,0,.18));s.scale.setScalar(Te(d,p,l)),i._clearRail(s,ze((s.position.z-.01)/.2,0,1))}function nr(n,e,t){const{shelf:i,consoleRig:a}=n,s=a.getSlotMount();n.screenRenderer.prepareLoadCard(St);const o=Kn(i.findById(St.id).pivot);i.insertedId!==St.id&&(i.seatImmediate(St.id,s,!1),e.seatY=i.seatedGroup.position.y,i.seatedGroup.position.y=.155*s.userData.seatedScale,i.topScene.attach(i.seatedGroup),e.free=Kn(i.seatedGroup),e.free.rot.set(e.rot.x,Math.PI,0));const{bootMs:r,labelMs:c}=ss(n.experiments.swapSpeed),l=n.transitionState={mode:"menu",targetId:null,cart:St,free:e.free,seatY:e.seatY,pickup:o,origin:Kn(a.root),duration:e.duration,bootMs:r,labelMs:c,startWallMs:performance.now()-460*(1-t)*e.duration/930};ds(n,l,t),n.phase="menu_insert",n._emitState("transition",{phase:n.phase})}function Ig(n,e,t){const i=t*930/e.duration;if(i<460)return ds(n,e,1-i/460);const{shelf:a,consoleRig:s}=n,o=s.getSlotMount();if(e.docked||(a._mountSeated(o),n.effects.setAccent(St.accentColor),e.docked=!0,n.onAudioCue("slide")),a.seatedGroup.position.y=Te(.155*o.userData.seatedScale,e.seatY,_n((i-460)/220)),i<680)return;e.struck||(e.struck=!0,n.effects.seat(n),n.onAudioCue("insert"),n.shellMaterials.setLedState("idle",n._elapsedSec));const r=_n((i-680)/250),c=n._cartridgePose(e,t-e.duration,n._tmpVecB);s.root.position.lerpVectors(e.origin.pos,n._tmpVecB,r),s.root.rotation.x=Te(e.origin.rot.x,n._targetConsoleRot.x,r),s.root.scale.setScalar(Te(e.origin.scale,c,r)),n._advanceCartridgeBoot(e,t-e.duration)}function Rg(n,e,t){if(n.phase==="contact_fail"){if(t<325)return;if(e.ejectAt==null){const o=n.onAudioCue("not-again")||0;e.ejectAt=t+Math.max(760,o+120)}t>=e.ejectAt&&Qi(n,"contact",!0);return}const{shelf:i}=n,a=i.seatedGroup;if(n.phase==="contact_pins"){a.rotation.x=-.66-.12*_n(t/420),t>=610&&n._contact("contact_blow");return}if(n.phase!=="contact_blow")return;const s=ze(t/900,0,1);e.startPitch==null&&(e.startPitch=a.rotation.x),a.rotation.x=e.startPitch-.105*Math.sin(Math.PI*s)+.12*_n((t-520)/380),a.rotation.z=.024*Math.sin(2*Math.PI*s),n.reducedMotion||wg(n.mist,t,yn.flare),!(s<1)&&(n.contactClean=!0,n.openSection("contact",{from:Kn(a)}))}const fa=`
  uniform vec2 uDrift;
  uniform vec4 uDevice;
  uniform vec3 uClasp;
  uniform vec2 uCorner;
  // The lower half of the protector intercepts the broad window beam.
  float trayShade(vec2 uv){
    vec2 d=(uv-uClasp.xy)*uClasp.z;
    vec2 across=normalize(uCorner-uClasp.xy);
    vec2 q=vec2(dot(d,across),dot(d,vec2(-across.y,across.x)));
    return (1.-smoothstep(.13,.22,abs(q.x-.024)))*
      smoothstep(-.11,.02,q.y)*(1.-smoothstep(.23,.35,q.y));
  }
  uniform float uRatio,uReveal,uFlare,uRead,uBrowse,uTime;
  float hash(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
    a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
      mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float slit(float d,float w,float s){
    return 1.-smoothstep(max(0.,w-s),w+s,abs(d));
  }
  // Project just beyond the left grip even on very wide displays.
  vec2 matRay(vec2 uv){
    #ifdef BATTERY_VIEW
      // A fixed patch of the work surface, independent of the case anchors.
      return vec2(.50,.44)+uv*vec2(.60,-.60);
    #else
    float offset=min(uRatio*.5,.91);
    return vec2(uv.x+offset,.5-uv.y);
    #endif
  }
  float sunlight(vec2 p,float haze){
    vec2 r=p+vec2(.51,.058);
    float slope=r.y/max(.24,r.x);
    float blur=.010+.012*max(0.,p.x)+.023*haze;
    float a=.39*slit(slope-.323,.036,blur)+.95*slit(slope-.488,.063,blur)
           +.63*slit(slope-.608,.019,blur)+.78*slit(slope-.719,.056,blur)
           +.40*slit(slope-.927,.083,blur*1.4)+.35*slit(slope-1.174,.065,blur*2.);
    // Uneven light from leaves beyond the window.
    float flecks=noise(r*vec2(7.,10.)+vec2(.065*uTime,0.));
    return a*(.54+.66*flecks)*(1.-smoothstep(.16,1.44,length(p*vec2(1.,.84))));
  }
  #ifdef BATTERY_VIEW
    uniform float uLift;
    const vec2 sunSlope=vec2(.82,-.55);
    float benchLight(vec3 pos){
      return sunlight(matRay(pos.xy-sunSlope*pos.z),.18);
    }
  #endif
`,ol=`
  float lines(vec2 uv){
    vec2 dist=abs(fract(uv+.5)-.5)/max(fwidth(uv),.001);
    return 1.-smoothstep(.05,1.,min(dist.x,dist.y));
  }
  float gridAt(vec2 m){return .4*lines(m)+.72*lines(m/5.);}
`,ir=[0,1,2,3],Ka=.267,na=n=>-.58+(1.5-n)*Ka,gi=Math.PI/2,ia=.26/.288,rl=.15;function Dg(n){const e=document.createElement("canvas");e.width=1024,e.height=256;const t=e.getContext("2d");let i=1073+n;const a=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=()=>a()-.5;t.beginPath(),t.moveTo(19,8);for(let f=20;f<1008;f+=8)t.lineTo(f,7+s()*4+1.6*Math.sin(f/42));for(let f=8;f<250;f+=5)t.lineTo(1006+14*s()-f*.023,f);for(let f=1e3;f>20;f-=8)t.lineTo(f,248+s()*4+2*Math.sin(f/87));for(let f=247;f>5;f-=4)t.lineTo(14+16*s()+f*.033,f);t.closePath(),t.clip();const o=t.createLinearGradient(0,0,0,256);for(const[f,u]of[[0,"#c1ac84"],[.07,"#f8ecc9"],[.5,"#eee0b7"],[.94,"#ebd6a7"],[1,"#ae9167"]])o.addColorStop(f,u);t.fillStyle=o,t.fillRect(0,0,1024,256);for(let f=0;f<13e3;f++)t.fillStyle=f%2?"#76513114":"#fffef72a",t.fillRect(a()*1024,a()*256,1+a()**3*23,a()*1.9);t.lineCap=t.lineJoin="round";function r(f){const u=new Path2D(f);for(let d=0;d<5;d++)t.save(),t.translate(s()*4,s()*3),t.strokeStyle=["#303c8744","#223575b0","#1c3598b0","#17296a91","#5274ba52"][d],t.lineWidth=[13,9,8,5,2][d]+s()*2,t.stroke(u),t.restore()}const c={U:0,D:180,L:-90,R:90};for(const[f,u]of[...ls[n]].entries())t.save(),t.translate(115+158*f+s()*13,128+s()*18),t.rotate(((c[u]??0)+s()*8)*Math.PI/180),t.scale(.94+s()*.15,1+s()*.12),u==="B"?(r("M-32 -60 Q-36 -21 -38 63"),r("M-42 -53 C31 -85 62 -34 -26 -3 C57 -21 64 52 -39 59")):u==="A"?(r("M-51 58 Q-27 3 3 -64 Q21 -6 42 58"),r("M-39 19 L38 9")):(r(f%2?"M3 55 Q-4 12 0 -54":"M-3 56 Q1 27 2 -53"),r("M-41 -12 Q-19 -33 1 -59 Q19 -35 40 -18")),t.restore();const l=new zn(e);return l.colorSpace=Wt,l.anisotropy=4,l}function Ng(n,e,t){const i=new Vt(1,1,32,28),{position:a,uv:s}=i.attributes;for(let l=0;l<a.count;l++){const f=s.getX(l)-.5,u=s.getY(l)-.5,d=u*1.46+f*.09,p=.1425+4e-4*Math.sin(43*f+u)+.004*Math.pow(Math.abs(2*f),18);a.setXYZ(l,-p*Math.sin(d),-f*.726-.018,-p*Math.cos(d))}i.computeVertexNormals();const o=Dg(e),r=new Et({map:o,roughness:.85,alphaTest:.42}),c=new Ve(i,r);c.name="MaskingTape",n.add(c),t.push(i,r,o)}const Pg="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMTI1NCAxMjU0IiB3aWR0aD0iMTI1NCIgaGVpZ2h0PSIxMjU0Ij4NCiAgPHRpdGxlPlN1bmFtaSBQb3dlciDCtyBBQSBhbGthbGluZSDCtyBmbGF0IHNsZWV2ZTwvdGl0bGU+DQogIDxkZWZzPg0KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZm9pbCIgeDI9IjEiIHkyPSIwIj4NCiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiNmMDkwMTQiLz48c3RvcCBvZmZzZXQ9Ii4zNSIgc3RvcC1jb2xvcj0iI2ZmYmUyMSIvPjxzdG9wIG9mZnNldD0iLjkyIiBzdG9wLWNvbG9yPSIjZmZjYzM1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZGU3OTA2Ii8+DQogICAgPC9saW5lYXJHcmFkaWVudD4NCiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJsdWUiIHgyPSIxIiB5Mj0iLjE1Ij4NCiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwYzIzOGEiLz48c3RvcCBvZmZzZXQ9Ii40NSIgc3RvcC1jb2xvcj0iIzE3NGZlZCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzA2MzNjNCIvPg0KICAgIDwvbGluZWFyR3JhZGllbnQ+DQogICAgPGcgaWQ9ImxvZ28iIGZpbGwtcnVsZT0iZXZlbm9kZCI+DQogICAgICA8cGF0aCBkPSJNMTUxIDQ1MyAzMzUgMzI3IDE3MCAzMjkgMjY3IDIyMiA1MDkgMTgyIDI3NSAyOTFIMzk3TDQwOSAzMjIgMzk2IDM1MlEzODMgMzg0IDM0NyAzOTVaIi8+DQogICAgICA8cGF0aCBkPSJNNDUxIDIzNUg1MDBMNDYwIDM0NFE0NTQgMzYwIDQ2OCAzNjBINDkyUTUwNiAzNjAgNTExIDM0N0w1NTYgMjM1SDYwNkw1NTggMzY3UTU0MiA0MTEgNDkxIDQxMUg0MzJRMzg4IDQxMSA0MDMgMzY1WiIvPg0KICAgICAgPHBhdGggZD0iTTU2MCA0MTAgNjIyIDIzNUg2NjJMNjg1IDMyMiA3MTggMjM1SDc2N0w3MDUgNDEwSDY2Mkw2MzYgMzE2IDYwOCA0MTBaIi8+DQogICAgICA8cGF0aCBkPSJNNzA2IDQxMFE3NTcgMzExIDgyNiAyMzVIODgyTDg3OSA0MTBIODI5TDgzMiAzNzJINzgxTDc2MSA0MTBaTTgwMiAzMzJIODM0TDgzOSAyNzFaIi8+DQogICAgICA8cGF0aCBkPSJNODgyIDQxMCA5MzggMjM1SDk4OUwxMDA0IDMxMSAxMDc5IDIzNEgxMTMxTDEwNzEgNDEwSDEwMTlMMTA0MyAzMjYgOTc2IDM5OCA5NTMgMzI2IDkyNyA0MTBaIi8+DQogICAgICA8cGF0aCBkPSJNMTA4NSA0MDkgMTE0NSAyMzRIMTE5NUwxMTM1IDQwNloiLz4NCiAgICA8L2c+DQogICAgPHBhdGggaWQ9InBsdXMiIGQ9Ik0tNTIgLTE1SC0xNVYtNTJIMTVWLTE1SDUyVjE1SDE1VjUySC0xNVYxNUgtNTJaIi8+DQogICAgPHBhdGggaWQ9IkEiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTAgOTYgNTAgMEg3OEw4MyA5Nkg1OVY3NkgzNEwyNCA5NlpNNDQgNTZINTlMNTggMjNaIi8+DQogICAgPHBhdGggaWQ9InN0cmlwZXMiIHN0cm9rZT0iI2ZmZDM0NiIgc3Ryb2tlLXdpZHRoPSI2IiBkPSJNMTUxIDBIMTIyME0xNTEgMjJIMTIyME0xNTEgNDRIMTIyMCIvPg0KICAgIDxwYXR0ZXJuIGlkPSJiYXJzIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB3aWR0aD0iNzEiIGhlaWdodD0iOTAiPg0KICAgICAgPHBhdGggZmlsbD0iIzBhMTAyNCIgZD0iTTAgMGg0djkwSDB6TTYgMGg4djkwSDZ6TTE4IDBoMnY5MEgxOHpNMjMgMGg3djkwSDIzek0zOCAwaDN2OTBIMzh6TTQ0IDBoM3Y5MEg0NHpNNTEgMGgxMXY5MEg1MXpNNjYgMGgydjkwSDY2eiIvPg0KICAgIDwvcGF0dGVybj4NCiAgPC9kZWZzPg0KICA8cGF0aCBmaWxsPSIjMDgwZTMyIiBkPSJNMCAwSDEyNTRWMTI1NEgwWiIvPg0KICA8cGF0aCBmaWxsPSJ1cmwoI2ZvaWwpIiBkPSJNMCAwSDE1MlYxMjU0SDBaIi8+DQogIDxwYXRoIGZpbGw9IiNmZmRmNzMiIGQ9Ik0xNDEgMEgxNDZWMTI1NEgxNDFaIi8+DQogIDx1c2UgeGxpbms6aHJlZj0iI3BsdXMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgyIDM1Mykgc2NhbGUoLjg2KSIgZmlsbD0iIzA1MGExNyIvPg0KICA8dXNlIHhsaW5rOmhyZWY9IiNwbHVzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4MiA4NzUpIHNjYWxlKC44NikiIGZpbGw9IiMwNTBhMTciLz4NCiAgPHVzZSB4bGluazpocmVmPSIjc3RyaXBlcyIgeT0iMTA0Ii8+DQogIDx1c2UgeGxpbms6aHJlZj0iI3N0cmlwZXMiIHk9IjY0NSIvPg0KICA8cGF0aCBmaWxsPSJ1cmwoI2JsdWUpIiBkPSJNNDMwIDIzNFE3NDYgOTQgMTIyMCAxNVYzOVE4NjYgOTkgNjE0IDI1M1pNMTUxIDUwMFEyMDcgNjQyIDcwOCA1ODJMMTUxIDY0M1pNMTUxIDgxM1E1NTYgNjc2IDEyMjAgNzA1VjczMFE3MDAgNjkxIDE1MSA4MzRaIi8+DQogIDx1c2UgeGxpbms6aHJlZj0iI2xvZ28iIGZpbGw9IiNmZmZkZjMiLz4NCiAgPCEtLSBBTEtBTElORSAtLT4NCiAgPGcgZmlsbD0iI2ZmY2MyYiIgZmlsbC1ydWxlPSJldmVub2RkIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNzYgNDMyKSBza2V3WCgtMTYpIj4NCiAgICA8cGF0aCBkPSJNMTIgNDQgNDAgMEg1Nkw3NSA0NEg1OUw1NCAzNUgzNEwyOCA0NFpNNDAgMjZINTFMNDcgMTNaTTExMiAwSDEyNlYzNEgxNTNWNDRIMTEyWk0xOTIgMEgyMDZWMThMMjI4IDBIMjQ2TDIyMSAyMCAyMzggNDRIMjIwTDIwOCAyNyAyMDYgMjhWNDRIMTkyWiIvPg0KICAgIDxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI2MikiIGQ9Ik0xMiA0NCA0MCAwSDU2TDc1IDQ0SDU5TDU0IDM1SDM0TDI4IDQ0Wk00MCAyNkg1MUw0NyAxM1pNMTEyIDBIMTI2VjM0SDE1M1Y0NEgxMTJaIi8+DQogICAgPHBhdGggZD0iTTQ1MyAwSDQ2OFY0NEg0NTNaTTUwNSA0NFYwSDUyMEw1MzkgMjVWMEg1NTJWNDRINTM4TDUxOCAxOFY0NFpNNjAwIDBINjQ2VjEwSDYxNFYxN0g2NDJWMjdINjE0VjM0SDY0N1Y0NEg2MDBaIi8+DQogIDwvZz4NCiAgPGcgZmlsbD0iI2ZmZmRmMyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjY1IDUwMykgc2tld1goLTgpIHNjYWxlKC40NiAuNDIpIj4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNBIi8+PHVzZSB4bGluazpocmVmPSIjQSIgeD0iOTgiLz4NCiAgICA8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0zMDYgMEgzMzFWNzVIMzcwVjk2SDMwNlpNMzgzIDBINDMyUTQ2OCAwIDQ2MyAzNFE0NjEgNTMgNDQ1IDYwTDQ2MyA5Nkg0MzZMNDIxIDY1SDQwOFY5NkgzODNaTTQwOCAyMFY0Nkg0MjlRNDQ3IDMyIDQzMyAyMFpNNTUyIDYgNTQzIDI2UTUwOCAxMCA1MDIgNDJDNTc4IDEwIDU3NiAxMDIgNTE5IDk4UTQ2MyA5NiA0ODIgMzNRNDk2LTEzIDU1MiA2Wk01MDUgNjdDNTA2IDg4IDUzOSA4MSA1MzcgNjNDNTM1IDQ4IDUwNiA1MiA1MDUgNjdaTTY5MSAwSDcxNVY5Nkg2OTBWMjlMNjcwIDQwVjE3Wk03NDAgNzRINzYyVjk2SDc0MFpNNzk5IDBIODYyVjIxSDgxNUw4MTEgMzhDODk1IDE2IDg2NiAxMjMgNzg0IDkxTDc5MyA3MkM4NDggOTUgODUyIDM2IDgwMiA1N0w3ODcgNTFaTTg3OSAwSDkwNUw5MTYgNjUgOTUwIDBIOTc3TDkyNyA5Nkg4OTlaIi8+DQogIDwvZz4NCiAgPHBhdGggZmlsbD0iI2ZmYmQyMCIgZD0iTTY5MiA1OTYgMTIyMCAzNjMgMTA0NSA1MjIgMTIyMCA0NzAgNzgyIDcwNyA4NjggNjI4IDUwMSA3MTYgOTE4IDU4NSA4OTEgNjE3IDk5MyA1MTlaIi8+DQogIDxwYXRoIGZpbGw9IiNlZDM5MjAiIGQ9Ik05NjAgNjIyIDEyMjAgNTQxVjU3NloiLz4NCiAgPGcgZmlsbD0iI2ZmZmVmMyI+DQogICAgPHVzZSB4bGluazpocmVmPSIjbG9nbyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjA1IDcxMikgc2NhbGUoLjU1IC40NSkiLz4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNBIiB4PSI4OTgiIHk9IjgzNSIvPjx1c2UgeGxpbms6aHJlZj0iI0EiIHg9Ijk4MiIgeT0iODM1Ii8+DQogICAgPGcgc3Ryb2tlPSIjZmZmZWYzIiBzdHJva2Utd2lkdGg9IjYiIGZpbGw9Im5vbmUiPjxjaXJjbGUgY3g9IjIzNCIgY3k9Ijg4MiIgcj0iNDAiLz48Y2lyY2xlIGN4PSIxMTQxIiBjeT0iODgyIiByPSI0MCIvPjwvZz4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNwbHVzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMzQgODgyKSBzY2FsZSguNDcpIi8+DQogICAgPHBhdGggZD0iTTExMTUgODc1SDExNjdWODg5SDExMTVaIi8+DQogIDwvZz4NCiAgPHBhdGggZmlsbD0iI2U5MzIxNSIgZD0iTTMxOSA5NTIgMzcyIDkwN0g3NTlMNzI5IDk1MlpNNzQxIDk1MiA3NzEgOTA3SDc5MEw3NjAgOTUyWk03NzEgOTUyIDgwMSA5MDdIODE1TDc4NSA5NTJaTTc5NiA5NTIgODI2IDkwN0g4MzhMODA4IDk1MloiLz4NCiAgPGcgZmlsbD0iI2ZmZGMzNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDA0IDkxMykgc2tld1goLTIzKSBzY2FsZSgxLjIxIDEpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPg0KICAgIDxwYXRoIGQ9Ik0wIDBIMjNRNDQgMCA0MSAxMlE0MCAyNCAyMiAyNEgxMVYzMkgwWk0xMSA3VjE3SDIyUTM1IDEyIDI0IDdaTTY0IDE2QzY0LTcgMTA3LTcgMTA3IDE2UzY0IDM5IDY0IDE2Wk03NSAxNkM3NSAyOSA5NiAyOSA5NiAxNlM3NSAzIDc1IDE2Wk0xMjMgMEgxMzVMMTM5IDIwIDE0NyAwSDE1N0wxNjEgMjAgMTY5IDBIMTgxTDE2NiAzMkgxNTNMMTUwIDE0IDE0MyAzMkgxMjlaTTE5OSAwSDIzMVY3SDIwOVYxMkgyMjhWMTlIMjA5VjI1SDIzMVYzMkgxOTlaTTI0OCAwSDI3M0MyOTIgMCAyOTMgMTkgMjc5IDIxTDI4OSAzMkgyNzZMMjY3IDIySDI1OVYzMkgyNDhaTTI1OSA3VjE1SDI3MVEyODIgMTEgMjcxIDdaIi8+DQogIDwvZz4NCiAgPHBhdGggc3Ryb2tlPSIjZmZjNjI3IiBzdHJva2Utd2lkdGg9IjUiIGQ9Ik0xNTEgOTk1SDEyMjBNMTUxIDEyMjZIMTIyMCIvPg0KICA8ZyBmaWxsPSIjZWZmMmY3IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiPg0KICAgIDwhLS0gTm90byBTYW5zIEpQIEJsYWNrLCBvdXRsaW5lZCB0byBrZWVwIHRoZSBzbWFsbCBwcmludCBvbiB0aGUgZm9pbCBpbmRlcGVuZGVudCBvZiBzeXN0ZW0gZm9udHMuIC0tPgogICAgPGcgYXJpYS1sYWJlbD0i44Ki44Or44Kr44Oq5Lm+6Zu75rGgIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNjYgMTA5OCkgc2NhbGUoMC4xMDIgLTAuMTA5KSI+DQogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwKSIgZD0iTTk2OCA2NzdROTU5IDY2NiA5NDUgNjQ4UTkzMSA2MjkgOTIzIDYxN1E4OTggNTc1IDg2MCA1MjRRODIxIDQ3MiA3NzcgNDI0UTczMiAzNzYgNjg3IDM0M0w1NjIgNDQzUTU5MCA0NjEgNjE2IDQ4M1E2NDIgNTA0IDY2NCA1MjdRNjg2IDU1MCA3MDMgNTcxUTcxOSA1OTIgNzI3IDYwOFE3MTUgNjA4IDY4NyA2MDhRNjU4IDYwOCA2MTggNjA4UTU3OCA2MDggNTMyIDYwOFE0ODYgNjA4IDQ0MCA2MDhRMzk0IDYwOCAzNTMgNjA4UTMxMSA2MDggMjgwIDYwOFEyNDggNjA4IDIzMyA2MDhRMjAwIDYwOCAxNzMgNjA2UTE0NSA2MDQgMTA2IDYwMEwxMDYgNzY3UTEzNyA3NjMgMTY5IDc2MFEyMDAgNzU2IDIzMyA3NTZRMjQ4IDc1NiAyODEgNzU2UTMxNCA3NTYgMzU4IDc1NlE0MDIgNzU2IDQ1MiA3NTZRNTAxIDc1NiA1NTAgNzU2UTU5OSA3NTYgNjQxIDc1NlE2ODMgNzU2IDcxMyA3NTZRNzQyIDc1NiA3NTIgNzU2UTc2OSA3NTYgNzkzIDc1N1E4MTcgNzU4IDg0MCA3NjFRODYyIDc2MyA4NzIgNzY2Wk01NTYgNTQxUTU1NiA0NzEgNTU0IDQwM1E1NTIgMzM1IDU0MCAyNzFRNTI3IDIwNyA0OTggMTQ4UTQ2OSA4OCA0MTcgMzRRMzY0IC0yMCAyNzkgLTY3TDEzOCA0OFExNjQgNTcgMTkzIDcxUTIyMSA4NSAyNTIgMTA5UTI5NCAxNDEgMzIxIDE3NFEzNDcgMjA3IDM2MiAyNDZRMzc2IDI4NCAzODIgMzMyUTM4OCAzODAgMzg4IDQ0MVEzODggNDY3IDM4NyA0OTFRMzg1IDUxNCAzODAgNTQxWiIvPgogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5OTApIiBkPSJNNDkxIDIzUTQ5NSAzOSA0OTggNjFRNTAwIDgzIDUwMCAxMDZRNTAwIDExOCA1MDAgMTUxUTUwMCAxODMgNTAwIDIyOVE1MDAgMjc0IDUwMCAzMjdRNTAwIDM4MCA1MDAgNDM0UTUwMCA0ODggNTAwIDUzN1E1MDAgNTg1IDUwMCA2MjNRNTAwIDY2MSA1MDAgNjgwUTUwMCA3MTcgNDk2IDc0NVE0OTEgNzczIDQ5MSA3NzNMNjcxIDc3M1E2NzEgNzczIDY2NyA3NDVRNjYzIDcxNiA2NjMgNjc5UTY2MyA2NjAgNjYzIDYyOFE2NjMgNTk2IDY2MyA1NTZRNjYzIDUxNiA2NjMgNDcyUTY2MyA0MjggNjYzIDM4NVE2NjMgMzQyIDY2MyAzMDNRNjYzIDI2NCA2NjMgMjM0UTY2MyAyMDQgNjYzIDE4N1E3MDEgMjAzIDc0MCAyMzFRNzc5IDI1OSA4MTcgMjk3UTg1NCAzMzQgODg1IDM3OEw5NzggMjQ0UTkzOCAxOTMgODgwIDE0MVE4MjEgODkgNzU5IDQ2UTY5NiAyIDY0MCAtMjdRNjIyIC0zNyA2MTEgLTQ1UTYwMCAtNTQgNTkyIC02MFpNMjUgNDNROTMgOTAgMTM0IDE1NVExNzQgMjIwIDE5MyAyNzlRMjA0IDMxMCAyMTAgMzU3UTIxNSA0MDQgMjE4IDQ1OVEyMjEgNTEzIDIyMiA1NjhRMjIyIDYyMyAyMjIgNjcwUTIyMiA3MDUgMjE5IDcyOVEyMTYgNzUzIDIxMSA3NzNMMzg5IDc3M1EzODkgNzczIDM4NyA3NThRMzg1IDc0MiAzODMgNzE5UTM4MSA2OTYgMzgxIDY3MlEzODEgNjI2IDM4MCA1NjdRMzc5IDUwOCAzNzYgNDQ3UTM3MyAzODYgMzY4IDMzMlEzNjIgMjc3IDM1MiAyMzlRMzI5IDE1MiAyODQgNzhRMjM4IDQgMTczIC01NVoiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTk2MCkiIGQ9Ik01NDYgODExUTU0NCA3OTMgNTQyIDc2NFE1NDAgNzM1IDUzOSA3MTdRNTM1IDU3MCA1MTYgNDU1UTQ5NiAzMzkgNDU4IDI0OFE0MjAgMTU2IDM1OSA4MlEyOTcgOCAyMDkgLTU1TDY4IDU5UTEwMyA3OSAxNDMgMTA3UTE4MiAxMzQgMjE2IDE3MFEyNjYgMjIyIDI5OCAyODFRMzI5IDM0MCAzNDYgNDA3UTM2MyA0NzMgMzcwIDU1MFEzNzYgNjI2IDM3NiA3MTRRMzc2IDcyNSAzNzUgNzQ0UTM3NCA3NjIgMzcyIDc4MVEzNzAgNzk5IDM2OCA4MTFaTTg4MSA1OTNRODc5IDU4MSA4NzcgNTY0UTg3NCA1NDYgODc0IDUzOFE4NzMgNTA0IDg3MSA0NTRRODY4IDQwMyA4NjQgMzQ2UTg1OSAyODggODUzIDIzMVE4NDYgMTc0IDgzNyAxMjZRODI4IDc3IDgxNSA0NVE3OTkgNCA3NjYgLTE4UTczMiAtNDEgNjc1IC00MVE2MjkgLTQxIDU4NSAtMzhRNTQxIC0zNSA1MDYgLTMyTDQ4NyAxMzBRNTIyIDEyMyA1NTkgMTE5UTU5NSAxMTUgNjIzIDExNVE2NDkgMTE1IDY2MCAxMjRRNjcxIDEzMyA2NzggMTUyUTY4NSAxNjkgNjkxIDE5OFE2OTcgMjI3IDcwMiAyNjRRNzA2IDMwMCA3MTAgMzQwUTcxMyAzODAgNzE1IDQxOVE3MTYgNDU3IDcxNiA0OTBMMjUwIDQ5MFEyMjcgNDkwIDE4NiA0ODlRMTQ0IDQ4OCAxMDkgNDg1TDEwOSA2NDNRMTQ0IDYzOSAxODMgNjM3UTIyMiA2MzUgMjUwIDYzNUw2OTUgNjM1UTcxNCA2MzUgNzM2IDYzN1E3NTcgNjM5IDc3OCA2NDNaIi8+CiAgICAgIDxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI5NjApIiBkPSJNODE4IDc4NlE4MTcgNzY0IDgxNiA3MzhRODE0IDcxMSA4MTQgNjc4UTgxNCA2NDkgODE0IDYwOVE4MTQgNTY4IDgxNCA1MjhRODE0IDQ4OCA4MTQgNDYwUTgxNCAzODUgODA2IDMyN1E3OTcgMjY5IDc4MSAyMjRRNzY1IDE3OSA3NDMgMTQ0UTcyMCAxMDkgNjkxIDc5UTY1OCA0NCA2MTUgMTZRNTcxIC0xMyA1MjcgLTMzUTQ4MyAtNTMgNDQ2IC02NUwzMTkgNjlRMzk3IDg2IDQ1NyAxMTZRNTE2IDE0NSA1NjEgMTkxUTU4NiAyMTggNjAyIDI0NlE2MTggMjczIDYyNyAzMDZRNjM1IDMzOCA2MzkgMzc5UTY0MiA0MTkgNjQyIDQ3MVE2NDIgNTAwIDY0MiA1MzlRNjQyIDU3OCA2NDIgNjE2UTY0MiA2NTQgNjQyIDY3OFE2NDIgNzExIDY0MCA3MzhRNjM4IDc2NCA2MzUgNzg2Wk0zNTUgNzc3UTM1NCA3NTggMzUzIDc0MlEzNTEgNzI1IDM1MSA2OThRMzUxIDY4NSAzNTEgNjYwUTM1MSA2MzQgMzUxIDYwMVEzNTEgNTY4IDM1MSA1MzNRMzUxIDQ5NyAzNTEgNDYzUTM1MSA0MjkgMzUxIDQwMlEzNTEgMzc0IDM1MSAzNThRMzUxIDMzOSAzNTMgMzEyUTM1NCAyODUgMzU1IDI2NUwxNzkgMjY1UTE4MCAyODAgMTgyIDMwOFExODQgMzM2IDE4NCAzNTlRMTg0IDM3NSAxODQgNDAzUTE4NCA0MzAgMTg0IDQ2NFExODQgNDk4IDE4NCA1MzRRMTg0IDU2OSAxODQgNjAyUTE4NCA2MzQgMTg0IDY2MFExODQgNjg1IDE4NCA2OThRMTg0IDcxMiAxODMgNzM1UTE4MiA3NTggMTgwIDc3N1oiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzk2MCkiIGQ9Ik01NjAgNDk2TDgwOCA0OTZMODA4IDM2N0w1NjAgMzY3Wk01OTMgODU0TDczNyA4MjVRNzEyIDcxMyA2NjYgNjEzUTYyMCA1MTIgNTYwIDQ0NlE1NDggNDU5IDUyOCA0NzhRNTA3IDQ5NyA0ODUgNTE2UTQ2MyA1MzQgNDQ3IDU0NVE1MDEgNTk4IDUzOCA2ODFRNTc1IDc2MyA1OTMgODU0Wk02MjggNzEzTDk2NiA3MTNMOTY2IDU4MEw1NjIgNTgwWk03ODMgNDk2TDgwNyA0OTZMODM5IDQ5OEw5MzIgNDYxUTkzMCA0NTUgOTI3IDQ0N1E5MjQgNDM5IDkxOSA0MzNRODQ5IDM1MSA4MDMgMjk1UTc1NiAyMzggNzI5IDIwMVE3MDEgMTY0IDY4OCAxNDJRNjc0IDExOSA2NzAgMTA1UTY2NiA5MSA2NjYgODFRNjY2IDY2IDY3OCA2MFE2ODkgNTQgNzExIDU0TDgyMiA1NFE4MzYgNTQgODQ1IDYyUTg1MyA3MCA4NTggOTdRODYyIDEyNCA4NjMgMTgxUTg5MiAxNjUgOTI0IDE1NFE5NTUgMTQyIDk4NSAxMzZROTc5IDQ2IDk2MCAtMlE5NDAgLTUwIDkwNiAtNjhRODcxIC04NiA4MTggLTg2TDcwOCAtODZRNjEwIC04NiA1NjUgLTQ2UTUxOSAtNyA1MTkgNTdRNTE5IDc2IDUyMyA5N1E1MjYgMTE4IDU0MCAxNDlRNTUzIDE3OSA1ODIgMjI1UTYxMCAyNzAgNjU5IDMzNlE3MDggNDAyIDc4MyA0OTZaTTE5OCA4NTVMMzM5IDg1NUwzMzkgNTU4TDE5OCA1NThaTTE5OCAzMDZMMzM5IDMwNkwzMzkgLTk1TDE5OCAtOTVaTTE4NiAzNzBMMTg2IDMzNEwzNTUgMzM0TDM1NSAzNzBaTTE4NiA1MDBMMTg2IDQ2NUwzNTUgNDY1TDM1NSA1MDBaTTU4IDYwMkw0ODkgNjAyTDQ4OSAyMzJMNTggMjMyWk00MSA3NzBMNDk2IDc3MEw0OTYgNjQ0TDQxIDY0NFpNMjkgMTkwTDUwMiAxOTBMNTAyIDYxTDI5IDYxWiIvPgogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0OTYwKSIgZD0iTTIxNyAyNTNMNzY3IDI1M0w3NjcgMTcwTDIxNyAxNzBaTTIxNyAzNzlMODUxIDM3OUw4NTEgNDVMMjE3IDQ1TDIxNyAxNDBMNzA3IDE0MEw3MDcgMjg0TDIxNyAyODRaTTQxOCAzMjVMNTU3IDMyNUw1NTcgNThRNTU3IDI5IDU3MCAyMlE1ODMgMTQgNjI3IDE0UTYzNSAxNCA2NTIgMTRRNjY5IDE0IDY5MCAxNFE3MTEgMTQgNzMyIDE0UTc1MyAxNCA3NzEgMTRRNzg5IDE0IDc5OSAxNFE4MjMgMTQgODM2IDIxUTg0OSAyNyA4NTUgNDdRODYxIDY2IDg2NCAxMDRRODg2IDg5IDkyMSA3N1E5NTYgNjQgOTg0IDU5UTk3NiAtMSA5NTggLTM0UTk0MCAtNjggOTA1IC04MVE4NzAgLTk1IDgxMSAtOTVRODAxIC05NSA3ODEgLTk1UTc2MSAtOTUgNzM3IC05NVE3MTIgLTk1IDY4OCAtOTVRNjYzIC05NSA2NDMgLTk1UTYyMyAtOTUgNjEzIC05NVE1MzggLTk1IDQ5NSAtODFRNDUyIC02OCA0MzUgLTM1UTQxOCAtMiA0MTggNTdaTTE0NSAzNzlMMjg0IDM3OUwyODQgNUwxNDUgNVpNMTI0IDgyM0w4NzIgODIzTDg3MiA3MThMMTI0IDcxOFpNMjA5IDU3OEwzOTkgNTc4TDM5OSA1MDNMMjA5IDUwM1pNMTkxIDQ4MEwzOTkgNDgwTDM5OSA0MDRMMTkxIDQwNFpNNTk3IDQ4MEw4MDUgNDgwTDgwNSA0MDRMNTk3IDQwNFpNNTk3IDU3OEw3ODIgNTc4TDc4MiA1MDNMNTk3IDUwM1pNNDI2IDc4MEw1NjggNzgwTDU2OCA0MDJMNDI2IDQwMlpNNTAgNjk0TDk1MiA2OTRMOTUyIDQ4NEw4MTggNDg0TDgxOCA2MDBMMTc4IDYwMEwxNzggNDg0TDUwIDQ4NFoiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTk2MCkiIGQ9Ik01OTEgODQ5TDczNCA4NDlMNzM0IDE1MUw1OTEgMTUxWk0yODAgNDY4TDg0MiA2OTBMODk4IDU2NEwzMzcgMzQwWk0zNzggNzQ0TDUyMiA3NDRMNTIyIDEyMFE1MjIgODkgNTI3IDc1UTUzMSA2MCA1NDcgNTZRNTYyIDUxIDU5MyA1MVE2MDIgNTEgNjIwIDUxUTYzNyA1MSA2NTkgNTFRNjgwIDUxIDcwMiA1MVE3MjQgNTEgNzQyIDUxUTc1OSA1MSA3NjggNTFRNzk3IDUxIDgxMiA2MVE4MjcgNzEgODM0IDEwMFE4NDEgMTI5IDg0NSAxODRRODcxIDE2OCA5MTAgMTUyUTk0OCAxMzUgOTc4IDEyOVE5NjkgNTEgOTQ5IDVROTI5IC00MiA4OTAgLTYyUTg1MCAtODIgNzgyIC04MlE3NzEgLTgyIDc1MCAtODJRNzI5IC04MiA3MDQgLTgyUTY3OSAtODIgNjU1IC04MlE2MzAgLTgyIDYxMCAtODJRNTkwIC04MiA1NzkgLTgyUTUwMCAtODIgNDU3IC02NFE0MTMgLTQ3IDM5NiAtMlEzNzggNDIgMzc4IDEyMVpNODA1IDY3MEw3OTggNjcwTDgyMSA2ODVMODQ3IDcwM0w5NDkgNjY1TDk0NCA2NDNROTQ0IDU1NyA5NDMgNDkzUTk0MiA0MjkgOTQxIDM4NlE5NDAgMzQzIDkzOCAzMjFROTM2IDI4MSA5MjMgMjU3UTkwOSAyMzIgODgzIDIxOFE4NTggMjA1IDgyNCAyMDJRNzkwIDE5OCA3NjAgMTk4UTc1OCAyMzAgNzUwIDI3MVE3NDEgMzExIDcyOSAzMzVRNzQzIDMzNCA3NTkgMzM0UTc3NCAzMzMgNzgyIDMzM1E3OTAgMzMzIDc5NSAzMzdRODAwIDM0MCA4MDIgMzUyUTgwMyAzNjEgODA0IDM5NFE4MDQgNDI2IDgwNSA0OTNRODA1IDU1OSA4MDUgNjcwWk04NSA3MzdMMTY1IDg0NVExOTUgODM0IDIyOSA4MTlRMjYyIDgwMyAyOTMgNzg2UTMyNCA3NjggMzQ0IDc1MUwyNTggNjMyUTI0MSA2NDkgMjEyIDY2OVExODIgNjg4IDE0OSA3MDZRMTE1IDcyNCA4NSA3MzdaTTI1IDQ1OUwxMDAgNTY5UTEzMCA1NTkgMTY0IDU0NFExOTcgNTI5IDIyOCA1MTNRMjU5IDQ5NiAyNzkgNDgwTDE5OSAzNjBRMTgxIDM3NiAxNTIgMzk0UTEyMiA0MTIgODkgNDMwUTU1IDQ0NyAyNSA0NTlaTTYxIDE0UTg1IDUyIDExNCAxMDNRMTQyIDE1MyAxNzIgMjExUTIwMiAyNjggMjI5IDMyNkwzNDEgMjM1UTMxOCAxODMgMjkzIDEzMFEyNjggNzYgMjQyIDI0UTIxNiAtMjggMTg5IC03OFoiLz4KICAgIDwvZz4KICAgIDxwYXRoIGZpbGw9IiNmZmNhMzIiIGQ9Ik04ODAgMTAwNkgxMTIyVjExMTJIODgwWiBNMTEzMyAxMDA2SDExNjBWMTExMkgxMTMzWiBNMTE3MCAxMDA2SDExODZWMTExMkgxMTcwWiBNMTE5NiAxMDA2SDEyMDVWMTExMkgxMTk2WiIvPg0KICAgIDxnIGZpbGw9IiMwNzBlMzAiPgogICAgPGcgYXJpYS1sYWJlbD0i5Y2YM+W9oiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODkzIDEwOTApIHNjYWxlKDAuMDgzIC0wLjA4NikiPg0KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCkiIGQ9Ik00MjMgNjEzTDU3MyA2MTNMNTczIC05NEw0MjMgLTk0Wk0yNzIgNDEwTDI3MiAzNjRMNzMxIDM2NEw3MzEgNDEwWk0yNzIgNTY1TDI3MiA1MTlMNzMxIDUxOUw3MzEgNTY1Wk0xMzAgNjgyTDg4MSA2ODJMODgxIDI0NkwxMzAgMjQ2Wk00NCAxOTZMOTU4IDE5Nkw5NTggNjJMNDQgNjJaTTEzMiA3OTdMMjU4IDg1M1EyODUgODIyIDMxNCA3ODNRMzQzIDc0MyAzNTggNzEzTDIyNCA2NTBRMjEyIDY4MCAxODUgNzIyUTE1OCA3NjMgMTMyIDc5N1pNMzczIDgxMUw1MDMgODYxUTUyOSA4MjcgNTU2IDc4NlE1ODIgNzQ1IDU5NSA3MTNMNDU2IDY1OFE0NDYgNjg5IDQyMiA3MzJRMzk4IDc3NSAzNzMgODExWk03NDIgODU2TDkwNSA4MTBRODcyIDc1OSA4MzkgNzEyUTgwNiA2NjUgNzgwIDYzM0w2NTAgNjc2UTY2NyA3MDEgNjg1IDczMlE3MDIgNzYzIDcxNyA3OTZRNzMyIDgyOCA3NDIgODU2WiIvPgogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDAwKSIgZD0iTTI3OSAtMTRRMjIwIC0xNCAxNzMgLTFRMTI1IDEyIDg4IDM2UTUxIDU5IDI0IDkwTDEwNiAyMDJRMTQwIDE3MSAxNzkgMTUxUTIxOCAxMzAgMjYxIDEzMFEyOTYgMTMwIDMyMiAxNDBRMzQ3IDE0OSAzNjEgMTY4UTM3NSAxODcgMzc1IDIxNVEzNzUgMjQ3IDM2MCAyNzBRMzQ1IDI5MyAzMDQgMzA1UTI2MyAzMTcgMTg1IDMxN0wxODUgNDQzUTI0OSA0NDMgMjg1IDQ1NVEzMjEgNDY3IDMzNyA0ODlRMzUyIDUxMSAzNTIgNTQwUTM1MiA1NzggMzMwIDU5OVEzMDggNjE5IDI2NyA2MTlRMjMwIDYxOSAxOTkgNjAzUTE2OCA1ODcgMTM0IDU1N0w0NCA2NjZROTYgNzEwIDE1MyA3MzRRMjA5IDc1OCAyNzUgNzU4UTM1MiA3NTggNDEwIDczNVE0NjcgNzExIDQ5OSA2NjZRNTMwIDYyMCA1MzAgNTUzUTUzMCA0OTggNTAwIDQ1NlE0NzAgNDEzIDQxMSAzODlMNDExIDM4NFE0NTIgMzcyIDQ4NSAzNDhRNTE3IDMyMyA1MzYgMjg3UTU1NCAyNTEgNTU0IDIwM1E1NTQgMTM0IDUxNiA4NlE0NzggMzcgNDE2IDEyUTM1MyAtMTQgMjc5IC0xNFoiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTYwOSkiIGQ9Ik00NiA3OThMNTc4IDc5OEw1NzggNjY0TDQ2IDY2NFpNMjcgNDcyTDU5MCA0NzJMNTkwIDMzOEwyNyAzMzhaTTM1OCA3NjFMNTAwIDc2MUw1MDAgLTk0TDM1OCAtOTRaTTEzNCA3NjJMMjY5IDc2MkwyNjkgNDE3UTI2OSAzMjQgMjYwIDIzMVEyNTAgMTM3IDIxOCA1MlExODUgLTM0IDExNyAtMTA0UTEwNiAtODkgODcgLTY5UTY4IC01MCA0OCAtMzJRMjcgLTE0IDEwIC00UTY2IDU0IDkyIDEyM1ExMTggMTkyIDEyNiAyNjdRMTM0IDM0MiAxMzQgNDE4Wk04MDkgODQyTDk0NyA3ODZROTA5IDczNSA4NjMgNjg5UTgxNiA2NDIgNzY1IDYwM1E3MTMgNTY0IDY2MCA1MzNRNjQzIDU1NyA2MTUgNTg2UTU4NiA2MTUgNTU4IDYzNlE2MDQgNjU5IDY1MiA2OTJRNjk5IDcyNCA3NDEgNzYzUTc4MyA4MDIgODA5IDg0MlpNODI1IDU2Nkw5NTggNTExUTkyMCA0NTkgODc0IDQxMVE4MjcgMzYyIDc3NyAzMjFRNzI2IDI3OSA2NzUgMjQ2UTY1OCAyNjkgNjMwIDI5OFE2MDEgMzI3IDU3NCAzNDhRNjE5IDM3MyA2NjcgNDA4UTcxNCA0NDIgNzU2IDQ4M1E3OTggNTI0IDgyNSA1NjZaTTgzOSAzMDJMOTc4IDI0OVE5MzYgMTc0IDg4MSAxMTJRODI1IDQ5IDc2MCAtMlE2OTUgLTUzIDYyMyAtOTJRNjA3IC02NCA1NzkgLTMwUTU1MCAzIDUyMiAyNlE1ODYgNTUgNjQ2IDk2UTcwNiAxMzcgNzU3IDE4OVE4MDcgMjQxIDgzOSAzMDJaIi8+CiAgICA8L2c+CiAgICA8L2c+CiAgICA8cGF0aCBkPSJNMTY0IDExMjJIMTIwNSIgc3Ryb2tlPSIjZWZmMmY3IiBzdHJva2Utd2lkdGg9IjMiLz4KICAgIDxnIGZvbnQtc2l6ZT0iMjMiPgogICAgICA8dGV4dCB4PSIxNzUiIHk9IjExNTEiIGZvbnQtd2VpZ2h0PSJib2xkIj5MUjYgKEFNMykgIDEuNSBWICAg4oCiICAgU1VOQU1JICAgLyAgIFMtMDY8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjE3NSIgeT0iMTE4MCI+Q0FVVElPTiAgIEluc2VydCBjb3JyZWN0bHkgKCsv4oCTKS4gRG8gbm90IHJlY2hhcmdlLDwvdGV4dD4KICAgICAgPHRleHQgeD0iMTc1IiB5PSIxMjA5Ij5zaG9ydCBjaXJjdWl0IG9yIGRpc3Bvc2Ugb2YgaW4gZmlyZS4gS2VlcCBhd2F5IGZyb20gY2hpbGRyZW4uPC90ZXh0PgogICAgPC9nPgogICAgPHBhdGggZD0iTTkzMyAxMTMySDEyMDVWMTIxNUg5MzNaIi8+CiAgICA8cmVjdCBmaWxsPSJ1cmwoI2JhcnMpIiB4PSI5NDQiIHk9IjExMzgiIHdpZHRoPSIyNTAiIGhlaWdodD0iNDgiLz4KICAgIDx0ZXh0IHg9Ijk1MCIgeT0iMTIwOCIgZm9udC1zaXplPSIyMiIgbGV0dGVyLXNwYWNpbmc9IjQiIGZpbGw9IiMwODBlMzIiPjAgMDEyNTQ2IDA5OTM1PC90ZXh0Pg0KICA8L2c+DQogIDxwYXRoIGZpbGw9IiNjY2QwZGMiIGQ9Ik0xMjE4IDBIMTI1NFYxMjU0SDEyMThaIi8+DQo8L3N2Zz4NCg==",Lg=`
  varying vec3 vN, vPos, vEye, vLocalEye, vLocalNormal;
  void main(){
    vLocalNormal=normal;vN=normalMatrix*normal;vPos=position;
    vec4 p=modelViewMatrix*vec4(position,1.);
    vEye=-p.xyz;
    // Props have uniform world scale. Project the eye into the mould frame.
    vLocalEye=vEye*mat3(modelViewMatrix);
    gl_Position=projectionMatrix*p;
  }
`,Ug=`
  varying vec3 vN,vPos,vEye;
  uniform float uReveal,uFlare,uRead,uBrowse;
  uniform vec2 uDrift;
  float hash(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
    a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
  }
  float power(){
    return (.12+.88*uReveal+.25*uFlare)*(1.-.25*uRead*(1.-uBrowse));
  }
`;function Og(){const n=document.createElement("canvas");n.width=1024,n.height=1344;const e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,1024,1344),e.translate(512,672);let t=3917;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,a=()=>i()+i()+i()-1.5;e.lineCap="round",e.globalCompositeOperation="lighter";function s(r,c,l,f,u,d,p){e.save(),e.translate(r,c),e.rotate(l);for(let g=0;g<f;g++){const S=a()*d*.56,h=a()*u,m=d*(.045+.73*i()**2),E=a()*.19+p*S/d,A=p*m*m/(2*d)+a()*m*.02,C=.06+i()**4*.42,N=.46+i()**2*.94;for(const y of[1,-1]){const R=h+y*N*.41;e.strokeStyle=y>0?"#ff0000":"#00ff00",e.lineWidth=N,e.globalAlpha=C,e.beginPath(),e.moveTo(S,R),e.quadraticCurveTo(S+m*.5,R+m*E*.5,S+m,R+m*E+A),e.stroke()}}e.restore()}s(-135,340,-.26,430,193,225,.35),s(237,332,.75,245,160,140,-.42),s(330,487,-.48,155,89,148,.75),s(83,-305,.31,305,195,184,-.38),s(420,-340,1.46,173,67,101,.28);for(const r of[-1,1]){s(-295,r*491,.27,154,134,135,.52);for(let c=0;c<19;c++)s(822*(i()-.5),r*(86+475*i()),i()*Math.PI,10+i()*25,19+i()*45,27+i()*87,a()*.68)}const o=new zn(n);return o.flipY=!1,o}const Fg=`
  ${fa}
  ${ol}
  varying vec3 vN,vPos,vEye,vLocalEye,vLocalNormal;
  uniform sampler2D uWearMap;
  uniform float uMatGap;
  float lobe(float d,float width){float x=d/width;return exp2(-x*x);}

  void main(){
    vec3 n=normalize(vN),eye=normalize(vEye),r=reflect(-eye,n);
    vec3 normal=normalize(vLocalNormal),incident=-normalize(vLocalEye);
    float cosI=clamp(dot(n,eye),0.,1.);
    float fresnel=.039+.961*pow(1.-cosI,5.);
    vec2 p=vPos.xy,rel=vec2(p.x,abs(p.y)-.58);
    float lid=step(0.,p.y),z=vPos.z;
    vec2 edge=abs(rel)-vec2(.448,.504);
    float inset=.052-length(max(edge,0.))-min(max(edge.x,edge.y),0.);
    float hinge=1.-smoothstep(.021,.025,abs(p.y));
    float clasp=smoothstep(1.132,1.139,abs(p.y));
    float side=length(normal.xy);
    float rib=smoothstep(.031,.042,inset)*smoothstep(.012,.018,z);
    float floorFace=(1.-smoothstep(.012,.021,z))*smoothstep(.72,.98,normal.z);
    float lip=smoothstep(.135,.148,z)*(1.-max(rib,hinge));
    float rail=smoothstep(.498,.505,abs(p.x));
    float fit=max(max(clasp,hinge),rail);

    // The same two anchors that place the shadow define the local-to-mat
    // transform. Follow the transmitted eye ray through the plastic, then
    // resume the air ray at a parallel exit. Bound travel by the face height.
    vec2 axis=uCorner-uClasp.xy;
    float scale=length(axis)/.48;
    vec2 x=normalize(axis);
    mat2 basis=mat2(x,vec2(-x.y,x.x));
    vec2 at=uClasp.xy+basis*vec2(p.x,p.y+1.136)*scale;
    vec3 t=refract(incident,normal,1./1.49);
    float gauge=mix(.012,.021,side*(1.-rib));
    float travel=min(gauge/max(.64,-dot(t,normal)),z/max(.04,-t.z));
    vec2 offset=(t.xy-t.z*incident.xy/incident.z)*travel;
    vec2 hit=at+scale*(basis*(incident.xy*(z+uMatGap)/-incident.z+offset));
    vec2 ray=matRay(hit);
    float beam=sunlight(ray,.21);
    float shade=trayShade(hit);
    float grid=gridAt(hit*29.+vec2(.5,.24));
    float grain=hash(floor(p*vec2(640.,566.)))-.5;
    vec2 cuts=texture2D(uWearMap,p*vec2(1.,.439)+.5).rg;
    float wear=max(0.,cuts.r-.2*cuts.g)*(1.-side);
    #ifdef BATTERY_VIEW
    float height=z*scale+uLift;
    float direct=benchLight(vec3(at,height));
    float hot=mix(beam,direct,.79);
    #else
    float hot=beam*(1.-.75*shade);
    #endif
    vec3 key=vec3(1.,.69,.37),sky=vec3(.57,.78,.89);

    // Catch a broad window on the slightly frosted lid and thin streaks
    // on the moulded bevels. The opposite wall reflects the dark room.
    #ifdef BATTERY_VIEW
    vec2 pane=at+r.xy/max(.35,r.z)*(.92-height)+vec2(.25,-.08);
    #else
    vec2 pane=r.xy+vec2(.448,-.094)+p*vec2(.105,.17)+uDrift*2.;
    #endif
    float soft=lobe(pane.x+.23*pane.y,.195)*lobe(pane.y-.092,.165);
    float strip=lobe(pane.y+.32*pane.x-.128,.036)*lobe(pane.x,.24);
    float keyDot=max(0.,dot(r,normalize(vec3(-.62,.36,.70))));
    float glint=pow(keyDot,38.);
    float farStrip=lobe(r.y+.28*r.x-.26,.081)*smoothstep(-.64,.31,r.x);
    vec3 reflection=vec3(.009,.016,.024)+sky*(.15*soft+.31*farStrip)
                  +mix(sky,key,lid)*(.74*soft+.44*strip)
                  +key*glint*(.51+.95*hot);
    vec3 mat=vec3(.013,.041,.039)+vec3(.20,.122,.042)*hot;
    mat+=vec3(.085,.080,.050)*grid*(.62+.79*hot);
    mat*=.86+.24*grain;

    // Contact along the feet of the three dividers and the two scalloped
    // braces. Their shadows widen downstream, especially at intersections.
    float dy=rel.y-.267*clamp(floor(rel.y/.267+.5),-1.,1.);
    float dx=abs(rel.x)-.253;
    float peak=1.-smoothstep(.0,.102,min(abs(dy),abs(abs(rel.y)-.534)));
    float web=max(lobe(dy,.008),lobe(dx,.005+.004*peak));
    float castShade=max(lobe(dy+.018,.018),lobe(dx-sign(rel.x)*(.007+.019*peak),.012+.017*peak));
    float foot=lobe(inset-.03,.033);
    float contact=clamp(.68*web+.23*castShade+.40*foot,0.,1.)*floorFace;
    float inside=(1.-floorFace)*smoothstep(.01,.062,z);
    float thickness=clamp(.14+side*.39+fit*.28+inside*.2,0.,1.);
    float f=clamp(fresnel+.075*thickness+.063*wear,0.,1.);
    vec3 color=mat*mix(vec3(.80,1.,1.),vec3(.29,.36,.42),thickness);
    color+=sky*(.014+.022*thickness)+vec3(.015,.009,.003)*lid;
    color+=reflection*(f+.055+.31*floorFace);
    color+=key*(.14+.34*hot)*wear+vec3(.008*grain);
    float opacity=.18+.26*soft+.27*wear+.52*thickness+.22*f;
    color*=1.-.88*contact;
    opacity+=contact*.46;

    // Light through the sloping wall gathers just inside its curved foot.
    // Derivative coverage keeps the narrow peak stable on small displays.
    float px=clamp(fwidth(inset),.001,.012);
    float returnLight=lobe(inset-.019,max(.004,px))*(1.-rib);
    float right=smoothstep(.24,.46,rel.x);
    #ifdef BATTERY_VIEW
    float kick=direct*right;
    float pool=direct*right*lobe(inset-.04,.078);
    #else
    float kick=right*lobe(rel.y+.4,.16);
    // Catch the upstream beam where the curved wall turns into the tray.
    // The taper gathers it into a narrow return and a softer spill.
    float incoming=sunlight(ray-vec2(.064,.089)/uClasp.z,.74);
    float pool=(1.-lid)*lobe(rel.x-.414,.112)*lobe(rel.y+.42,.19)*(.62+.76*incoming);
    #endif
    float caustic=lobe(inset-.038,max(.005,px))*.32+lobe(inset-.042,.032)*.077;
    color+=floorFace*caustic*mix(sky,key,.65+.32*hot)*(.24+kick+.53*hot);
    color+=sky*floorFace*(.038+.064*lobe(inset-.064,.084))*(1.-contact);
    color+=pool*(sky*.16+key*lobe(inset-.042,max(.006,px))*.58)*(1.-rib);
    opacity+=floorFace*(.08+.22*right*foot);
    float turn=lobe(abs(p.x)-.443,.092);
    float rake=smoothstep(-.5,.63,dot(n.xy,vec2(-.87,.49)));
    color+=mix(sky,key,hot)*(.16+.47*rake+.26*kick)*returnLight;
    float flash=lobe(normal.z-.71,.22)*(.53+.47*abs(normal.x));
    float rim=lip*(.35+.65*rake)+flash*(1.-rib);
    color+=(.098+.26*hot+.17*kick)*rim*mix(sky,key,.14+.7*hot);
    color+=inside*sky*.026;
    opacity+=.26*rim;
    color+=lip*(.06+.63*pow(max(0.,dot(n,normalize(vec3(-.45,.38,.81)))),13.)+.14*turn)
                *mix(sky,key,.25+.69*hot);
    float arch=smoothstep(.10,.45,normal.z)*lobe(dx,.011);
    float crest=smoothstep(.068,.081,z)*smoothstep(.38,.92,normal.z)*(1.-arch);
    // The arch is tessellated in 24 chords. Recover the circular normal
    // from the mould radius for the reflection rather than lighting each chord.
    float lane=clamp(floor(rel.y/.267)+.5,-1.5,1.5);
    vec2 curve=normalize(vec2(lane*.267-rel.y,max(.0001,.15-z)));
    float arcLight=lobe(curve.x-.19,.135)*smoothstep(.14,.6,curve.y);
    float crestSpot=lobe(dy-.002,max(.005,fwidth(dy)))*crest;
    vec3 resin=mat*.38+vec3(.018,.028,.034)+reflection*(.086+f*.41);
    resin+=mix(sky,key,.34+.6*hot)*(.095*crest+.145*crestSpot+.17*glint+.38*arch*glint+.035);
    resin*=1.-.76*arch*(1.-glint);
    resin+=key*(.96*arcLight*arch)+sky*.026*(1.-glint);
    color=mix(color,resin,rib);
    opacity=mix(opacity,.39+.15*crest+.23*arch+.14*f,rib);
    float roll=lobe(p.y-.010,.003);
    float knuckle=hinge*lobe(abs(fract(p.x/.18)-.5)-.01,.024);
    vec3 fitting=mat*.64+reflection*.16+sky*(.043+.055*rake)+key*(.32*glint+.55*roll);
    fitting+=key*(.18*lip+.23*clasp*side+.082*rail)*(.55+.45*rake);
    fitting+=sky*(.079*hinge+.098*flash+.092*clasp+.074*rail);
    fitting+=rail*(sky*.28+key*.34*pool)*lobe(z-.107,.006);
    fitting+=vec3(.53,.43,.33)*hinge*lobe(p.y+.012,.003);
    color=mix(color,fitting*(1.-.76*knuckle),fit);
    opacity=mix(opacity,.39+.27*side+.2*roll+.14*f,fit);
    color+=vec3(.36,.33,.30)*wear*(.23+soft+.62*hot);
    #ifdef BATTERY_VIEW
    color*=vec3(.45,.55,.66)+vec3(1.42,.94,.47)*direct;
    color+=key*direct*(.37*rim+.29*crestSpot+.46*glint);
    #endif
    float power=(.12+.88*uReveal+.25*uFlare)*(1.-.25*uRead*(1.-uBrowse));
    gl_FragColor=vec4(max(vec3(0.),color)*power,clamp(opacity,.12,.91));
    #include <colorspace_fragment>
  }
`,kg=`
  ${Ug}
  uniform vec2 uHalf;
  uniform float uClear;
  float rounded(vec2 p,vec2 extent,float r){
    vec2 d=abs(p)-extent+r;return min(max(d.x,d.y),0.)+length(max(d,0.))-r;
  }
  void main(){
    vec2 p=vPos.xy;
    float r=mix(.010,.02,uClear);
    float penumbra=1.-smoothstep(-.016,.042,rounded(p-vec2(.026,-.022),uHalf,r));
    float tight=1.-smoothstep(-.009,.014,rounded(p-vec2(.008,-.006),uHalf,r));
    float strength=.59*tight+.48*penumbra;
    vec3 c=vec3(.002,.004,.006);
    if(uClear>.5){
      vec2 q=p-vec2(.006,-.004);
      q.y=abs(q.y)-uHalf.x*1.16;
      float d=rounded(q,uHalf*vec2(.994,.489),.014);
      float catchDist=rounded(p+vec2(0.,uHalf.y+.004),vec2(.032,.009),.006);
      strength=.08*penumbra+.32*(1.-smoothstep(.0,.017,abs(d)))+
               .25*(1.-smoothstep(-.003,.009,catchDist));
    }
    gl_FragColor=vec4(c,clamp(strength,0.,.96));
    #include <colorspace_fragment>
  }
`;function ar(n,e,t){const i=new Et({map:e,metalness:.32,roughness:.34});return i.onBeforeCompile=a=>{a.uniforms.phase={value:n},a.uniforms.turn={value:t},a.vertexShader=`varying vec3 vCell;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCell=position;`),a.fragmentShader=`uniform float phase,turn;varying vec3 vCell;
`+a.fragmentShader.replace("#include <map_fragment>",`
      float a=atan(vCell.x,vCell.z),y=vCell.y+.5;
      vec2 uv=vec2(a*.14,y);
      vec2 scratch=uv*vec2(561.,181.)+phase;
      float n=fract(sin(dot(floor(scratch),vec2(16.1,84.1)))*3456.);
      float grit=fract(sin(dot(floor(scratch*vec2(.13,.37)),vec2(26.71,91.6)))*1423.);
      float metal=max(1.-smoothstep(.037,.042,y),smoothstep(.917,.922,y));
      // Long axis is the horizontal axis of the unfolded vector sleeve.
      // The heat-shrink wrap ends at the crimp, leaving both terminals bare.
      vec2 labelUV=vec2(clamp((.919-y)/.878,0.,1.),1.-turn+a/6.2831853);
      vec3 ink=texture2D(map,labelUV).rgb;
      float foil=smoothstep(.24,.61,ink.r)*(1.-smoothstep(.07,.4,ink.b));
      float seam=1.-smoothstep(.0,.003,abs(fract(labelUV.y+.5)-.5));
      float line=fract(sin(dot(floor(scratch*vec2(.55,.09)),vec2(31.1,6.9)))*5311.);
      float chip=smoothstep(.91,.995,n)*smoothstep(.941,.99,grit);
      chip+=smoothstep(.977,.998,line)*(.19+.43*n)*step(.35,grit);
      chip+=.42*step(.95,grit)*smoothstep(.39,.46,abs(y-.49))*n;
      vec3 coat=mix(ink,vec3(.48,.33,.18),min(1.,chip));
      coat*=(.96+.08*n)*(1.-.23*seam);
      float roll=1.-smoothstep(.001,.006,abs(y-.049));
      float neck=1.-smoothstep(.002,.009,abs(y-.903));
      metal=max(metal,max(roll*.6,neck*.72));
      diffuseColor.rgb=mix(coat,vec3(.54,.51,.45),metal);
    `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=mix(.11+.36*foil,.91,metal);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.28+.07*n+.17*chip-.054*foil,.235,metal);`)},i}async function Bg(n){const[{scene:e},t]=await Promise.all([new cs().loadAsync(Oi("models/player-desk.glb")),new as().loadAsync(Pg)]);t.name="AA · Sunami Power",t.colorSpace=Wt,t.wrapT=$n,t.anisotropy=4,n.disposables.push(t);const i={cell:e.getObjectByName("Cell").geometry,protector:e.getObjectByName("Protector").geometry};e.traverse(y=>y.material?.dispose());const{backdrop:a,disposables:s}=n,o=new Lt;o.name="PlayerDesk",a.add(o);const r=a.material.uniforms,c=(y,R={})=>new vt({uniforms:{...r,...R},vertexShader:Lg,fragmentShader:y,transparent:!0,depthWrite:!1,toneMapped:!1}),l=(y,R,M,w)=>{const O=new Ve(R,M);return O.name=y,w.add(O),s.includes(R)||s.push(R),s.push(M),O},f=[],u=(y,R,M,w,O,T,I,V,W)=>{const L=new Lt;o.add(L),L.name=y,f.push({holder:L,x:R,y:M,angle:w}),L.rotation.z=w;const F=y==="Protector",B=c(kg,{uHalf:{value:new Qe(O/2,T/2)},uClear:{value:+F}}),$=l(y+"Shade",new Vt(O+.226,T+.193),B,L);$.renderOrder=-19;const te=l(y+"Body",I,V,L);te.position.z=F?.001:O/2,te.scale.setScalar(W),F&&(te.renderOrder=-16)},d=Og();s.push(d);const p=.288,g={value:0};u("Protector",-.802,.046,.143,p,p*2.272,i.protector,c(Fg,{uWearMap:{value:d},uMatGap:g}),p),u("CellA",.727,-.093,-.215,.073,.26,i.cell,ar(7,t,.272),.26),u("CellB",.684,-.352,Math.PI-.98,.073,.26,i.cell,ar(51,t,.891),.26);const S=new hd(new Q(.54,.54,.01),new Q(.599,.239,.01),new Q(.674,.168,.01),new Q(1.48,.132,.01)),h=new pd(S,44,.0075,12,!1),m=l("LinkLead",h,new Et({color:6841441,roughness:.61}),o),E=l("LeadShadow",h,new Zt({color:66563,opacity:.58,transparent:!0,depthWrite:!1}),o);E.renderOrder=-18;const A=f[0].holder,C=[[-.29,.235,-.27,.73],[.266,-.277,-.32,.74],[.39,-.271,Math.PI-.58,.76]],N=f.slice(1).map(({holder:y},R)=>{const M=y.children[1];return Ng(M,R,s),{holder:y,body:M,slot:null,roll:0}});n.batteryKit={box:A,cells:N},n.projectCase=()=>{const y=A.scale.x,R=y*p,M=Math.cos(A.rotation.z),w=Math.sin(A.rotation.z),O=A.position.x+1.136*R*w,T=A.position.y-1.136*R*M;r.uPixelWidth.value=1/(y*n.renderer.domElement.height),r.uClasp.value.set(O,T,1/y),r.uCorner.value.set(O+.48*R*M,T+.48*R*w)},n.placeDesk=(y,R)=>{const M=y<1.49,w=M?Math.min(.845,y*.86):1,O=Math.max(0,y/2-.9),T=y<=1&&It();for(const[I,{holder:V,x:W,y:L,angle:F}]of f.entries()){if(T){const B=Math.min(y,.56),[$,te,xe,Ce]=C[I];V.rotation.z=xe,V.scale.setScalar(B*Ce),V.position.set($*y,te,.001);continue}if(V.rotation.z=F,V.scale.setScalar(I===0?w*.94:w),M){const B=y<1.03,$=I===0?-.5*y-(B?-.017:.054)*w:.5*y+((I===1?-.145:-.188)+(B?0:.087))*w,te=I===0?B?.154:.106:(B?-.395:-.382)+(I===1?.253:.003)*w;V.position.set($,te,.001)}else{const B=Math.max(0,1.6-y);V.position.set(W+Math.sign(W)*(O*.55-B*(I===0?.49:.235)),L,.001)}}for(const{slot:I,roll:V,body:W,holder:L}of N){if(W.rotation.y=V,I===null)continue;const F=A.scale.x*p;L.scale.setScalar(F*ia/.26),L.position.set(0,na(I)*F,.001+F*rl-.0365*L.scale.x).applyQuaternion(A.quaternion).add(A.position),L.rotation.z=A.rotation.z+gi}g.value=(.001/R+.001+.001*A.scale.x)/(A.scale.x*p),n.projectCase(),m.position.x=M?y*.5-.856:O*.55,m.position.y=M?.07:0,E.position.set(m.position.x+.005,m.position.y-.008,-.009),o.scale.set(1/y,1,R),o.position.set(-r.uDrift.value.x/y,-r.uDrift.value.y,.001)}}const zg=`
  varying vec2 vUv;
  ${fa}
  ${ol}
  // Rounded plastic focuses a fan down to one bright point. The blue
  // and yellow folds separate on either side. Keep the waist pixel-sized.
  uniform float uPixelWidth;
  float spot(float x){return exp2(-x*x);}
  float fold(float along,float across,float size,float slope){
    float w=max(.64*uPixelWidth*slope,.00088+.079*abs(along));
    return spot(along/size)*(spot(across/w)+.13*spot(across/(w+.004)));
  }
  vec3 refracted(vec2 uv){
    vec2 a=(uv-uClasp.xy)*uClasp.z;
    vec2 b=(uv-uCorner)*uClasp.z;
    a=vec2(a.x-.041,-a.y-.027);
    b=vec2(b.x-.052,-b.y-.023);
    vec3 cyan=vec3(.002,.54,.74),yellow=vec3(.73,.46,.014);
    // Light from the catch has a short horizontal core and an oblique
    // spectrum curving back towards the same edge that produced it.
    float bend=a.x-.19*a.y-5.2*a.y*a.y;
    float axis=a.y-.48*a.x-1.8*a.x*a.x;
    vec3 split=mix(cyan,vec3(.24,.36,.034),smoothstep(-.004,.004,a.x+.22*a.y));
    vec3 light=split*fold(a.x,axis,.011,1.4);
    light+=vec3(.022,.118,.014)*spot(a.y/.004)*spot((a.x-.009)/.012);
    light+=vec3(.036,.29,.16)*fold(a.y,bend,.016,1.14);
    light+=vec3(.041,.108,.009)*spot((bend-.006)/.005)*spot(a.y/.032);
    light+=vec3(.001,.086,.155)*spot((bend+.001)/.0035)*spot((a.y-.012)/.018);
    light+=vec3(.033,.064,.004)*spot((axis+.027)/.005)*spot((a.x+.013)/.043);
    light+=vec3(.01,.077,.072)*spot((axis-.001)/.005)*spot((a.x+.022)/.021);
    // Lower corner projects a long fan and a much weaker return. Its
    // amber tip is displaced along the window beam, away from the case.
    float curve=b.y-.64*b.x-3.2*b.x*b.x;
    float glint=fold(b.x,curve,.014,1.52);
    light+=mix(cyan,yellow,smoothstep(-.003,.006,b.x))*glint*1.29;
    // The curved foot scatters a second, weaker lobe above the focus.
    float fan=spot((b.x-.40*b.y+.003)/(.0022+.14*abs(b.y)));
    light+=vec3(.003,.112,.143)*fan*spot((b.y+.008)/.014);
    light+=vec3(.011,.060,.046)*spot((curve+.009)/.011)*spot((b.x+.008)/.029);
    light+=vec3(.06,.28,.013)*glint*spot(b.x/.005);
    light+=vec3(.105,.055,.004)*spot((curve+.001)/(.004+.12*abs(b.x)))*spot((b.x-.017)/.025);
    light+=vec3(.003,.10,.095)*spot(curve/.007)*spot((b.x+.016)/.019);
    float returnRay=b.y-.29*b.x+.018-1.1*b.x*b.x;
    light+=vec3(.022,.131,.087)*spot(returnRay/.004)*spot((b.x-.003)/.026);
    light+=vec3(.009,.097,.078)*spot((returnRay+.001)/.0015)*spot((b.x-.008)/.008);
    light+=vec3(.016,.046,.003)*spot((returnRay+.005)/.007)*spot(b.x/.061);
    return light;
  }
  void main(){
    vec2 p=(vUv-.5)*vec2(uRatio,1.);
    vec2 uv=p+uDrift;
    vec2 ray=matRay(uv);
    float sand=hash(floor(uv*1096.));
    // The mesh handles sight-line refraction. Only light deposited on
    // the mat and the broad transmitted shadow belong in this pass.
    vec3 gathered=vec3(0.);
    float cover=0.;
    if(uClasp.z>0.){
      vec2 q=(uv-uClasp.xy)*uClasp.z;
      if(abs(q.x)<.39 && abs(q.y-.31)<.44){
        // uClasp is the centre of the free edge. The vector to the corner
        // defines both direction and scale, independent of viewport size.
        vec2 axis=(uCorner-uClasp.xy)*uClasp.z;
        float width=length(axis)/.48;
        vec2 across=normalize(axis),up=vec2(-across.y,across.x);
        vec2 local=vec2(dot(q,across),dot(q,up)-1.136*width);
        vec2 rel=local-vec2(0.,sign(local.y)*.58*width);
        vec2 edge=abs(rel)-width*vec2(.448,.504);
        float radius=.045*width;
        float sd=length(max(edge,0.))+min(max(edge.x,edge.y),0.)-radius;
        cover=1.-smoothstep(-.003,.002,sd);
        // The mat receives spill outside the wall. The reflected window
        // inside each shell is evaluated in the clear plastic shader.
        float flank=smoothstep(.084,.131,rel.x);
        #ifdef BATTERY_VIEW
        float incident=benchLight(vec3(uv,.04/uClasp.z));
        float lens=spot((sd-.006)/.004)+.45*spot((sd+.011)/.007);
        gathered=vec3(.32,.19,.07)*lens*incident*(.36+.64*flank);
        #else
        float tray=1.-step(0.,local.y);
        gathered+=vec3(.032,.143,.126)*spot((sd-.003)/.008)*spot((rel.y-.029)/.019)*flank*tray;
        gathered+=vec3(.005,.31,.26)*spot((sd+.001)/.004)*spot((rel.y-.014)/.022)*flank;
        #endif
      }
    }
    vec2 m=uv*29.+vec2(.5,.24);
    float bound=uv.y+.436;
    float n=noise(uv*vec2(19.,25.));
    vec3 base=vec3(.012,.045,.041)*(.76+.34*n);
    float grid=gridAt(m);
    // Faded tick marks along the lower binding of the cutting mat.
    float ticks=(1.-smoothstep(.00025,.0011,abs(fract(m.x*4.+.5)-.5)/116.))
      *step(.009,bound)*(1.-smoothstep(.017,.018,bound-.006*step(.92,fract(m.x+.96))));
    base+=vec3(.057,.055,.031)*(grid+.69*ticks+slit(bound-.009,.0006,.0004))*(.38+.62*sand);
    float grainY=uv.y+.0022*sin(uv.x*12.+uv.y*103.)+.002*sin(uv.x*13.);
    float wood=noise(vec2(uv.x*4.,grainY*303.))+.46*noise(vec2(uv.x*6.,grainY*713.));
    vec3 oak=vec3(.116,.053,.024)*(.5+.57*wood+.16*sin(uv.y*77.)+.12*sand);
    oak*=.49+.51*smoothstep(.0,.024,abs(bound));
    if(bound<0.)base=oak;
    else if(bound<.005)base*=.37+.83*smoothstep(.002,.005,bound);
    base*=.78+.4*sand;

    vec2 d=p-uDevice.xy+vec2(-.036,.041);
    vec2 halfBox=max(vec2(.03),uDevice.zw);
    float taper=pow(min(abs(d.x/halfBox.x),1.),2.);
    vec2 r=vec2(.19,.14)*min(1.,halfBox.y*3.);
    vec2 dist=abs(d)-halfBox+r+vec2(0.,taper*halfBox.y*.21);
    float edge=length(max(dist/r,0.))-1.;
    float shadow=mix(.075,1.,smoothstep(-.42,.61+uBrowse*.4,edge));
    float light=1.-smoothstep(.06,1.23,length(ray));
    float beam=sunlight(ray,0.);
    vec3 lamp=vec3(.47,.58,.69)+vec3(1.25,.63,.23)*light+vec3(7.6,3.19,.96)*beam;
    vec3 col=base*lamp+vec3(.152,.064,.014)*beam;
    float sideLight=1.-smoothstep(.14,.40,ray.x);
    col*=mix(vec3(1.),vec3(.94,.82,.62),sideLight*beam);
    col+=vec3(.064,.039,.017)*grid*sideLight*(.24+beam)*(.18+1.2*sand);
    if(uClasp.z>0.){
      #ifdef BATTERY_VIEW
      float nearMat=1.-smoothstep(.0,.10,uLift);
      col*=mix(vec3(1.),vec3(.82,.92,.95),cover*nearMat);
      col*=1.-(.10+.37*beam)*trayShade(uv-sunSlope*uLift);
      col+=gathered*(.7+.3*sand)*nearMat;
      #else
      vec2 delta=(uv-uClasp.xy)*uClasp.z;
      float shade=trayShade(uv);
      float fleckLight=spot((delta.y+.083+.63*delta.x)/.028);
      col=mix(col,base*vec3(.72,.91,1.04),shade*(.63+.34*cover));
      col=mix(col,col*vec3(.86,.94,1.02)+vec3(.001,.006,.009),cover);
      col+=vec3(.14,.089,.012)*fleckLight*(.22+grid)*spot((delta.x-.108)/.104);
      col+=vec3(.037,.031,.003)*spot((delta.y+.10)/.074)*spot((delta.x-.068)/.073)*(1.-cover);
      float penumbra=spot((delta.y-.064+.28*delta.x)/.020);
      col+=vec3(.15,.070,.014)*penumbra*(1.-cover)*spot((delta.x-.09)/.126)*(.83+.35*sand);
      col+=gathered*(.21+.65*beam)*(.80+.33*sand);
      // Warm rays escaping beyond the foot of the case.
      float spill=spot((delta.y+.154+.78*delta.x)/.014)*spot((delta.x+.025)/.11);
      col+=vec3(.091,.056,.009)*spill*(1.-cover)*(.8+.32*sand);
      if(abs(delta.x-.103)<.209 && abs(delta.y+.085)<.171){
        vec3 gain=(.79+.29*sand+.36*grid)*vec3(.98,1.,.94);
        // Catch light from the tray upstream, before it falls into shadow.
        float incident=sunlight(ray-vec2(.064,.089)/uClasp.z,.74);
        col+=refracted(uv)*vec3(.86,.66,.56)*gain*(.29+.96*incident)*uReveal;
      }
      #endif
    }
    col*=shadow*(.13+.87*uReveal+.51*uFlare);
    col*=.43+.57*smoothstep(.333,.39,.8-p.y);
    col*=1.-.23*uRead*(1.-uBrowse);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
  }`,Gg=`
  varying vec2 vUv;
  ${fa}
  float dust(vec2 p,float count,float radius,float depth){
    vec2 q=p*count+depth*vec2(8.12,3.61)+uTime*vec2(-.042,.061)*depth;
    vec2 id=floor(q);
    float seed=hash(id);
    vec2 center=.2+.6*vec2(hash(id+43.71),hash(id+12.5));
    center+=.099*vec2(cos(uTime*.39+seed*40.),sin(uTime*.28+seed*50.));
    float size=radius*(.5+seed);
    float dist=length(fract(q)-center)/size;
    float spot=1.-smoothstep(.15,1.,dist);
    return spot*(.28+.72*smoothstep(.38,.96,seed))*(.67+.33*sin(43.*seed+.85*uTime));
  }
  void main(){
    vec2 p=matRay((vUv-.5)*vec2(uRatio,1.)+uDrift);
    float dx=min(.95,uRatio*.49);
    if (p.x>dx) discard;
    float fade=(1.-smoothstep(.42*dx,dx,p.x))*smoothstep(.12,.25,p.y);
    fade*=uReveal*(1.-.65*uRead)*(1.-.41*uBrowse);
    if(uClasp.z>0.)fade*=1.-.64*trayShade((vUv-.5)*vec2(uRatio,1.)+uDrift);
    float beam=.58*sunlight(p,.42)+.42*sunlight(p+vec2(.037,-.013),1.);
    float halo=1.-smoothstep(.04,.99,length(p-vec2(-.07,.12)));
    float cloud=noise(p*vec2(6.,9.)+vec2(-.066,.015)*uTime);
    float density=(.110*halo+beam*(.208+.14*cloud))*(1.+.37*uFlare);
    vec2 near=p+uDrift*1.8;
    float specks=.82*dust(near,15.,.034,1.65)+.91*dust(p,23.,.041,1.)+.39*dust(near,8.,.044,2.5);
    float sparkle=specks*(.68*halo+1.51*beam);
    vec3 glow=mix(vec3(1.,.63,.26),vec3(1.,.852,.52),smoothstep(.0,.61,density+sparkle));
    gl_FragColor=vec4(glow,min(.96,(density+sparkle)*fade));
  }`;function Hg(n){const e=new Vt(1,1),t={uPixelWidth:{value:0},uClasp:{value:new Q},uCorner:{value:new Qe},uDrift:{value:new Qe},uDevice:{value:new yt},uRatio:{value:1},uReveal:{value:0},uFlare:{value:0},uRead:{value:0},uBrowse:{value:0},uTime:{value:0}},i=(c,l,f)=>{const u=new vt({uniforms:t,depthWrite:!1,depthTest:!f,toneMapped:!1,transparent:f,vertexShader:`varying vec2 vUv;
        void main(){
          vUv=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:l}),d=new Ve(e,u);return d.name=c,d.renderOrder=f?1e3:-20,n.scene.add(d),n.disposables.push(u),d},a=n.backdrop=i("DraftingMat",zg,!1);a.position.z=-5;const s=new Zt({color:0,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),o=n.deskShade=new Ve(e,s);o.name="DeskShade",o.position.z=1.6,o.renderOrder=-10,o.visible=!1,a.add(o),n.disposables.push(s);const r=i("WindowLight",Gg,!0);a.add(r),n.disposables.push(e),n.ready=new URLSearchParams(location.search).get("props")==="off"?Promise.resolve():Bg(n).catch(c=>console.warn("Desk props unavailable",c))}const La={title:[.041,.026,.011],about:[.031,.012,.016],research:[.007,.018,.031],works:[.035,.009,.006],cv:[.024,.029,.016],contact:[.004,.021,.023]};class Vg{constructor(e,t,i){this.renderer=e,this.scene=t,this.palette=i?.palette||{},this.archiveEnabled=!0,this.backgroundDim=i?.zzzArchiveFilter?.backgroundDim??.34,this.disposables=[],this._buildBackdrop(),this._buildLights(),this._buildEnvironmentMap()}_buildBackdrop(){Hg(this)}update(e,t){const{camera:i,phase:a,state:s,bootElapsedMs:o,reducedMotion:r}=e,c=s==="boot",l=s==="reading",f=this.backdrop,u=f.material.uniforms,d=e.shellMaterials.finish.uniforms,p=!r&&Kt.drift,g=d.uPointer.value,S=c?Hi(0,1900,o):1,h=c?Mo(o,Pt.wake+2550,156):0,m=e.transitionState,E=m&&(m.mode==="shutter220"||m.mode==="insert_ritual")?Mo(m.elapsedMs??performance.now()-m.startWallMs,m.mode==="shutter220"?95:m.flipMs+m.dropMs,105):0,A=h+.6*E,C=r?1:1-Math.exp(-t*7);u.uRead.value+=(+l-u.uRead.value)*C;const N=e.shelf.browseActive||s==="transition";u.uBrowse.value+=(Number(N)-u.uBrowse.value)*C;const y=this.archiveEnabled?this.backgroundDim*u.uBrowse.value:0;this.deskShade.visible=y>1/512,this.deskShade.material.opacity=y,u.uTime.value=p?e._elapsedSec:0,u.uFlare.value=h,u.uReveal.value=S;const R=e.consoleRig.root,M=2*Math.tan(i.fov*Math.PI/360),w=(i.position.z-f.position.z)*M,O=Math.max(.1,i.position.z-R.position.z)*M;f.scale.set(w*i.aspect,w,1),u.uRatio.value=i.aspect;const T=R.scale.x/O;u.uDevice.value.set(R.position.x/O,R.position.y/O,.717*T,.4*T*Math.max(.46,Math.cos(R.rotation.x))),u.uDrift.value.set(p?.007*g.x:0,(p?.006*g.y:0)+.027*(1-S)),this.placeDesk?.(i.aspect,w);const I=c?.09+.91*Hi(25,Kt.approach?1530:1020,o):1;d.uSun.value.set(I,A,c?Hi(1260,2270,o):1,1-.69*u.uRead.value);const W=s==="reading"&&(e.activeSectionId==="works"||e.activeSectionId?.startsWith("work/"))?e.workSpill||La.works:La[e.activeSectionId]||La.title,L=d.uPanelLight.value,F=Kt.bloom&&d.uLamp.value>0?(c?Hi(Pt.wake,Pt.wake+200,o):1)+A:0;L.x+=(W[0]*F-L.x)*C,L.y+=(W[1]*F-L.y)*C,L.z+=(W[2]*F-L.z)*C;const{key:B,fill:$,rim:te,topSlot:xe,hemi:Ce,bounce:Se}=this.lights;B.intensity=1.65*I+2.4*A,$.intensity=1.19*I,te.intensity=2.2+2*A,xe.intensity=.84*I+.62*u.uBrowse.value,Ce.intensity=1.08*I,Se.intensity=.69*I;const De=this.probeGain??1;this.scene.environmentIntensity=(.24+.76*I)*De,e.shelfScene.environmentIntensity=.68+.32*I,e.railLights.sKey.intensity=1.75*I+1.4*A,e.railLights.sHemi.intensity=.32+1.13*I}_buildLights(){const e=new Or("#E6ECFA","#202636",1.12);this.scene.add(e);const t=new Ln("#ffd7a2",1.85);t.position.set(-4.2,1.35,3.6),this.scene.add(t);const i=new Ln("#a8d7ff",.92);i.position.set(3.4,1.2,3.2),this.scene.add(i);const a=new Ln("#9BB9FF",1.25);a.position.set(-2.2,2.8,-3.2),this.scene.add(a);const s=new Ln("#FFFDF5",.95);s.position.set(0,5.2,1.8),this.scene.add(s);const o=new Ln("#c6cdfc",.78);o.position.set(0,-3.6,2.8),this.scene.add(o),this.lights={hemi:e,key:t,fill:i,rim:a,topSlot:s,bounce:o}}_buildEnvironmentMap(){const e=new Ya(this.renderer),t=new Fi;t.background=new Ee("#232A3A");const i=new Vt(1,1),a=(r,c,l,f)=>{const u=new Zt({color:r,side:tn}),d=new Ve(i,u);return d.position.set(c[0],c[1],c[2]),d.rotation.set(l[0],l[1],l[2]),d.scale.set(f[0],f[1],1),t.add(d),u},s=[a("#FFFDF8",[3,3.2,2.4],[.4,-.8,0],[6.5,3.2]),a("#C4D6FF",[-3.4,1.8,1.4],[.2,1,0],[5.8,3.5]),a("#E2E6F2",[0,4.6,.2],[Math.PI/2,0,0],[8.5,5.5]),a("#3A4358",[0,-3.5,0],[-Math.PI/2,0,0],[9.5,9.5])],o=e.fromScene(t,.03);this.scene.environment=o.texture,this.envRenderTarget=o,i.dispose();for(const r of s)r.dispose();e.dispose()}setVisible(e){this.backdrop&&(this.backdrop.visible=e)}setShadowLayout(){}dispose(){this.envRenderTarget&&(this.envRenderTarget.dispose(),this.scene.environment=null);for(const e of this.disposables)e.dispose()}}function Wg(n){let e=-1/0,t=0;return{tap(i,a,s){const o=performance.now(),r=(o-e)/1e3;e=o,r>.8&&(t=0),t+=1+Math.max(0,1-r/.48);const c=Math.min(1,t/10);if(n(i,c,a),s(c===1?"secret":"hover"),c<1)return!1;if(t=0,e=-1/0,!a){const l=document.createElement("div");l.className="cell-flash",document.body.append(l),l.animate([{opacity:.45},{opacity:0}],{duration:330,easing:"ease-out"}).finished.then(()=>l.remove())}return!0}}}const Un=320;function Yg(n){const e=document.createElement("canvas");e.width=e.height=Un;const t=e.getContext("2d");t.translate(Un/2,Un/2),t.lineCap="round",t.globalCompositeOperation="lighter";const i=new zn(e);i.colorSpace=Wt,i.generateMipmaps=!1,i.minFilter=Ct;const a=new md(new gd({map:i,blending:Ui,depthWrite:!1,toneMapped:!1}));return a.name="Terminal sparks",a.renderOrder=-11,a.visible=!1,n.add(a),{g:t,sprite:a,bursts:[]}}function Xg(n,e){const t=120+Math.round(170*n),i=Array.from({length:4+Math.round(16*n)},(a,s)=>{const o=s*2.4+Math.random()*.48,r=(.71+Math.random()*.54)*t;return{vx:r*Math.cos(o),vy:r*Math.sin(o),life:.19+Math.random()*.18}});return{w:t,power:n,bolts:i,still:e,start:performance.now()}}function jg(n,{w:e,power:t,bolts:i,still:a},s){const o=a?.085:Math.max(.04,s),r=e*.16*Math.exp(-o*10),c=n.createRadialGradient(0,0,0,0,0,r);c.addColorStop(0,"#e0ffff"),c.addColorStop(.2,"#618affc4"),c.addColorStop(1,"#127dff00"),n.fillStyle=c,n.fillRect(-r,-r,2*r,2*r);for(const[l,{vx:f,vy:u,life:d}]of i.entries()){if(o>d)continue;const p=1-(o/d)**2,g=l%3!==0,S=g?o*(1.48-1.72*o):.22*(.65+t*.35)*(.65+.35*p),h=new Path2D;for(let m=0;m<=6;m++){const E=g?S*(.63+.37*m/6):S*m/6,A=g||m===0?0:(Math.random()-.5)*10;h.lineTo(f*E+A,u*E+A+(g?e*.95*E*E:0))}n.strokeStyle=g?"#ff9e27":"#437dff",n.lineWidth=5,n.globalAlpha=p*.38,n.stroke(h),n.globalAlpha=p,n.lineWidth=1.25+t*.75,n.strokeStyle=g?"#ffe893":"#bbf9ff",n.stroke(h)}n.globalAlpha=1}class qg{constructor(e){this.stage=e,this.terminals=new Map,this.scale=new Q}emit(e,t,i){this.terminals.has(e)||this.terminals.set(e,Yg(this.stage.scene)),this.terminals.get(e).bursts.push(Xg(t,i)),this.stage.wake()}update(e){const{camera:t,canvas:i,studio:a}=this.stage;for(const[s,o]of this.terminals){const{sprite:r,g:c,bursts:l}=o;if(!l.length)continue;c.clearRect(-Un/2,-Un/2,Un,Un);for(let p=l.length-1;p>=0;p--){const g=l[p],S=(e-g.start)/1e3;S>(g.still?.185:.38)?l.splice(p,1):jg(c,g,S)}if(r.visible=l.length>0,!r.visible)continue;const f=a.batteryKit.cells[s].body;f.localToWorld(r.position.set(0,.49,0));const u=f.getWorldScale(this.scale).x*.155;r.position.lerp(t.position,u/t.position.distanceTo(r.position));const d=2*(t.position.z-r.position.z)*Math.tan(t.fov*Math.PI/360);r.scale.setScalar(Un*d/i.clientHeight),r.material.map.needsUpdate=!0}}dispose(){for(const{sprite:e}of this.terminals.values())e.removeFromParent(),e.material.map.dispose(),e.material.dispose();this.terminals.clear()}}function Zg(n,e){const t=n.clone();return t.defines={...n.defines,BATTERY_VIEW:1},t.customProgramCacheKey=()=>"bench-"+n.customProgramCacheKey(),t.onBeforeCompile=(i,a)=>{n.onBeforeCompile(i,a),Object.assign(i.uniforms,e),i.vertexShader=`varying vec3 vBench;
`+i.vertexShader.replace("#include <project_vertex>",`vBench=(modelMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>`),i.fragmentShader=fa+`
varying vec3 vBench;
`+i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=vec3(.65,.71,.79)+vec3(1.18,.76,.38)*benchLight(vBench);
#include <opaque_fragment>`)},t}function sr(n,e,t){return{x:Te(n.x,e.x,t),y:Te(n.y,e.y,t),z:Te(n.z,e.z,t),width:Te(n.width,e.width,t),angle:Te(n.angle,e.angle,t)}}function ll(n,e){const{x:t,y:i,z:a,width:s}=n;return{x:t,y:i+na(e)*s,z:a+rl*s,width:ia*s,angle:gi}}function Kg(n,e,t,i,a){const s=n>=.94,o=Math.min(1.46,n),r=s?Math.min(.396,.368*n):Math.min(.765*n,.33),c=Math.min(.678,.816*n),l=Math.min(.135*n,Math.max(0,.45*n-.516*c)),f=Math.min(.135,.434-.56*c),u=t?{x:Ft.clamp(a.x,-l,l),y:.58*c+Ft.clamp(a.y,-f,f),z:.315,width:c,angle:0}:{x:s?-.204*o:0,y:s?0:.215,z:.002,width:r,angle:0},d=e.map(({slot:p},g)=>i===g?{x:0,y:0,z:.62,width:Math.min(.755*n,.94),angle:gi}:p!==null?ll(u,p):{x:s?.214*o:g?-.022:.02,y:s?g?-.122:.098:g?-.382:-.239,z:.14*r*ia+.003,width:r*ia,angle:gi+(g?.096:-.079)});return[u,...d]}class Qg{constructor(e){const{batteryKit:t,disposables:i}=e,a=this.scene=new Fi;a.environment=e.scene.environment,a.environmentIntensity=.55;for(const l of Object.values(e.lights))a.add(l.clone());this.camera=new qn(2*Math.atan(1/10)*180/Math.PI,1,.01,15),this.camera.position.z=5,this.mat=e.backdrop.clone(!1),this.mat.position.z=0;const s=this.u=xr.clone(this.mat.material.uniforms);s.uLift={value:0},s.uMatGap={value:0},s.uDevice.value.set(-5,-5,.01,.01),s.uDrift.value.set(0,0),s.uReveal.value=1,s.uRead.value=0,s.uBrowse.value=0,s.uFlare.value=0,this.box=t.box.clone();const o=this.box.children[1],r=(l,f)=>{const{fragmentShader:u,vertexShader:d,transparent:p,depthWrite:g,toneMapped:S}=l.material;l.material=new vt({defines:{BATTERY_VIEW:1},uniforms:f,fragmentShader:u,vertexShader:d,transparent:p,depthWrite:g,toneMapped:S}),i.push(l.material)};r(this.mat,s),r(o,{...s,uWearMap:o.material.uniforms.uWearMap}),this.cells=t.cells.map(({holder:l})=>{const f=l.clone();return f.children[1].traverse(u=>{u.material=Zg(u.material,s),i.push(u.material)}),f});const c=new Zt({color:463138,transparent:!0,depthWrite:!1,toneMapped:!1});this.veil=new Ve(this.mat.geometry,c),this.veil.renderOrder=-10,this.veil.position.z=.47,i.push(c),a.add(this.mat,this.box,...this.cells,this.veil)}resize(e){this.camera.aspect=e,this.camera.updateProjectionMatrix(),this.mat.scale.set(e,1,1),this.veil.scale.copy(this.mat.scale),this.u.uRatio.value=e}draw(e,t,i,a,s){const{box:o,u:r}=this,{x:c,y:l,z:f,width:u,angle:d}=t[0],p=Math.cos(d),g=Math.sin(d);o.rotation.z=d,o.scale.setScalar(u/.288),o.position.set(c,l,f);const[S,h]=o.children;S.position.set(f*.44/o.scale.x,-f*.3/o.scale.x,(.001-f)/o.scale.x),S.visible=f<.065;const m=c+1.136*u*g,E=l-1.136*u*p;r.uClasp.value.set(m,E,.288/u),r.uCorner.value.set(m+.48*u*p,E+.48*u*g),r.uPixelWidth.value=.288/u/e.domElement.height,r.uLift.value=f+h.position.z*o.scale.x,r.uMatGap.value=r.uLift.value/u,r.uTime.value=s;for(const[A,C]of this.cells.entries()){const N=t[A+1],y=N.width/.26,[R,M]=C.children;C.position.set(N.x,N.y,.003),C.scale.setScalar(y),C.rotation.z=N.angle,M.position.z=(N.z-.003)/y,M.rotation.y=i[A].roll,R.visible=N.z<.14*N.width+.05,R.position.z=0}this.veil.visible=a>0,this.veil.material.opacity=a*.63,e.info.reset(),e.render(this.scene,this.camera)}}const yi=Math.PI,Ua=new Q,$g={U:"↑",D:"↓",L:"←",R:"→"};class Jg{constructor(e){this.stage=e,this.kit=e.studio.batteryKit,this.sparks=new qg(e),this.charge=Wg((...t)=>this.sparks.emit(...t)),this.active=!1,this.shortcut=document.createElement("button"),this.shortcut.className="cell-key",this.shortcut.onkeydown=t=>{t.repeat&&t.preventDefault()},this.shortcut.textContent=Zn("AA batteries","五号电池","単3形電池","AA 건전지","三號電池","Piles AA"),this.shortcut.onclick=()=>{this.available()&&this.activate(Math.max(0,this.kit.cells.findIndex(t=>t.slot===null)))},e.canvas.after(this.shortcut),this.click=t=>{const i=this.pending;this.pending=null,i&&this.available()&&Math.hypot(t.clientX-i.x,t.clientY-i.y)<14&&this.activate(i.i)},e.canvas.addEventListener("click",this.click)}available(){const e=this.stage;return!this.active&&e.options.canUseDesk()&&!e.shelf.languageOpen&&!e.peek&&(e.state==="boot"&&e.titleReady&&e.startAt===null||(e.state==="landing"||e.state==="reading")&&e.handoff.whole)}hit(e=!1){if(!this.available())return null;const{raycaster:t,camera:i,pointerNdc:a,consoleRig:s,canvas:o}=this.stage;t.setFromCamera(a,i);const{box:r,cells:c}=this.kit;let l=null;for(const[u,d]of c.entries()){if(t.intersectObject(d.body,!1).length){l=u;break}if(e){const p=i.position.z-d.body.getWorldPosition(Ua).z,g=d.body.worldToLocal(t.ray.at(-p/t.ray.direction.z,new Q)),S=d.body.getWorldScale(Ua).x,h=2*p*Math.tan(i.fov*yi/360);Math.abs(g.y)<.54&&Math.abs(g.x)<Math.max(.15,21*h/o.clientHeight/S)&&(l=u)}}if(l===null&&t.intersectObject(r.children[1],!1).length){const u=c.findIndex(d=>d.slot!==null);u>=0&&(l=u)}const f=s.activeEntry.nodes.ShellOuter;return l!==null&&f&&t.intersectObject(f,!1).length?null:l}down(e){const t=this.hit(e.pointerType==="touch");this.pending=t===null?null:{i:t,x:e.clientX,y:e.clientY}}activate(e){const{stage:t,kit:i}=this;this.charge.tap(e,t.reducedMotion,t.onAudioCue)&&(this.initView(),this.active=!0,this.route=t.state,this.focus=null,this.raised=i.cells.every(a=>a.slot!==null),this.offset={x:0,y:0},this.dim=0,this.dialog.toggleAttribute("data-lowering",!t.reducedMotion),this.dialog.showModal(),this.resize(),this.describe(),this.poses=this.target(),this.motion={kind:"setDown",start:performance.now(),ms:740},this.refresh=!0,t.onAudioCue("slide"))}initView(){if(this.view)return;this.view=new Qg(this.stage.studio),this.stage.renderer.compileAsync(this.view.scene,this.view.camera);const e=this.dialog=document.createElement("dialog");e.className="battery-bench",e.innerHTML=`<button class="cell-back" data-back>‹ <span></span></button>
      <button class="case-tray" data-id="-1"></button>
      <button class="desk-cell" data-id="0"></button>
      <button class="desk-cell" data-id="1"></button>`,document.body.append(e),this.targets=[...e.querySelectorAll("[data-id]")],e.setAttribute("aria-label",this.shortcut.textContent),e.querySelector(".cell-back span").textContent=pt("Back"),this.targets[0].setAttribute("aria-label",Zn("Battery case","电池盒","電池ケース","배터리 케이스","電池盒","Étui à piles")),e.oncancel=t=>{t.preventDefault(),this.back()},e.onkeydown=t=>{if(t.key==="Escape"||t.key.toLowerCase()==="b"){t.preventDefault(),this.back();return}const i=Number(t.target.dataset.id);if(!(i>=0)||this.motion||this.drag||!t.key.startsWith("Arrow"))return;t.preventDefault();const a=this.kit.cells[i];if(t.key==="ArrowRight"||t.key==="ArrowLeft")a.roll+=(t.key==="ArrowRight"?1:-1)*yi/4,this.describe(),this.refresh=!0;else if(!this.raised&&this.focus===null){const s=[null,...ir.filter(r=>r!==this.kit.cells[1-i].slot)],o=t.key==="ArrowDown"?1:-1;this.drop(i,s[(s.indexOf(a.slot)+o+s.length)%s.length])}},e.onclick=t=>{if(t.target.closest("[data-back]"))return this.back();if(this.motion||this.drag)return;const i=t.target.closest("[data-id]");i?t.detail===0&&this.inspect(Number(i.dataset.id)):t.target===e&&(this.focus!==null||this.raised)&&this.back()},e.onpointerdown=t=>this.downProp(t),e.onpointermove=t=>this.moveProp(t),e.onpointerup=e.onpointercancel=e.onlostpointercapture=t=>this.release(t)}describe(){const{cells:e}=this.kit,t=e.filter(i=>i.slot!==null).length;this.dialog.dataset.seated=t,this.dialog.dataset.view=this.focus!==null?"cell":this.raised?"case":"desk",this.targets[0].hidden=t!==2||this.focus!==null;for(const[i,a]of e.entries()){const s=this.targets[i+1];s.hidden=this.focus!==null&&this.focus!==i;const o=Math.cos(a.roll)<-.82?" · "+[...ls[i]].map(r=>$g[r]||r).join(" "):"";s.setAttribute("aria-label",this.shortcut.textContent+" "+(i+1)+o)}}resize(){const{clientWidth:e,clientHeight:t}=this.dialog;this.frame={w:e,h:t,r:e/t},this.view.resize(e/t),this.refresh=!0}target(){return Kg(this.frame.r,this.kit.cells,this.raised,this.focus,this.offset)}hitAreas(){const{w:e,h:t}=this.frame;for(const[i,a]of this.poses.entries()){const s=this.targets[i];if(s.hidden)continue;const o=t/(1-a.z/5),r=a.width*o;Object.assign(s.style,{left:e/2+a.x*o+"px",top:t/2-a.y*o+"px",width:r*1.04+"px",height:(i?Math.max(r*.28,Math.min(44,this.kit.cells[i-1].slot===null?r*.39:r*.29)):2.27*r)+"px",transform:"translate(-50%,-50%) rotate("+(i?gi-a.angle:-a.angle)+"rad)"})}}animate(e,t=280){this.motion={kind:e,ms:t,start:performance.now(),from:this.poses,dim:this.dim},this.describe(),this.refresh=!0}inspect(e){if(!(this.motion||this.drag)){if(this.focus!==null||e<0&&this.raised)return this.back();if(e===-1){if(this.kit.cells.some(t=>t.slot===null))return;this.raised=!0,this.offset={x:0,y:0}}else this.focus=e;this.animate("lift",355),this.stage.onAudioCue("slide")}}back(){if(this.drag&&(this.drag=null),this.focus!==null)this.focus=null;else if(this.raised)this.raised=!1;else return this.close();this.animate("lower"),this.stage.onAudioCue("return")}downProp(e){const t=e.target.closest("[data-id]");if(!t||this.motion||this.drag||!e.isPrimary||e.button!==0)return;const i=Number(t.dataset.id);this.drag={i,id:e.pointerId,x:e.clientX,y:e.clientY,pose:this.poses[i+1],roll:this.kit.cells[i]?.roll,offset:{x:this.poses[0].x,y:this.poses[0].y-.58*this.poses[0].width}},t.setPointerCapture(e.pointerId)}moveProp(e){const t=this.drag;if(!t||t.id!==e.pointerId)return;const{r:i,h:a}=this.frame,s=e.clientX-t.x,o=e.clientY-t.y;if(!t.kind){if(Math.hypot(s,o)<6)return;if(t.i<0)t.kind=this.raised?"shift":"ignore";else if(this.raised||this.focus!==null)t.kind="roll";else{const r=i>=.94?Math.abs(o)>2*Math.abs(s):Math.abs(s)>2*Math.abs(o);t.kind=r&&this.kit.cells[t.i].slot===null?"roll":"move"}}if(t.kind==="roll"&&!this.raised&&this.focus===null&&(i>=.94?-s:-o)>t.pose.width*a*.32&&(t.kind="move",this.kit.cells[t.i].roll=t.roll),t.kind==="shift"&&(this.offset={x:Ft.clamp(t.offset.x+s/a,-i*.135,i*.135),y:Ft.clamp(t.offset.y-o/a,-.12,.12)}),t.kind==="roll"){t.axis??=Math.abs(o)>=Math.abs(s)?"y":"x";const r=t.axis==="y"?-o:s;this.kit.cells[t.i].roll=t.roll+r*yi/Math.max(52,t.pose.width*a*.24)}if(t.kind==="move"&&(t.held={...t.pose,x:t.pose.x+s/a,y:t.pose.y-o/a,z:.17,angle:gi},t.slot=this.snap(t.i,t.held,e),t.slot!==null)){const r=ll(this.poses[0],t.slot),c=Math.hypot(t.held.x-r.x,t.held.y-r.y)/r.width,l=.7*(1-Ft.smoothstep(c,0,.31));t.held=sr(t.held,r,l)}this.refresh=!0}release(e){const t=this.drag;if(!t||t.id!==e.pointerId)return;const i=e.type==="pointerup";if(i&&this.moveProp(e),this.drag=null,!t.kind&&i)return this.inspect(t.i);if(t.kind==="move"){this.poses[t.i+1]=t.held;const a=this.kit.cells[t.i].slot,s=i?t.slot:a;this.drop(t.i,s)}else t.kind==="roll"&&this.describe();this.refresh=!0}snap(e,t,i){const a=this.poses[0],{h:s,w:o}=this.frame,r=(t.x-a.x)/a.width,c=(t.y-a.y)/a.width,l=((i.clientX-o/2)/s-a.x)/a.width,f=((s/2-i.clientY)/s-a.y)/a.width;for(const[u,d]of[[r,c],[l,f]]){if(Math.abs(u)>.59)continue;const p=ir.find(g=>Math.abs(d-na(g))<=Ka*.5);if(p!==void 0)return this.kit.cells[1-e].slot===p?this.kit.cells[e].slot:p;for(const g of[0,3])if(Math.abs(d-na(g))<Ka*.93&&this.kit.cells[1-e].slot!==g)return g}return null}drop(e,t){this.kit.cells[e].slot=t,this.animate("drop",190),this.stage.onAudioCue(t===null?"return":"insert")}close(){this.active=!1,this.screenRect=null,this.motion=this.drag=null,this.dialog.close(),this.stage.wake(),this.stage.onAudioCue("return")}setDown(e){const{consoleRig:{root:t},renderer:i,scene:a,camera:s,studio:o}=this.stage,r=t.position.clone(),c=t.rotation.clone(),l=t.scale.clone(),f=o.backdrop.material.uniforms.uDevice.value,u=f.clone(),d=2*(s.position.z-r.z)*Math.tan(s.fov*yi/360);t.position.y-=e*d*.97,t.position.z-=e*.75,t.rotation.z-=e*.11,t.scale.multiplyScalar(1-.22*e),f.y-=e*.97,i.info.reset(),this.stage.interior.render(i,a,s,this.stage.consoleRig,this.stage.shelf),i.render(a,s),this.stage.edgeFocus?.render(this.stage,0),this.screenRect=this.stage.getScreenRectPx(),t.position.copy(r),t.rotation.copy(c),t.scale.copy(l),t.updateMatrixWorld(!0),f.copy(u)}deskPoses(){const{camera:e}=this.stage,{box:t,cells:i}=this.kit;return[t,...i.map(a=>a.holder)].map((a,s)=>{const o=a.children[1],r=o.getWorldPosition(new Q),c=o.getWorldScale(Ua).x/((e.position.z-r.z)*2*Math.tan(e.fov*yi/360));return r.project(e),{x:r.x*.5*e.aspect,y:r.y*.5,z:s?c*.14:.002,width:c,angle:a.rotation.z}})}render(e){if(this.stage.state!==this.route||!this.stage.options.canUseDesk())return this.close();(this.dialog.clientWidth!==this.frame.w||this.dialog.clientHeight!==this.frame.h)&&(this.drag=null,this.resize());const t=!this.stage.reducedMotion&&Kt.drift;if(!this.refresh&&!this.motion&&(!t||e-this.lastLit<83))return;this.lastLit=e,this.refresh=!1;let i=this.target();this.dim=+(this.focus!==null);const a=this.motion;if(a){const s=this.stage.reducedMotion?1:Ft.clamp((e-a.start)/a.ms,0,1);let o=sn(s);if(a.kind==="setDown"){if(this.sparks.update(e),s<.54)return this.setDown(sn(s/.54));a.from||(this.screenRect=null,this.dialog.removeAttribute("data-lowering"),a.from=this.deskPoses(),a.dim=0),o=sn((s-.54)/.46)}a.from&&(i=i.map((r,c)=>sr(a.from[c],r,o)),this.dim=Te(a.dim,this.dim,o)),s===1&&(this.motion=null)}this.drag?.held&&(i[this.drag.i+1]=this.drag.held),this.poses=i,this.drag||this.hitAreas(),this.view.draw(this.stage.renderer,i,this.kit.cells,this.dim,t?e*.001:0)}dispose(){this.stage.canvas.removeEventListener("click",this.click),this.shortcut.remove(),this.dialog?.remove(),this.sparks.dispose()}}const Oa=1;class e0{constructor(e,t){for(const i of Object.values(e))i.layers.enable(Oa);this.target=new ln(1,1,{minFilter:on,generateMipmaps:!0,depthTexture:new ui(1,1)}),this.target.texture.name="Interior radiance",this.u=t.uniforms,this.u.uInside.value=this.target.texture,this.u.uDepth.value=this.target.depthTexture,this.clear=new Ee,this.size=new Qe,this.previous=new Gt,this.pose=new Gt,this.seat=new Gt}poseChanged(e){const t=this.previous.elements,i=this.pose.elements,a=.12/e;for(let s=0;s<16;s++)if(Math.abs(t[s]-i[s])>a)return!0;return!1}render(e,t,i,a,s){const{activeEntry:o,shellMaterials:r}=a;if(!o||r.currentExpB!=="fresnel"||!this.u.uTranslucent.value)return;if(o!==this.entry){this.entry=o;const{nodes:C}=o,N=[C.PCBInner,C.CartSlot,C.BtnL,C.BtnR,...o.internalNodes||[],s.flyingGroup,s.seatedGroup];for(const y of N)y?.traverse(R=>{R.isMesh&&!R.userData.print&&R.layers.enable(Oa)});this.dirty=!0}e.getDrawingBufferSize(this.size);const c=Math.min(.5,1024/Math.max(this.size.x,this.size.y)),l=Math.max(1,Math.round(this.size.x*c)),f=Math.max(1,Math.round(this.size.y*c));this.u.uResolution.value.copy(this.size),this.u.uLens.value.set(i.near,i.far,f*i.projectionMatrix.elements[5]*.5);const u=s.seatedGroup,d=s.flyingGroup.visible&&s.flyingGroup.parent===t,p=o.nodes.BtnL?.rotation.z,g=o.nodes.BtnR?.rotation.z,S=p!==this.left||g!==this.right;if(this.left=p,this.right=g,a.root.updateMatrix(),o.group.updateMatrix(),u.updateMatrix(),this.pose.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(a.root.matrix).multiply(o.group.matrix),!this.dirty&&!d&&!S&&this.target.width===l&&this.target.height===f&&!this.poseChanged(Math.max(l,f))&&this.seat.equals(u.matrix)&&this.seated===u.visible&&this.id===s.insertedId&&this.map===r.pcbMat.map&&this.wear===this.u.uWear.value)return;this.dirty=d,this.seated=u.visible,this.id=s.insertedId,this.map=r.pcbMat.map,this.wear=this.u.uWear.value,this.previous.copy(this.pose),this.seat.copy(u.matrix),this.target.setSize(l,f);const h=i.layers.mask,m=t.background,E=e.getRenderTarget();e.getClearColor(this.clear);const A=e.getClearAlpha();try{i.layers.set(Oa),t.background=null,e.setRenderTarget(this.target),e.setClearColor(0,0),e.render(t,i)}finally{i.layers.mask=h,t.background=m,e.setRenderTarget(E),e.setClearColor(this.clear,A)}}dispose(){this.target.dispose()}}const t0=`
  float seamDust(vec3 p,float grain,float cloud){
    vec2 a=abs(p.xy);
    float atFace=smoothstep(.076,.091,p.z);
    vec2 ab=mat2(.95,-.31,.31,.95)*(p.xy-vec2(.532,.062));
    float well=length(vec2(max(0.,abs(ab.x)-.072),ab.y))-.072;
    float cross=length(p.xy-vec2(-.536,.076))-.123;
    float start=length(p.xy-vec2(-.440,-.128))-.024;
    float select=length(p.xy-vec2(-.441,-.210))-.024;
    float controls=min(min(abs(cross),abs(well)),min(abs(start),abs(select)));
    float rim=min(abs(length(p.xy-vec2(.601,.085))-.049),
                  abs(length(p.xy-vec2(.464,.040))-.049));
    // Lens outline slopes slightly inwards towards the shoulder keys.
    float lens=abs(a.x-(.384-.044*p.y))*(1.-step(.245,a.y))+step(.245,a.y);
    float dirt=atFace*(.55*softBand(controls,.0006,.0045)+.68*softBand(rim,.0008,.006)
                     +.76*softBand(lens,.001,.006));
    float grip=smoothstep(.64,.683,a.x);
    float partLine=softBand(p.z+.0106,.0018,.0048)+softBand(p.z-.002,.001,.0038);
    float joint=softBand(p.z-.077,.001,.0064)*grip;
    dirt+=.8*partLine+.88*joint;
    // The top of the port traps fibres where it meets the case.
    float bore=length(p.xy-vec2(.46519,.26583));
    dirt+=atFace*softBand(bore-.0165,.0008,.0038)*(.66+.28*cloud);
    return clamp(dirt*(.13+.66*grain+cloud*.93),0.,1.);
  }

  // A few rubbed-off islands, without a common perimeter. The swipe
  // changes direction and breaks into crumbs along the plastic grain.
  float smear(vec2 q,vec2 radius){
    vec2 k=q/radius;
    return 1.-smoothstep(.01,1.,dot(k,k));
  }
  vec3 residue(vec3 base,vec2 p,vec3 ray,float grain,float cloud){
    vec2 q=(p-vec2(.458,.220))*100.;
    vec4 pull=texture2D(uGrain,q*vec2(.00075,.00165)+.27)-.5;
    vec4 torn=texture2D(uGrain,q*.0037+.35)-.5;
    vec4 fleck=texture2D(uGrain,q*.012+.13)-.5;
    vec4 fibre=texture2D(uGrain,q*vec2(.046,.067)+.62)-.5;
    vec2 v=q+.88*pull.rg+.41*torn.ba+.28*fleck.xy+.082*fibre.ba;
    v.y+=.36*v.x+.10*v.x*v.x;
    float film=smear(v+vec2(1.65,-.74),vec2(2.04,.78))
        +.82*smear(v+vec2(.48,.15),vec2(1.18,.65))
        +.86*smear(v-vec2(1.72,-.39),vec2(1.18,.54))
        +.53*smear(v+vec2(2.6,.47),vec2(.61,.32));
    float breakup=.67*pull.a+.52*torn.g+.24*fleck.r+.13*cloud;
    float rolled=.65*fleck.g+.43*torn.a+.42*fibre.g;
    float trace=smoothstep(.072,.42,film*(.61+breakup+.45*rolled));
    trace*=.22+.78*smoothstep(-.12,.18,rolled+.21*breakup);
    float glue=clamp(uWear*trace,0.,1.);
    float lint=smoothstep(.0,.52,.36*breakup+.34*grain+.54*fleck.g+.46*fibre.r);
    float spec=softBand(ray.x+.34*ray.y-.19*uPointer.x-.23+.089*torn.r,.012,.103);
    vec3 dull=base*vec3(.82,.78,.69)+vec3(.012,.010,.007);
    vec3 shine=vec3(.078,.073,.066)*(spec+.22+.26*fleck.b+.45*fibre.a);
    return mix(base,mix(dull+shine,vec3(.058,.042,.026),.45*lint),glue);
  }

  vec3 caseDetail(vec3 base,vec3 p,vec3 ray,Surface finish){
    if(uHorizontal<.5)return base;
    // The letter floors and the perimeter groove share the same plastic
    // as the case. Reduce fill light only below its actual mould surface.
    if(p.y>.333 && p.y<.385 && abs(p.x)<.099 && p.z>.090){
      float depth=.093011-p.z;
      float recess=smoothstep(.00058,.00218,depth);
      float field=smoothstep(.0,.00056,depth);
      float border=length(vec2(max(0.,abs(p.x)-.068),p.y-.359));
      // Frosting continues across the letter floors. Only a thin band
      // catches a specular highlight along the sloped tool edge.
      float outline=smoothstep(.017,.020,border);
      base*=1.-mix(.17,.36,outline)*recess-.025*field;
      float bevel=4.*recess*(1.-recess);
      base+=vec3(.18,.182,.187)*bevel*max(0.,ray.y-.35*ray.x);
      base*=1.-.12*bevel*max(0.,.35*ray.x-ray.y);
      base+=vec3(.082)*softBand(border-.0196,.0004,.00095)*field;
      base+=vec3(.05,.052,.061)*field*(1.-recess)*
          softBand(ray.x+.41*ray.y-.22*uPointer.x-.26,.015,.106);
    }
    float lampDist=length(p.xy-vec2(.46519,.26583));
    float front=smoothstep(.073,.088,p.z);
    float halo=1.-smoothstep(.012,.047,lampDist);
    float hole=softBand(lampDist-.0155,.0005,.002);
    base*=1.-.56*hole*front;
    base+=uLamp*front*vec3(.047,.52,.128)*(.42*halo*halo+.12*hole);
    if(uWear<=0.)return base;
    float grain=clamp(.5+finish.fine,.0,1.);
    float dust=seamDust(p,grain,finish.mottling);
    float dusty=clamp(uWear*(dust+.22*finish.dirt),0.,1.);
    base=mix(base,vec3(.059,.041,.024)+.028*grain,.68*dusty);
    if(front>.5 && lampDist<.108)
      base=residue(base,p.xy,ray,grain,finish.mottling);
    return base;
  }
`;function n0(n,e){n.customProgramCacheKey=()=>"diffused-indicator",n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=`varying vec3 vLED;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLED=position;`),t.fragmentShader=`
      varying vec3 vLED;
      uniform float uLamp,uHorizontal,uWear;
      uniform sampler2D uGrain;
    `+t.fragmentShader.replace("#include <opaque_fragment>",`
      if(uHorizontal>.5){
        vec3 V=normalize(vViewPosition);
        float facing=max(0.,dot(V,normal));
        float diffuse=.43+.43*max(0.,dot(normal,normalize(vec3(-.44,.72,.77))));
        float side=smoothstep(-.018,.009,vLED.z);
        float grain=texture2D(uGrain,vLED.xy*15.+vLED.z*4.).b-.5;
        float core=smoothstep(.003,.0132,vLED.z)*(.44+.56*facing);
        vec3 epoxy=mix(vec3(.107,.112,.045),vec3(.40,.412,.21),side);
        epoxy*=diffuse*(.83+.12*grain-.09*uWear);
        vec3 light=vec3(.091,.56,.14)*(.085+.52*side)*(.5+.5*facing)+vec3(.28,.89,.39)*core;
        vec3 h=normalize(V+normalize(vec3(-.55,.8,.55)));
        float glint=pow(max(dot(normal,h),0.),64.);
        outgoingLight=epoxy+uLamp*light+vec3(.47,.48,.46)*glint+
          vec3(.094,.099,.087)*pow(1.-facing,3.);
      }
      #include <opaque_fragment>`)}}const cl=`
  const vec2 driverCenter=vec2(.520,-.155);
  const float driverRadius=.109;
  vec3 speakerCone(vec2 q, vec3 eye, float grain) {
    float r=length(q);
    vec2 n=q/max(.002,r);
    vec2 sun=normalize(vec2(-.57,.82)+eye.xy*.46);
    float side=dot(n,sun);
    float key=.5+.5*side;
    // Rubber surround, translucent film and small pressed annuli.
    vec3 basket=vec3(.030,.032,.043)*(.77+.38*key);
    vec3 cone=mix(vec3(.075,.095,.105),vec3(.212,.246,.238),key);
    cone*=.76+.25*smoothstep(.54,.72,r);
    cone+=vec3(.096,.096,.072)*key*(1.-smoothstep(.012,.058,abs(r-.73)));
    cone*=1.-.43*(1.-smoothstep(.015,.058,abs(r-.80)));
    vec3 c=mix(cone,basket,smoothstep(.834,.89,r));
    c+=vec3(.096,.085,.075)*key*(1.-smoothstep(.008,.035,abs(r-.922)));
    // A thin copper winding surrounds the small pale dust cap.
    vec3 copper=mix(vec3(.127,.074,.045),vec3(.365,.242,.131),key);
    float coil=1.-smoothstep(.023,.060,abs(r-.474));
    c=mix(c,copper,coil);
    c+=vec3(.113,.092,.063)*key*(1.-smoothstep(.004,.023,abs(r-.457)));
    vec3 cap=vec3(.524,.492,.432)*(.94+.22*side*r-.33*smoothstep(.23,.43,r));
    cap+=vec3(.156,.156,.147)*(1.-smoothstep(.035,.19,length(q-.20*sun)));
    c=mix(cap,c,smoothstep(.376,.425,r));
    return c*(1.+.16*grain);
  }
`;function i0(n){const e=n.getObjectByName("InternalFittings");if(!e?.isMesh)return;const t=e.material;t.customProgramCacheKey=()=>"fittings-speaker",t.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vDriverPos, vDriverView;
`+i.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vDriverPos=position;
        vDriverView=(-mvPosition.xyz)*mat3(modelViewMatrix);
      `),i.fragmentShader=`varying vec3 vDriverPos, vDriverView;
`+cl+i.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 qDriver=(vDriverPos.xy-driverCenter)/driverRadius;
        if(dot(qDriver,qDriver)<=1.001 && vDriverPos.z>.026 && vDriverPos.z<.058) {
          vec3 film=speakerCone(qDriver,normalize(vDriverView),0.);
          outgoingLight=film*clamp(.52+.67*dot(normal,vec3(-.35,.42,.72)),.24,1.2);
        }
        #include <opaque_fragment>
      `)}}function fs(){let n=15925;return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function a0(){const n=fs(),e=new Uint8Array(256*256*4);for(let i=0;i<e.length;i++)e[i]=n()*256;const t=new cr(e,256,256);return t.wrapS=t.wrapT=$n,t.generateMipmaps=!0,t.minFilter=on,t.magFilter=Ct,t.needsUpdate=!0,t}function s0(){const n=fs(),e=document.createElement("canvas");e.width=1280,e.height=512;const t=e.getContext("2d",{alpha:!1});t.globalCompositeOperation="lighter",t.lineCap="round";function i(s,o,r,c,l,f){t.lineWidth=l,t.strokeStyle=f;for(const u of o+r>e.height?[o,o-e.height]:[o])t.beginPath(),t.moveTo(s,u),t.quadraticCurveTo(s+c*.38,u+r*.48,s+c,u+r),t.stroke()}for(let s=0;s<118;s++){const o=n()*e.width,r=n()*e.height;i(o,r,100+n()*330,(n()-.5)*5,1+n()**2*21,"rgba(0,0,255,.29)")}for(let s=0;s<270;s++){const o=n()*e.width,r=(n()-.5)*.037,c=2+Math.floor(n()**2*9);for(let l=0;l<c;l++){const f=o+(n()-.5)*41,u=n()*e.height,d=5+n()**2*(l===0?215:79),p=.59+n()**3*.97,g=d*(r+.016*(n()-.5)),S=.32+n()*.6;i(f,u,d,g,p,"rgba(255,0,0,"+S+")"),i(f+p,u,d,g,p*.76,"rgba(0,255,0,"+S+")")}}for(let s=0;s<295;s++){const o=n()*e.width,r=n()*e.height,c=(n()-.5)*.028;for(let l=0;l<5;l++){const f=17+n()**2*145;i(o+(n()-.5)*18,(r+n()*91)%e.height,f,f*c,1.1+n()**2*4.4,"rgba(0,0,255,"+(.15+.54*n())+")")}}const a=new zn(e);return a.wrapS=a.wrapT=$n,a.anisotropy=4,a}function o0(){const n=fs(),e=()=>n()+n()+n()-1.5,t=document.createElement("canvas");t.width=1536,t.height=1024;const i=t.getContext("2d",{alpha:!1});i.translate(768,512),i.globalCompositeOperation="lighter";function a(c,l,f,u,d,p){i.save(),i.translate(c,l),i.rotate(d),i.scale(f,u);const g=i.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,"rgba(0,0,255,"+p+")"),g.addColorStop(.52,"rgba(0,0,255,"+p*.56+")"),g.addColorStop(1,"rgba(0,0,255,0)"),i.fillStyle=g,i.fillRect(-1,-1,2,2),i.restore()}function s(c,l,f,u,d,p){i.save(),i.translate(c,l),i.rotate(u);const g=e()*f*.045;i.beginPath(),i.moveTo(-f*.5,0),i.quadraticCurveTo(0,g-p,f*.5,0),i.quadraticCurveTo(-f*.1,g+p,-f*.5,0),i.fillStyle="rgba(255,0,0,"+d+")",i.fill(),i.restore()}function o(c,l,f){const u=(.35+n()**4*1.9)*f;i.fillStyle="rgba(0,255,0,"+(.18+n()*.76)+")",i.fillRect(c,l,u,u*.83)}for(const[c,l,f,u,d,p]of[[-553,-78,154,118,.54,.94],[559,-75,175,89,-.42,.95],[603,-90,47,40,.6,.57],[-441,130,49,58,-.3,.6],[-674,80,78,204,-.12,.85],[681,100,71,224,.2,.94],[-496,-347,107,51,0,.78],[535,-345,137,51,0,.92],[-413,266,130,58,.35,.42],[525,223,109,88,-.6,.49]]){a(c,l,f,u,d,p);for(let g=0;g<40;g++)s(c+e()*f,l+e()*u,2+n()**2*31,d+e()*.86,.18+n()*.55,.4+n()*.7)}for(let c=0;c<170;c++){const l=n()*1450-725,f=n()*810-405,u=n()*Math.PI,d=7+n()**3*93,p=1+Math.floor(n()**3*6);for(let g=0;g<p;g++)s(l+e()*11,f+e()*11,d*(.5+n()*.5),u+e()*.13,.19+n()*.56,.5+n()*.82)}for(let c of[-1,1])for(let l=0;l<56;l++)s(c*(688+24*e()),e()*247,2+n()**4*46,1.49+e()*.54,.62,.48+n()*1.07);for(let c=0;c<5500;c++)o(n()*1490-745,n()*860-430,.9);for(const[c,l,f]of[[-536,-76,122],[601,-85,48],[464,-40,48],[-440,128,26],[-441,210,26],[520,168,93]])for(let u=0;u<f*2;u++){const d=n()*6.2832,p=f+e()*6;o(c+Math.cos(d)*p,l+Math.sin(d)*p,1.15)}for(let c=0;c<600;c++){const l=n()<.5?-1:1;o(l*(375+e()*7),e()*225,1.1),o(e()*245,l*(291+e()*7),1)}const r=new zn(t);return r.anisotropy=4,r}const dl=`
  #define USE_NORMALMAP_TANGENTSPACE
  #include <normalmap_pars_fragment>
  uniform sampler2D uMouldNormal, uMouldRoughness;
  uniform float uMould;
  varying vec2 vMouldUV;
  vec3 mouldNormal(vec3 p, vec3 n, float strength) {
    if(uMould<.5) return n;
    mat3 frame=getTangentFrame(p,n,vMouldUV);
    vec3 detail=texture2D(uMouldNormal,vMouldUV).xyz*2.-1.;
    detail.xy*=vec2(strength,-strength);
    detail.z=max(.22,detail.z);
    return normalize(frame*detail);
  }
  vec2 mouldFinish() {
    if(uMould<.5) return vec2(0.);
    vec2 rg=texture2D(uMouldRoughness,vMouldUV).rg;
    return vec2(rg.g-.4,smoothstep(.045,.40,rg.r-rg.g));
  }
`,fl=t0+cl+`
  varying vec3 vCoverEye;
  vec3 grille(vec3 base, vec2 uv, vec3 part, float grain) {
    vec2 p=uv*4096.-vec2(3150.,2043.);
    float x=p.x-.176*p.y;
    float slot=clamp(floor(x/42.+.5),0.,4.);
    float y=p.y-slot*.93;
    vec2 d=vec2(x-42.*slot,max(abs(y-132.)-132.,0.));
    float edge=length(d);
    float aa=clamp(fwidth(edge)*.52,1.1,4.);
    float slit=1.-smoothstep(7.7-aa,7.7+aa,edge);
    vec2 fleck=texture2D(uGrain,p*.0057).rg;
    if(slit<=0.)return base;
    vec3 eye=normalize(vCoverEye);
    vec2 offset=eye.xy/max(eye.z,.4);
    vec2 q=(part.xy-driverCenter-offset*(part.z-.057))/driverRadius;
    float rib=1.-smoothstep(.043,.102,abs(fract(y/51.+.39)-.5));
    float rolling=smoothstep(-7.,4.,d.x+eye.y*6.);
    vec3 film=speakerCone(q,eye,grain);
    float wall=smoothstep(3.2,7.6,edge+min(4.,abs(offset.y+.2*offset.x)*3.));
    vec3 lip=base*(.69+.51*rolling);
    vec3 holes=mix(film*(.72+.37*rolling),lip*(.57+.51*rolling),wall);
    holes=mix(holes,lip,rib*.91);
    // Dust collects in the lower edges and the blind ends of each slit.
    float endDust=smoothstep(69.,133.,abs(y-132.));
    float wallDust=smoothstep(2.5,8.,abs(d.x));
    float deposit=clamp((.14+.36*endDust+.23*wallDust+.17*rib)*
      (.16+fleck.r*.79+grain*.62)*uWear,0.,.72);
    holes=mix(holes,vec3(.153,.104,.052)+.073*fleck.g,deposit);
    return mix(base,holes,slit);
  }

  // Real-time approximation for thin pigmented plastic. Wrapped diffuse
  // light fills the terminator. Scattered backlight decays with travel
  // through the wall, faster in the more strongly absorbed red channel.
  vec3 resinLight(vec3 n, vec3 v, vec3 tint, float path, float occlusion) {
    vec3 key=normalize(vec3(.39,.72,.68));
    vec3 back=normalize(vec3(-.55,.51,-.82));
    float wrap=max(0.,(dot(n,key)+.48)/1.48)-.76*max(0.,dot(n,key));
    float forward=pow(max(0.,dot(v,-normalize(back+n*.38))),3.);
    float through=forward*max(0.,dot(-n,back));
    vec3 absorption=exp(-vec3(1.08,.88,.54)*path);
    return (tint*.58+vec3(.15,.16,.18))*absorption*occlusion*(.56*wrap+.43*through);
  }
`,jn=`
  #ifdef SUN_WINDOW
    uniform sampler2D uRoom;
    vec3 windowLight(vec3 r,float lod){
      vec3 d=normalize(r);
      vec2 st=vec2(atan(d.z,d.x)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;
      vec3 radiance=textureLod(uRoom,st,lod).rgb;
      return radiance/(vec3(1.)+.165*radiance);
    }
  #endif
  uniform float uWear,uLamp;
  uniform vec4 uSun; // fill, pulse, travelling reflection, environment
  uniform float uHorizontal;
  uniform vec3 uPanelLight;
  vec3 screenSpill(vec3 p) {
    vec2 d=max(abs(p.xy-vec2(0.,.02))-vec2(.368,.267), vec2(0.));
    return uPanelLight*(1.-smoothstep(.0,.12,length(d)))*smoothstep(.025,.076,p.z)*uHorizontal;
  }
  uniform sampler2D uContact;
  uniform sampler2D uGrain;
  uniform vec2 uPointer;
  struct Surface {
    float cut;
    float dirt;
    float smoothArea;
    float fine;
    float mottling;
  };
  Surface surfaceAt(vec3 p) {
    // Oblique projections prevent stretched texture stripes along the top lip.
    vec2 uv = p.xy + p.z*vec2(.41,-.67);
    vec4 n = texture2D(uGrain,uv*4.3);
    vec3 cloud = texture2D(uGrain,uv*.119).rgb - .5;
    vec2 flake = texture2D(uGrain,uv*.89).gb - .5;
    vec2 handUV = (p.xy + vec2(.33,-.58)*min(0.,p.z-.067))/vec2(1.536,1.024)+.5;
    vec3 mask = texture2D(uContact,mix(p.xy*.47+.5,handUV,uHorizontal)).rgb;
    mask.b *= mix(.28,1.,uHorizontal);
    float polish = mask.b * clamp(.88+cloud.r*.6+flake.g*.35,0.,1.);
    float rough = n.r-.5 + flake.r*.39;
    return Surface(
      mask.r * (.76 + n.b*.47) * uWear,
      mask.g * (.65 + n.a*.62) * uWear,
      clamp(polish*uWear,0.,1.),
      rough,
      cloud.b*.44 + flake.g*.36 + (texture2D(uGrain,uv*.032).r-.5)*.64
    );
  }
  float softBand(float x, float width, float feather){
    return 1.-smoothstep(width,width+feather,abs(x));
  }
`,r0=`
  float faded = uWear * (.17+finish.mottling*.14);
  diffuseColor.rgb *= max(.2,1.+finish.fine*.16+finish.mottling*.09*uWear);
  diffuseColor.rgb *= vec3(1.,1.-faded*.39,1.-faded);
  diffuseColor.rgb *= 1.-min(.65,finish.dirt*.63 + finish.smoothArea*.14);
  diffuseColor.rgb += vec3(.112,.104,.092)*finish.cut;
`,l0=`
  #ifdef USE_ROUGHNESSMAP
    vec2 p=vPart.xy-vec2(-.5352,.07565);
    float pad=1.-step(.122,length(p));
    float face=step(.104,vPart.z);
    float thumb=pad*face*(1.-smoothstep(.016,.023,length(p)));
    float cavity=smoothstep(.055,.38,texelRoughness.r-texelRoughness.g);
    vec3 N=normalize(normal);
    vec3 key=normalize(vec3(-.43,.85,.41));
    float grazing=dot(N,key);
    float shoulder=step(.247,vPart.y);
    float base=1.-smoothstep(.081,.112,vPart.z);
    // Cool, diffuse ABS with a softer highlight in the thumb recess.
    vec3 cap=mix(outgoingLight,diffuseColor.rgb*(.46+.48*max(0.,grazing)),.31);
    cap*=clamp(.91+.36*(grazing-.39),.56,1.19);
    cap*=1.-(1.-shoulder)*(.48*base+.21*thumb);
    cap*=1.-cavity*mix(.22,.035,pad);
    // The original rear foot is under the board, away from direct light.
    if(distance(vPart.xy,vec2(.548,-.283))<.036 && vPart.z<.026)cap*=.11;
    cap+=vec3(.16,.17,.19)*pow(max(0.,dot(N,normalize(vec3(-.24,.36,.906)))),14.)*(1.-.74*thumb);
    cap+=.081*pow(max(0.,dot(N,vec3(.53,-.55,.64))),14.);
    float atGrip=smoothstep(.65,.67,abs(vPart.x));
    float split=softBand(vPart.y-.266,.001,.009);
    float crease=softBand(vPart.z-.077,.001,.005)+softBand(vPart.z-.007,.001,.004);
    float foot=1.-smoothstep(.089,.098,vPart.z);
    float soil=clamp((atGrip*(.39*split+.25*crease)+.12*base*foot+.12*cavity)*
        (.53+.57*finish.fine+1.1*finish.mottling)*uWear,0.,.65);
    cap=mix(cap,vec3(.084,.054,.032),soil);
    outgoingLight=mix(outgoingLight,cap,uHorizontal);
  #endif
`,c0=`
  SlotSurface slot=slotSurface(vPart,uSeed);
  float polish=pocket(vPart);
  finish.fine*=1.-.89*polish;
  finish.mottling*=1.-.78*polish;
  finish.cut*=1.-.66*polish;
  finish.fine*=1.-.79*slot.area;
  finish.mottling*=1.-.65*slot.area;
  finish.smoothArea*=1.-slot.area;
  float corner = smoothstep(.196,.236,abs(vPart.x));
  float edge = max(corner,smoothstep(.11,.14,abs(vPart.y)));
  float old = clamp(uWear*(.068+edge*.135+finish.mottling*.052),0.,.66);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.26,.23,.20),old*.57);
  diffuseColor.rgb += (finish.cut*(.09+.19*edge)+max(0.,finish.fine-.22)*edge*.22*uWear)*vec3(.9,.83,.72);
  diffuseColor.rgb *= max(.21,1.+finish.fine*.20+finish.mottling*.19*uWear-finish.dirt*.6);
`,d0=`
  uniform float uResin,uGlitter,uGlintTime;
  uniform sampler2D uBoard,uSlotWear;
  uniform vec4 uCardSpace; // centre.xyz in original units, bake scale
  varying vec3 vCartView,vCartX;
  float die(vec2 p,vec2 halfSize,float blur){
    vec2 d=abs(p)-halfSize;
    return 1.-smoothstep(-blur,blur,max(d.x,d.y));
  }

  // Sample once in original mould coordinates. The new plastic is smooth
  // only on the two guides and the lower band, including on opaque shells.
  struct SlotSurface {
    float area;
    float frost;
    float cut;
    float lip;
    vec2 slope;
  };
  SlotSurface slotSurface(vec3 pos,float seed){
    vec3 p=pos/uCardSpace.w+uCardSpace.xyz;
    float rail=smoothstep(-.067,-.065,p.y);
    float strip=softBand(abs(p.x)-.1505,.013,.0025)*rail;
    float band=die(p.xy+vec2(0.,.117),vec2(.257,.050),.0015);
    float area=softBand(p.z+.04505,.0001,.00075)*max(strip,band);
    SlotSurface s=SlotSurface(area,0.,0.,0.,vec2(0.));
    vec2 dx=dFdx(p.xy),dy=dFdy(p.xy);
    if(area<=0. || uWear<=0.)return s;

    vec2 shift=fract(vec2(5.17,3.23)*seed+vec2(.36,.71));
    vec2 scale=vec2(1.54,3.85);
    vec3 longPass=textureGrad(uSlotWear,p.xy*scale+shift,dx*scale,dy*scale).rgb;
    scale*=vec2(1.13,1.96);
    vec3 shortPass=textureGrad(uSlotWear,p.xy*scale+shift.yx+.37,dx*scale,dy*scale).rgb;
    scale=vec2(3.8,.82);
    vec3 grain=textureGrad(uGrain,p.xy*scale+shift,dx*scale,dy*scale).rgb-.5;
    scale=vec2(.55,.061);
    vec2 patches=textureGrad(uGrain,p.xy*scale+shift,dx*scale,dy*scale).rg-.5;

    float low=1.-smoothstep(-.162,-.070,p.y);
    float side=sin(19.*p.x+seed*46.+.76*sin(51.*p.x+seed*7.));
    float pressure=mix(.55+.47*low+.26*side,.95+.19*side,rail);
    float age=uWear*(.96+.12*cos(seed*31.));
    float load=area*pressure*age*max(.28,1.+.69*patches.x+.42*grain.g);
    vec3 scuff=longPass+shortPass*(.48+.54*low);
    s.cut=min(.88,scuff.r*load);
    s.lip=min(.9,scuff.g*load);
    s.frost=clamp(load*(.21+.57*scuff.b+.24*(scuff.r+scuff.g)+.24*patches.y+.15*grain.r),0.,1.);
    // Grooves scatter primarily across the insertion direction. Tilt the
    // lighting normal along the local groove edges, even while flipping.
    s.slope=vec2(.23*(s.lip-s.cut)+.14*s.frost*grain.b,.040*s.frost*grain.r);
    return s;
  }
  // The back has a smoother recessed field between the screw and gate.
  // Evaluate on the original shell after transmission, keeping the board
  // visible. The signed slopes come from the second UV set of the same mesh.
  // Follow the depth of the actual pocket, not a rectangular decal.
  float pocket(vec3 pos){
    vec3 p=pos/uCardSpace.w+uCardSpace.xyz;
    return step(.105,p.y)*step(p.y,.134)*step(abs(p.x),.133)*step(.026,p.z)
      *(1.-smoothstep(.0264,.02748,p.z));
  }
  vec3 mouldedType(vec3 c,vec3 pos,vec3 n,vec3 before,vec3 reflection,SlotSurface slot){
    vec3 p=pos/uCardSpace.w+uCardSpace.xyz;
    vec2 d=abs(p.xy-vec2(0.,.0525))-vec2(.104,.045);
    float dist=length(max(d,0.))+min(max(d.x,d.y),0.)-.01;
    float back=step(p.z,-.033);
    float field=(1.-smoothstep(-.001,.001,dist))*back;
    float seam=softBand(p.y+.066,.00045,.0008)*back;
    float wide=softBand(reflection.x+.36*reflection.y-.22*uPointer.x+.14,.075,.29);
    float shine=softBand(reflection.x+.36*reflection.y-.22*uPointer.x+.14,.007,.068);
    c*=1.-.32*seam-.065*field-.15*softBand(dist,.0002,.0018)*back;
    c+=(.19*c+vec3(.023))*field*(wide*.62+.27+shine*.9);
    float inlay=pocket(pos);
    c*=1.-.25*inlay;
    c+=inlay*(.066*c+.015)*(.36*wide+.9*shine);
    vec3 slope=n-before;
    float relief=dot(slope,normalize(vec3(-.54,.89,.16)));
    c*=clamp(1.+relief*1.44-.27*length(slope),.32,1.52);
    c+=(vec3(.22)+.41*c)*max(0.,relief)*(.65+.5*wide);
    // The recessed injection gate has a small irregular witness at its centre.
    float gate=length(p.xy-vec2(0.,-.0325));
    float stub=back*(1.-smoothstep(.002,.0053,gate));
    float fleck=texture2D(uGrain,p.xy*2.4).b;
    c=mix(c,c*.55+(.057+.11*uResin)*fleck,stub);
    // Smooth floor and moulded slope within the original triangular opening.
    float arrowY=-.1425-p.y;
    float arrowEdge=min(arrowY,.020-arrowY-abs(p.x)/3.);
    float arrow=step(.02,p.z)*(1.-smoothstep(.0,.001,-arrowEdge));
    float floorMask=arrow*(1.-smoothstep(.02355,.0257,p.z));
    c*=1.-.53*floorMask;
    c+=c*(.34*shine+.17*wide)*arrow+.068*softBand(arrowEdge,.0002,.0011)*arrow;
    c*=1.+(1.-arrow)*(fleck-.5)*.16*(1.-.65*field)*(1.-.88*inlay);
    // Broaden and weaken the reflected strip light as the smooth lanes
    // turn hazy. The cut edges catch light at a different angle to the floor.
    float gloss=1.-slot.frost;
    float soft=softBand(reflection.x+.36*reflection.y-.22*uPointer.x+.14,
                        .012+.07*slot.frost,.064+.23*slot.frost);
    c+=slot.area*(.32*c+.018)*(.24+.48*wide+2.35*soft*gloss*gloss);
    c*=1.-.49*slot.cut;
    c+=(.013+.047*wide)*slot.lip+slot.frost*(vec3(.032,.033,.035)+.18*c)*(1.-.24*uResin);
    return c;
  }
  // Mica stays fixed in the mould. Each flake has its own normal, so
  // a moving window reflection catches just a few of them at a time.
  vec3 mica(vec2 p,vec3 light,float size,float polish) {
    vec3 q=fract(floor(p).xyx*vec3(.1031,.103,.0973));
    q+=dot(q,q.yzx+33.33);
    vec3 h=fract((q.xxy+q.yzz)*q.zyx);
    vec2 d=fract(p)-.24-.52*h.xy;
    float px=max(.012,length(fwidth(p))*.43);
    float r=size*(.56+.84*h.z);
    float area=min(1.,r*r/(px*px));
    float fleck=(1.-smoothstep(r-px,r+px,length(d)))*area;
    float phase=6.283*h.z+dot(light,vec3(5.7,-3.9,2.1))
      +dot(p,vec2(.063,.094))+uGlintTime*(1.24+.86*h.x);
    float flash=pow(max(0.,cos(phase)),24.);
    vec3 metal=mix(vec3(1.,.57,.105),vec3(.79,.96,1.),step(.66,h.x));
    vec3 tint=mix(metal,vec3(1.,.97,.76),.7*flash);
    float glint=fleck*(.65+5.2*flash);
    if(polish>.5){
      // Very short diffraction rays on the larger foil fragments.
      vec2 uv=abs(mat2(.967,.254,-.254,.967)*d);
      float ray=max(uv.x,uv.y)+3.6*min(uv.x,uv.y);
      float glimmer=1.-smoothstep(.035,.42,ray);
      glint+=glimmer*flash*3.9*smoothstep(.49,.8,h.y);
    }
    return tint*glint*smoothstep(.14,.32,h.y);
  }
  vec3 castResin(vec3 base,vec3 dye,vec3 pos,vec3 reflection,float grain,float frost) {
    if(uResin<.01)return base;
    vec3 V=normalize(vCartView);
    vec2 ray=V.xy*inversesqrt(1.24+V.z*V.z);
    vec3 local=pos/uCardSpace.w+uCardSpace.xyz;
    bool rear=V.z<0.;
    float blur=.0014+.004*(1.-uResin);
    vec2 r=pos.xy-ray*abs(pos.z)*.47;
    vec2 a=abs(r);
    float edge=min(.232-a.x,.134-a.y);
    float wall=1.-smoothstep(.003,.017,edge);
    vec2 q=local.xy-ray*abs(local.z- (rear?-.013:-.003));
    vec2 d=q-vec2(0.,.134);
    float board=die(q+vec2(0.,.019),vec2(.25,.153),blur)
      *smoothstep(.063-blur,.066+blur,length(d+vec2(0.,.006)));
    vec2 uv=vec2(.5+(rear?-2.:2.)*q.x,clamp(-d.y/.612,.002,.498)+(rear?.5:0.));
    // The raised coin cell and spring have shallower parallax.
    if(!rear && distance(q,vec2(.118,.025))<.075)
      uv+=vec2(2.,-1.634)*ray*.012;
    float lod=max(.92+(1.-uResin)*2.1,log2(max(.5,length(fwidth(uv)*vec2(textureSize(uBoard,0)))*.63)));
    vec3 pcb=textureLod(uBoard,uv,lod+frost*1.75).rgb;
    float luma=dot(pcb,vec3(.26,.62,.12));
    float tabs=die(vec2(a.x,r.y)-vec2(.191,.101),vec2(.013,.014),blur);
    float post=length(r-vec2(0.,.109));
    float pillar=softBand(post-.024,.002,.006)+softBand(a.x-.201,.002,.006);
    float band=softBand(r.y-.114,.001,.007)+softBand(r.y+.127,.001,.004);
    float rim=softBand(edge-.009,.001,.007);
    float substrate=mix(.83,.12+1.7*sqrt(luma),board);
    vec3 transmitted=dye*(.04+substrate*(1.-.52*wall)+.20*band+.29*tabs+.30*rim);
    transmitted+=board*pcb*(dye*.24+.029);
    transmitted*=1.-.43*min(1.,pillar);
    transmitted+=dye*(.37+.14*grain)*softBand(a.x-.221,.001,.009);
    vec3 colour=mix(base,base*.26+transmitted,uResin);
    float spec=softBand(reflection.x+.32*reflection.y-.16*uPointer.x-.23,.006,.078);
    colour+=vec3(.24,.26,.27)*spec*(.10+.34*rim+.12*wall)*uResin;
    if(uGlitter>.5){
      vec2 p=pos.xy+vec2(.44,.78)*pos.z;
      vec3 light=reflection+V*.72+vec3(uPointer*.45,0.);
      colour=colour*vec3(.65,.85,.98)+vec3(.002,.034,.063)+pcb*.065*board;
      colour+=vec3(.08,.29,.33)*rim*(.45+.55*spec);
      colour+=mica(p*76.,light,.089,1.)
            +.81*mica((p-.0035*ray)*157.+37.,light,.137,0.)
            +.58*mica((p-.006*ray)*269.+21.,light,.13,0.);
    }
    return colour;
  }
`,f0=`
  uniform float uPrism;

  vec3 spectrum(float phase){
    vec3 rgb=.5+.5*cos(6.2831853*(phase-vec3(.0,.3333,.6667)));
    return rgb*rgb;
  }

  vec3 laminatePrism(vec3 ink,vec2 uv,vec3 reflected,float grain){
    vec2 q=(uv-.5)*vec2(2.,1.);
    vec3 grid=vec3(dot(q,vec2(2.85,1.27)),dot(q,vec2(-.97,3.24)),dot(q,vec2(3.51,-2.40)));
    vec3 cell=floor(grid+vec3(.19,.76,.42));
    // Constant grating orientation and pitch within each irregular facet.
    vec3 h=fract(cell*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    vec3 facet=fract((h.xxy+h.yzz)*h.zyx);
    vec2 tilt=normalize(reflected).xy-.54*uPointer;
    vec2 groove=normalize(vec2(1.,(facet.y-.5)*2.6));
    float blaze=dot(groove,q+tilt*.86)+.025*grain;
    float order=blaze*1.24+facet.x*1.87;
    float lobe=softBand(fract(order)-.5,.035,.33);
    float flash=softBand(fract(order)-.5,.0,.10);
    vec3 hue=spectrum(order*.66+facet.z+.31*tilt.y);
    float intensity=(.14+.86*facet.z)*(.17+.61*lobe+.22*flash);
    // A broad second reflection unifies the fragments at shelf scale.
    float sweep=dot(q,vec2(.88,-.43))+dot(tilt,vec2(.68,.34));
    vec3 wash=spectrum(.66+.75*sweep)*softBand(abs(sweep)-.48,.018,.32);
    // A second, finer family of reflective shards. Soften subpixel flashes
    // as the card settles back into the rail.
    float beam=dot(q,vec2(1.,.42))+dot(tilt,vec2(.80,.24));
    float split=fract(beam*1.7+facet.y)-.5;
    float streak=softBand(split,.009,.047+1.4*fwidth(beam));
    streak*=smoothstep(.32,.97,facet.x);
    vec3 prism=spectrum(.47+split*3.5+facet.y-.64*tilt.y);
    vec3 light=hue*intensity+.19*wash+.90*streak*prism;
    float value=dot(ink,vec3(.27,.62,.11));
    float clearCoat=.14+.86*smoothstep(.018,.18,value);
    float gold=smoothstep(.06,.44,ink.r-ink.b);
    clearCoat*=1.-.72*gold;
    vec3 foil=ink*(1.-.54*intensity-.38*streak)+(1.07-.57*ink)*light;
    return mix(ink,foil,clearCoat);
  }
`;class u0{constructor(){this.circuit={value:null},this.glintTime={value:0},this.slotWear={value:s0()},this.cardSpace={value:new yt(0,0,0,1)},this.mouldUniforms={uMouldNormal:{value:null},uMouldRoughness:{value:null},uMould:{value:0}},this.uniforms={uPointer:{value:new Qe},uWear:{value:1},uLamp:{value:0},uSun:{value:new yt(1,0,1,1)},uHorizontal:{value:1},uPanelLight:{value:new Q},uContact:{value:o0()},uGrain:{value:a0()}}}setLevel(e){this.uniforms.uWear.value={clean:0,used:1,worn:1.76}[e]??1}label(e=!1){const t=new Zt({toneMapped:!1}),i={value:0};return t.userData.offset=i,t.userData.prism={value:e?1:0},t.userData.catchLight={value:new Qe(-1,0)},t.customProgramCacheKey=()=>"laminate",t.onBeforeCompile=a=>{Object.assign(a.uniforms,this.uniforms,{uSeed:i,uPrism:t.userData.prism,uCatch:t.userData.catchLight}),a.vertexShader=`varying vec3 vReflect;
`+a.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vReflect=reflect(normalize(mvPosition.xyz),normalize(normalMatrix*normal));
      `),a.fragmentShader=jn+f0+`
        varying vec3 vReflect;
        uniform float uSeed;
        uniform vec2 uCatch;
      `+a.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        #ifdef USE_MAP
          vec2 p=vMapUv;
          vec2 mm=min(p,1.-p)*vec2(2.,1.);
          float edge=min(mm.x,mm.y);
          vec3 n=texture2D(uGrain,p*vec2(1.48,.74)+uSeed).rgb;
          vec2 stain=texture2D(uGrain,p*vec2(.093,.047)+uSeed).rg;
          float sun=uWear*(.085+.064*stain.g+.1*(1.-smoothstep(0.,.16,edge)));
          vec3 ink=diffuseColor.rgb;
          ink*=1.+(n.r-.5)*.12;
          ink=mix(ink,dot(ink,vec3(.27,.62,.11))*vec3(1.14,1.,.85),sun*.78);
          ink+=vec3(.05,.038,.022)*sun*diffuse;
          float rim=1.-smoothstep(.002,.031,edge);
          float rub=smoothstep(.54,.89,n.r*.43+stain.r*.51+rim*.28);
          vec3 paper=vec3(.9,.74,.51)*diffuse;
          ink=mix(ink,paper,clamp(uWear*rim*(.015+.55*rub),0.,.94));
          // Offset ink and varnish react at different scales. Keep the
          // printing fixed on the paper while the softbox moves over it.
          vec2 q=vec2(2.,1.)*p;
          vec2 r=max(vec2(.0),vec2(.026)-mm);
          if(dot(r,r)>.000676)discard;
          vec3 fibre=texture2D(uGrain,q*vec2(.34,.68)+uSeed).rgb-.5;
          float press=texture2D(uGrain,q*.048+uSeed).g-.5;
          ink*=1.+.085*press+.16*fibre.g;
          if(uPrism>.5)ink=laminatePrism(ink,p,vReflect,fibre.y);
          float foil=smoothstep(.08,.5,ink.r+ink.b-.35*ink.g);
          float x=(p.x-.5)*.85+(p.y-.5)*.24;
          float stripe=x+.42*vReflect.x+.33*vReflect.y-.41*uPointer.x-.21*uPointer.y;
          stripe+=.015*press+.008*fibre.y;
          float glare=.018*softBand(stripe-.1,.038,.19)
                     +.061*softBand(stripe+.014,.003,.042)
                     +.022*softBand(stripe-.053,.001,.014);
          vec3 sheen=vec3(.73,.85,1.)+.24*cos(6.28*(vec3(.4,.2,.0)+stripe*2.7));
          ink+=glare*(.57+foil+.27*fibre.x)*sheen*diffuse;
          // Opposing softbox edges run along the clear laminate as it lifts.
          if(uCatch.y>.001){
            float l=x+.065*vReflect.x+.007*fibre.y+.015*press-uCatch.x;
            float line=.44*softBand(l,.002,.017)+.16*softBand(l+.052,.002,.012);
            float film=.17*softBand(l-.052,.03,.15)+.055*softBand(l+.12,.001,.05);
            vec3 tint=.78+.33*cos(6.283*(vec3(.25,.09,0.)+l*3.2+uPrism*p.y));
            ink+=(film+line)*tint*(.67+.25*foil+.18*fibre.x)*uCatch.y*(1.-.61*ink);
          }
          ink+=.055*rim*(.28+.72*(1.-p.y))*diffuse;
          ink+=uSun.y*vec3(.27,.13,.045)*softBand(stripe+.52-uSun.z,.016,.19);
          diffuseColor.rgb=ink*(.065+.935*uSun.x);
        #endif
      `)},t}foil(e){const t=new Et({...e,color:15066605,metalness:.78,roughness:.26});return t.customProgramCacheKey=()=>"lens-foil",t.onBeforeCompile=i=>{Object.assign(i.uniforms,this.uniforms),i.fragmentShader=jn+i.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 uv=vMapUv;
        vec3 ray=reflect(-normalize(vViewPosition),normal);
        float t=uv.x-.51+.11*(uv.y-.5)+ray.x*.6+ray.y*.45-.64*uPointer.x+.29*uPointer.y;
        float foilGrain=texture2D(uGrain,uv*vec2(1.46,.18)).g-.5;
        float glint=softBand(t,.012,.135)+.46*softBand(t-.28,.004,.047);
        vec3 spectral=.56+.44*cos(6.283*(vec3(.0,.67,.33)+t*3.7+ray.y*.28));
        vec3 steel=mix(vec3(.34,.38,.48),vec3(.96,.95,.93),smoothstep(.12,.88,uv.y));
        steel+=.105*foilGrain-.21*softBand(t+.25,.013,.15);
        outgoingLight=steel*.83+min(outgoingLight*.38,vec3(.28))+glint*(spectral*.76+.032);
        #include <opaque_fragment>`)},t}print(e,t){e.customProgramCacheKey=()=>"pad-ink",e.onBeforeCompile=i=>{Object.assign(i.uniforms,this.uniforms,{uPrint:{value:t}}),i.fragmentShader=jn+`
uniform float uPrint;
`+i.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          vec2 p=vMapUv*vec2(1.,.7);
          float fine=texture2D(uGrain,p*1.6).r;
          float cloud=texture2D(uGrain,p*.048).g;
          float fade=clamp(uWear*uPrint*(.20+cloud*.23+smoothstep(.73,.9,fine)*.43),0.,.88);
          diffuseColor.a*=1.-fade;
          diffuseColor.rgb*=1.-vec3(.02,.08,.17)*fade;
        `)}}install(e,t){const i=t==="cart";i&&(e.userData.resin={value:0},e.userData.glitter={value:0});const a=t==="shell",s={value:0};return e.userData.offset=s,e.customProgramCacheKey=()=>"finish-"+t,e.onBeforeCompile=o=>{Object.assign(o.uniforms,this.uniforms,{uSeed:s}),o.vertexShader=`varying vec3 vPart;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPart = position;`),a&&(o.vertexShader=`varying vec3 vCoverEye;
`+o.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vCoverEye=(-mvPosition.xyz)*mat3(modelViewMatrix);
        `)),t==="button"&&(o.vertexShader=`varying vec3 vCapX,vCapY;
`+o.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vCapX=normalize(normalMatrix[0]);vCapY=normalize(normalMatrix[1]);
        `),o.fragmentShader=`varying vec3 vCapX,vCapY;
`+o.fragmentShader.replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          #ifdef USE_NORMALMAP
            // Broad mould radius on the original cross. Keep the centre cup
            // and shallow arrows from the FBX tangent map inside the bevel.
            vec2 pCap=vPart.xy-vec2(-.5352,.07565);
            if(uHorizontal>.5 && length(pCap)<.118 && vPart.z>.104){
              vec2 a=abs(pCap);
              float tip=max(a.x,a.y);
              float margin=min(.0965-tip,.037-min(a.x,a.y));
              vec2 signs=sign(pCap);
              vec2 slope=signs*(smoothstep(.088,.098,a)+smoothstep(.030,.039,a)*(1.-step(.038,a))*step(.036,a.yx));
              float inArrow=smoothstep(.023,.036,tip)*(1.-smoothstep(.079,.088,tip));
              normal=normalize(mix(normal,nonPerturbedNormal,.52*inArrow*smoothstep(.006,.013,margin))
                     +.53*(vCapX*slope.x+vCapY*slope.y));
            }
          #endif`)),i&&(o.uniforms.uResin=e.userData.resin,o.uniforms.uGlitter=e.userData.glitter,o.uniforms.uGlintTime=this.glintTime,o.uniforms.uBoard=this.circuit,o.uniforms.uSlotWear=this.slotWear,o.uniforms.uCardSpace=this.cardSpace,o.vertexShader=`varying vec3 vCartView,vCartX;
`+o.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vCartX=normalize(normalMatrix[0]);
          vCartView=(vec4(-mvPosition.xyz,0.)*modelViewMatrix).xyz;
        `),o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec3 formNormal=normal;
          normal=normalize(normal + vCartX*slot.slope.x + cross(vCartX,normal)*slot.slope.y);
        `)),o.fragmentShader=jn+(a?fl:"")+(i?d0:"")+`
uniform float uSeed;
varying vec3 vPart;
`+o.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          Surface finish = surfaceAt(${i?"vPart*1.87+vec3(.3*uSeed,.25*uSeed,0.)":"vPart"});
          ${i?c0:r0}
        `).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          #ifdef USE_ROUGHNESSMAP
            // Preserve each material's base roughness. Use the original
            // deviation about the mould's median, then add handling polish.
            roughnessFactor = roughness + (texelRoughness.g-.4)*(.59+.24*min(uWear,1.5));
          #endif
          roughnessFactor = clamp(roughnessFactor + .095*finish.fine
            + .13*finish.mottling*uWear + .38*finish.cut + .22*finish.dirt
            - .23*finish.smoothArea,.16,.9);
          ${i?"roughnessFactor=mix(mix(roughnessFactor,.19+.62*slot.frost,slot.area),.214,polish);":""}
          ${t==="button"?"roughnessFactor=clamp(roughnessFactor+.065,.325,.78);":""}
        `).replace("#include <opaque_fragment>",`
          vec3 reflected = reflect(-normalize(vViewPosition), normal);
          float band = softBand(reflected.x+.52*reflected.y-.16*uPointer.x+.23,.012,.13);
          outgoingLight += vec3(.92,.93,1.)*band*(.028+finish.smoothArea*.092+finish.cut*.28);
          ${a?`
            outgoingLight += finish.cut*.085;
            #ifdef USE_ROUGHNESSMAP
              outgoingLight=grille(outgoingLight,vRoughnessMapUv,vPart,finish.fine);
              #ifdef USE_TRANSMISSION
                outgoingLight+=resinLight(normal,normalize(vViewPosition),diffuseColor.rgb,1.35,transmission);
              #endif
              outgoingLight += vec3(.13)*smoothstep(.035,.33,texelRoughness.r-texelRoughness.g);
              outgoingLight=caseDetail(outgoingLight,vPart,reflected,finish)+screenSpill(vPart);
            #endif
          `:""}
          ${i?"outgoingLight=mouldedType(castResin(outgoingLight,diffuseColor.rgb,vPart,reflected,finish.fine,slot.frost),vPart,formNormal,nonPerturbedNormal,reflected,slot);":""}
          ${i?"outgoingLight*=.12+.88*uSun.x;outgoingLight+=uSun.y*vec3(.25,.09,.026)*softBand(reflected.x+.35,.065,.24);":""}
          ${t==="button"?l0:""}
          #include <opaque_fragment>
        `)},e}dispose(){this.uniforms.uContact.value.dispose(),this.uniforms.uGrain.value.dispose(),this.slotWear.value.dispose()}}const or={glacier:{color:"#797fae",attenuation:"#5E6598",translucent:!0,roughness:.28,transmission:.72,opacity:.68,fresnelColor:"#CFD6F4",accentColor:"#181B22",buttonColor:"#c4c3cd",darkButtonColor:"#c2c1ca"},warmgrey:{color:"#C9C4B8",attenuation:"#B6AFA1",translucent:!1,roughness:.56,transmission:0,opacity:1,fresnelColor:"#EBE6DA",accentColor:"#6D6963",buttonColor:"#8D2248",darkButtonColor:"#333136"},custom:{color:"#7EA8C8",attenuation:"#5882A4",translucent:!0,roughness:.28,transmission:.68,opacity:.48,fresnelColor:"#DCEEFF",accentColor:"#1C2530",buttonColor:"#D0D6DC",darkButtonColor:"#B0B8C2"}};class h0{constructor(){this.aoMap=null,this.pcbMap=null,this.finish=new u0,this.fallbackPcbMap=this._createFallbackPcbTexture(),this.shellMatPhysical=new dn({color:new Ee("#9BA3BE"),metalness:0,roughness:.28,ior:1.49,thickness:.052,transmission:.72,attenuationColor:new Ee("#747DA0"),attenuationDistance:1.35,transparent:!0,opacity:1,depthWrite:!0,side:an,envMapIntensity:1.15,clearcoat:.18,clearcoatRoughness:.3}),this.shellMatOpaque=new Et({color:new Ee("#C9C4B8"),metalness:.02,roughness:.56,side:an,envMapIntensity:.78}),this.shellMatFresnel=this._createFresnelShaderMaterial(),this.accentMat=new Et({color:new Ee("#1B1E26"),metalness:.08,roughness:.24,envMapIntensity:1.1}),this.pcbMat=new Et({map:this.fallbackPcbMap,color:new Ee("#a7accb"),roughness:.54,metalness:.16,side:tn,envMapIntensity:.72}),this.buttonLightMat=new Et({color:new Ee("#C5C8CE"),roughness:.42,metalness:.02,envMapIntensity:.82}),this.buttonDarkMat=new Et({color:new Ee("#B3B7BE"),roughness:.46,metalness:.02,envMapIntensity:.78}),this.shoulderMat=new Et({color:new Ee("#CFD2D8"),roughness:.44,metalness:.02,envMapIntensity:.85}),this.ledMat=new Et({color:new Ee("#2B352D"),emissive:new Ee("#4AF572"),emissiveIntensity:0,roughness:.22,metalness:0}),n0(this.ledMat,this.finish.uniforms),this.cartSlotMat=new Et({color:new Ee("#181B22"),roughness:.62,metalness:.2}),this.finish.install(this.buttonLightMat,"button"),this.finish.install(this.buttonDarkMat,"button"),this.finish.install(this.shoulderMat,"button"),this.finish.install(this.shellMatPhysical,"shell"),this.finish.install(this.shellMatOpaque,"shell"),this.bezelPrint=this._createBezelPrint(),this.currentExpB="fresnel",this.currentShell="glacier",this.currentCustomColor="#7EA8C8",this._tmpColor=new Ee}_createFresnelShaderMaterial(){return new vt({transparent:!0,depthWrite:!0,side:an,uniforms:{...this.finish.uniforms,...this.finish.mouldUniforms,uBaseColor:{value:new Ee("#9BA3BE")},uFresnelColor:{value:new Ee("#D8DFF4")},uKeyDir:{value:new Q(.45,.72,.82).normalize()},uFillDir:{value:new Q(-.62,.25,.62).normalize()},uRimDir:{value:new Q(-.55,.42,-.58).normalize()},uAoMap:{value:null},uHasAo:{value:0},uTranslucent:{value:1},uOpacity:{value:.52},uInside:{value:null},uDepth:{value:null},uResolution:{value:new Qe},uLens:{value:new Q}},vertexShader:`
        #ifdef HAS_UV1
          attribute vec2 uv1;
        #endif
        varying vec3 vPart;
        varying vec2 vMouldUV;
        varying vec3 vCoverEye;
        varying vec2 vUvAo;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        void main() {
          vPart = position;
          vMouldUV = uv;
          #ifdef HAS_UV1
            vUvAo = uv1;
          #else
            vUvAo = uv;
          #endif
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vCoverEye=(cameraPosition-wp.xyz)*mat3(modelMatrix);
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        ${jn}
        ${dl}
        ${fl}
        uniform vec3 uBaseColor;
        uniform vec3 uFresnelColor;
        uniform vec3 uKeyDir;
        uniform vec3 uFillDir;
        uniform vec3 uRimDir;
        uniform sampler2D uAoMap;
        uniform float uHasAo;
        uniform float uTranslucent;
        uniform float uOpacity;
        uniform sampler2D uInside;
        uniform sampler2D uDepth;
        uniform vec2 uResolution;
        uniform vec3 uLens; // near, far, focal length in interior texels

        // A close screw boss keeps its silhouette, while traces deeper down
        // lose detail. The aperture grows in screen pixels as the camera nears.
        vec4 interior(float polish, float rim, float grain) {
          vec2 uv = gl_FragCoord.xy / uResolution;
          float z = texture2D(uDepth,uv).r;
          float behind = uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x));
          float gap = max(0.,1.-1./(gl_FragCoord.w*behind));
          float radius = clamp(gap*uLens.z*(.106+.071*rim-.026*polish),1.32,5.4);
          if (z >= .99999) radius = 2.9;
          float lod = max(0.,log2(radius)-.32);
          vec2 stepUV = radius/vec2(textureSize(uInside,0));
          uv += stepUV*vec2(.26,-.19)*grain;
          vec4 c = textureLod(uInside,uv,lod)*.28;
          vec2 a = stepUV*vec2(.67,.26), b = stepUV*vec2(-.26,.67);
          c += .18*(textureLod(uInside,uv+a,lod)+textureLod(uInside,uv-a,lod));
          c += .18*(textureLod(uInside,uv+b,lod)+textureLod(uInside,uv-b,lod));
          return c;
        }

        varying vec3 vPart;
        varying vec2 vUvAo;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;

        void main() {
          Surface finish = surfaceAt(vPart);
          vec3 N = mouldNormal(vWorldPos,normalize(vWorldNormal),.66);
          vec2 finishRG = mouldFinish();
          float textureRough = finishRG.x*(.66+.30*min(uWear,1.5));
          vec3 V = normalize(cameraPosition-vWorldPos);
          vec3 R = reflect(-V,N);
          float ndv = clamp(dot(N,V),0.,1.);
          float rim = pow(1.-ndv,2.25);
          float ao = mix(1.,texture2D(uAoMap,vUvAo).r,uHasAo);
          float slope = 1.-abs(N.z);
          float front = smoothstep(.025,.076,vPart.z)*uHorizontal;
          // Light travelling farther inside a curved edge picks up more resin tint.
          vec2 q = abs(vPart.xy);
          float wall = smoothstep(.613,.729,abs(vPart.x))*uHorizontal;
          float lip = smoothstep(.29,.39,vPart.y)*uHorizontal;
          float slot = lip*(1.-smoothstep(.283,.312,q.x))*step(vPart.z,-.01);
          float path = 1.+1.8*rim+.72*wall+.27*lip+.32*(1.-ao);
          float thickness = 1.-pow(1.-uOpacity,path);
          float faceLight = .20 + .38*max(0.,dot(N,uKeyDir))
            + .19*max(0.,dot(N,uFillDir)) + .13*max(0.,dot(N,uRimDir));
          // Contact shadows at the lens seam and the main controls.
          float bezel = (1.-smoothstep(.361,.413,q.x))*(1.-smoothstep(.255,.336,q.y));
          float dpad = length(vPart.xy-vec2(-.536,.076));
          vec2 ab = vPart.xy-vec2(.532,.062);
          ab = mat2(.95,-.31,.31,.95)*ab;
          float buttons = length(vec2(max(0.,abs(ab.x)-.072),ab.y));
          float groove = .77*softBand(dpad-.123,.001,.009)+.81*softBand(buttons-.072,.001,.008);
          float cavities = clamp(front*(bezel*.48+groove*.46)+(1.-ao)*.54,0.,.8);
          float contacts = finish.smoothArea;
          float age = clamp(uWear*(.25+.24*finish.mottling+.115*wall+.092*lip),0.,.86);
          vec3 resin = mix(uBaseColor,uFresnelColor,.105*uTranslucent);
          resin = mix(resin,vec3(dot(resin,vec3(.27,.61,.12)))*vec3(1.12,1.,.91),age);
          resin *= 1.+finish.mottling*.051*uWear + finish.fine*(.116-.042*contacts);
          float frost = uTranslucent*clamp(.92-.39*contacts+.78*textureRough,.26,1.15);
          resin = mix(resin,vec3(dot(resin,vec3(.28,.6,.12)))*vec3(.89,.96,1.16),frost*.365);
          vec3 color = resin*faceLight*(1.-.91*cavities)*(1.-.24*contacts);
          color *= .85+.19*smoothstep(-.4,.34,vPart.y);
          color *= 1.-.18*wall-.16*slot;
          color *= 1.-min(finish.dirt*.68,.72);

          // A large diffusion panel and a narrower strip catch the tool marks
          // as the case pitches. Polished grips have a tighter specular lobe.
          float specX = R.x+.51*R.y-uPointer.x*.24-uPointer.y*.15;
          float scatter = clamp(.21-.103*contacts+finish.mottling*.048+.48*textureRough,.063,.42);
          float upper = softBand(specX-.39,.036,scatter+frost*.144);
          float bounce = softBand(R.x-.38*R.y+.34-uPointer.x*.15,.022,.14+.117*frost);
          float strip = softBand(specX-.277,.002,.017+.035*(1.-contacts));
          vec3 light = vec3(.91,.93,1.)*(upper*.095+strip*.033+bounce*.049);
          light += vec3(.94,.89,.79)*pow(max(0.,R.y),14.)*.22;
          light += vec3(.54,.68,.92)*softBand(abs(R.x)-.84,.014,.084)*.22;
          light += uFresnelColor*(.22*rim+.12*slope);
          float keyGlint = length((R.xy-vec2(.325,.165)-uPointer*.125)*vec2(.8,1.1));
          light += vec3(.18,.174,.16)*softBand(keyGlint,.03,.211);
          light += vec3(.038,.058,.097)*softBand(R.x+.37-R.y*.2,.03,.16);
          float sparkle = (.87+.14*finish.fine+.31*contacts)*clamp(1.-1.35*textureRough,.41,1.52);
          #ifdef SUN_WINDOW
            // Rough moulding returns a broad window, worn grips a narrower one.
            vec3 ray=R+vec3(-.036*uPointer.x,.022*uPointer.y,0.);
            vec3 spec=windowLight(ray,clamp(4.0+1.42*frost-1.12*contacts,3.,5.85));
            vec3 room=windowLight(N,6.1);
            light=light*.62+spec*vec3(.060,.049,.041)*(.82+.62*rim);
            color+=resin*(room-.81)*.028*(1.-cavities);
          #endif
          color += light*sparkle*(1.-cavities*.56)*(1.-.48*frost);
          color *= 1.-.13*frost;
          float abrasion = finish.cut*(.094+.21*upper+.15*bounce+.26*rim+.11*wall);
          abrasion += uWear*max(finish.fine-.23,0.)*.35*(wall+rim+.26*lip);
          color += vec3(.85,.88,.93)*abrasion;
          color += vec3(.37,.28,.20)*max(0.,finish.dirt-.44)*.28;
          float alpha = clamp(thickness-.086*contacts+.038*finish.mottling
            +.13*finish.cut+.20*rim+.09*upper,.38,.98);
          if (uTranslucent > .5) {
            vec4 sampleColor = interior(contacts-1.7*textureRough,rim,finish.fine);
            // The dark back wall also scatters into the gaps between components.
            vec3 transmitted = sampleColor.rgb+vec3(.054,.058,.084)*(1.-sampleColor.a);
            transmitted = transmitted/(.66+transmitted);
            transmitted = mix(transmitted,vec3(dot(transmitted,vec3(.21,.72,.07))),.32);
            transmitted *= mix(vec3(.78),resin,.38);
            float haze = clamp(alpha-.112+.039*frost,.39,.95);
            // Let the dark rim of the boss and its lighter core read through
            // the face. It moves with the assembly, including at shelf tilt.
            float behind=uLens.x*uLens.y/(uLens.y-texture2D(uDepth,gl_FragCoord.xy/uResolution).r*(uLens.y-uLens.x));
            float spacing=max(0.,1.-1./(gl_FragCoord.w*behind))*uLens.z;
            float contact=front*(1.-smoothstep(5.,19.,spacing))*sampleColor.a;
            color=mix(transmitted,color,haze-.07*contact);
            color+=resinLight(N,V,resin,path,1.-.53*contact-.46*cavities);
            color *= 1.+finish.fine*.048*frost;
            // The moulded rim picks up a soft line inside the perimeter.
            // Distances follow the top, side, chin and corner of this shell.
            float side = .701-.089*vPart.y-q.x;
            float bottom = vPart.y+.402-.225*q.x*q.x-.034*smoothstep(.316,.659,q.x);
            float top = .402-vPart.y-.088*smoothstep(.316,.624,q.x);
            float edge = max(0.,min(min(side,min(top,bottom)),(.932-q.x+vPart.y)*.70));
            float shoulder = (1.-smoothstep(.0,.047,edge))*front;
            float shine = softBand(edge-.007,.0008,.003)*front;
            color *= 1.-.24*shoulder;
            color += vec3(.065,.071,.094)*shine*(.47+wall+upper);
            color += vec3(.052,.06,.086)*softBand(edge-.019,.004,.024)*front*(.27+upper+bounce);
            alpha = 1.;
          }
          if(uMould>.5)color=grille(color,vMouldUV,vPart,finish.fine);
          color += vec3(.156,.161,.18)*finishRG.y;
          color=caseDetail(color,vPart,R,finish)+screenSpill(vPart);
          // Dawn travels left to right across the case and roughened edges.
          float line=softBand(vPart.x+.24*vPart.y+1.16-uSun.z*2.32,.02,.24);
          float lightSide=smoothstep(.29,.68,abs(vPart.x));
          vec3 hue=mix(vec3(1.,.39,.09),vec3(.066,.51,1.),smoothstep(-.44,.45,vPart.x));
          float mount=(.027+.17*rim+.045*abs(N.x))*lightSide;
          // Raking afternoon light across the upper left grip. Keep the LCD neutral.
          float windowKey=(1.-smoothstep(.06,.55,length(vPart.xy-vec2(-.62,.27))));
          color+=vec3(.33,.142,.024)*windowKey*(.51+.9*rim+.34*abs(N.x))*uSun.w;
          color*=.085+.915*uSun.x;
          color+=hue*(mount*uSun.w*(.9+1.9*uSun.y)+line*(.06+.33*rim));
          color+=vec3(.31,.19,.106)*uSun.y*softBand(abs(vPart.x)-.346,.015,.11);

          gl_FragColor = vec4(max(color,vec3(.0)),mix(1.,alpha,uTranslucent));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `})}_createBezelPrint(){return new vt({name:"Mat_BezelAccent",uniforms:this.finish.uniforms,vertexShader:`
        varying vec3 vPart;
        void main(){
          vPart=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,fragmentShader:`
        ${jn}
        varying vec3 vPart;
        void main(){
          Surface f=surfaceAt(vPart);
          vec2 d=abs(vPart.xy-vec2(-.001795,.045664))-vec2(.318548,.211817);
          float seal=softBand(max(d.x,d.y)-.0019,.00042,.00115);
          vec3 color=vec3(.006,.007,.012)*(1.+f.fine*.18+.17*f.mottling*uWear);
          color+=vec3(.019,.022,.026)*seal;
          gl_FragColor=vec4(color,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `})}_createFallbackPcbTexture(){const e=document.createElement("canvas");e.width=256,e.height=160;const t=e.getContext("2d");t.fillStyle="#242b33",t.fillRect(0,0,256,160),t.strokeStyle="#3c4654",t.lineWidth=2;for(let a=14;a<246;a+=14)t.beginPath(),t.moveTo(a,14),t.lineTo(a,146),t.stroke();t.fillStyle="#14181f",t.fillRect(88,52,68,52),t.fillStyle="#8b95a6",t.font="bold 10px monospace",t.fillText("SUNAMI-01",93,82);const i=new zn(e);return i.flipY=!1,i.colorSpace=Wt,i.needsUpdate=!0,i}bindMould(e,t){const i=this.finish.mouldUniforms,a=e?.normal||null,s=e?.roughness||null;if(!(i.uMouldNormal.value===a&&i.uMouldRoughness.value===s)){i.uMouldNormal.value=a,i.uMouldRoughness.value=s,i.uMould.value=+(!!a&&!!s);for(const o of[this.shellMatPhysical,this.shellMatOpaque,this.buttonLightMat,this.buttonDarkMat,this.shoulderMat,t]){o.normalMap=a,o.roughnessMap=s;const r=o===this.shellMatPhysical||o===this.shellMatOpaque?.66:o===t?.7:1.05;o.normalScale.set(r,-r),o.needsUpdate=!0}}}setTextures({aoMap:e,pcbMap:t,aoChannel:i=0}){const a=e||null,s=t||null,o=i===1?1:0,r=a!==this.aoMap||+!!this.shellMatFresnel.defines.HAS_UV1!==o,c=s!==this.pcbMap;if(!r&&!c)return;this.aoMap=a,this.aoMap&&(this.aoMap.channel=i,this.aoMap.flipY=!1,this.aoMap.needsUpdate=!0),this.pcbMap=s,this.pcbMap&&(this.pcbMap.flipY=!1,this.pcbMap.needsUpdate=!0);const l=this.pcbMap||this.fallbackPcbMap;if((c||!this.pcbMat.map)&&(this.pcbMat.map=l,this.pcbMat.needsUpdate=!0),r){this.shellMatPhysical.aoMap=this.aoMap,this.shellMatPhysical.aoMapIntensity=this.aoMap?.68:0,this.shellMatPhysical.needsUpdate=!0,this.shellMatOpaque.aoMap=this.aoMap,this.shellMatOpaque.aoMapIntensity=this.aoMap?.72:0,this.shellMatOpaque.needsUpdate=!0;const f=this.shellMatFresnel.uniforms;f.uAoMap.value=this.aoMap,f.uHasAo.value=this.aoMap?1:0,+!!this.shellMatFresnel.defines.HAS_UV1!==o&&(o?this.shellMatFresnel.defines.HAS_UV1=1:delete this.shellMatFresnel.defines.HAS_UV1,this.shellMatFresnel.needsUpdate=!0)}}getShellMaterial(){return this._getResolvedPreset().translucent?this.currentExpB==="physical"?this.shellMatPhysical:this.shellMatFresnel:this.currentExpB==="fresnel"?this.shellMatFresnel:this.shellMatOpaque}_getResolvedPreset(){const e=or[this.currentShell]||or.glacier;if(this.currentShell!=="custom")return e;this._tmpColor.set(this.currentCustomColor||e.color);const t=this._tmpColor.clone().multiplyScalar(.75),i=this._tmpColor.clone().lerp(new Ee("#ffffff"),.56);return{...e,color:`#${this._tmpColor.getHexString()}`,attenuation:`#${t.getHexString()}`,fresnelColor:`#${i.getHexString()}`}}applyConfig({expB:e,shell:t,customColor:i,wear:a,form:s}){a&&this.finish.setLevel(a),s&&(this.finish.uniforms.uHorizontal.value=+(s==="gba")),e&&(this.currentExpB=e),t&&(this.currentShell=t),i&&(this.currentCustomColor=i);const o=this._getResolvedPreset(),r=this.shellMatPhysical.transparent;this.shellMatPhysical.color.set(o.color).lerp(this._tmpColor.set(o.fresnelColor),.34),this.shellMatPhysical.attenuationColor.set(o.attenuation),this.shellMatPhysical.roughness=o.roughness,this.shellMatPhysical.transmission=o.translucent?o.transmission:0,this.shellMatPhysical.transparent=o.translucent,this.shellMatPhysical.opacity=1,r!==o.translucent&&(this.shellMatPhysical.needsUpdate=!0),this.shellMatOpaque.color.set(o.color),this.shellMatOpaque.roughness=o.roughness;const c=this.shellMatFresnel.transparent,l=this.shellMatFresnel.uniforms;return l.uBaseColor.value.set(o.color),l.uFresnelColor.value.set(o.fresnelColor),l.uTranslucent.value=o.translucent?1:0,l.uOpacity.value=o.translucent?Math.min(o.opacity??.52,.78):1,this.shellMatFresnel.transparent=o.translucent,this.shellMatFresnel.depthWrite=!0,this.shellMatFresnel.side=an,c!==o.translucent&&(this.shellMatFresnel.needsUpdate=!0),this.accentMat.color.set(o.accentColor),this.buttonLightMat.color.set(o.buttonColor),this.buttonDarkMat.color.set(o.darkButtonColor),this.shoulderMat.color.set(this.currentShell==="warmgrey"?"#A5A095":"#CFD2D8"),this.getShellMaterial()}setLedState(e,t=0){this.finish.uniforms.uLamp.value=e==="off"?0:e==="boot"?.89+.055*Math.sin(t*7):.75+.035*Math.sin(t*2.4),e==="off"?(this.ledMat.emissiveIntensity=0,this.ledMat.color.set("#3A3F45")):e==="boot"?(this.ledMat.color.set("#4AF572"),this.ledMat.emissive.set("#4AF572"),this.ledMat.emissiveIntensity=1.8+Math.sin(t*7)*.35):(this.ledMat.color.set("#4AF572"),this.ledMat.emissive.set("#4AF572"),this.ledMat.emissiveIntensity=1.35+Math.sin(t*2.4)*.18)}dispose(){this.finish.dispose(),this.bezelPrint.dispose(),this.fallbackPcbMap.dispose(),this.shellMatPhysical.dispose(),this.shellMatOpaque.dispose(),this.shellMatFresnel.dispose(),this.accentMat.dispose(),this.pcbMat.dispose(),this.buttonLightMat.dispose(),this.buttonDarkMat.dispose(),this.shoulderMat.dispose(),this.ledMat.dispose(),this.cartSlotMat.dispose()}}class p0{constructor(e,t){this.cap=e,this.rod=t,this.origin=e.position.clone(),this.rodRest=t.position.clone();const{axle:i,contact:a,normal:s,travel:o,headRadius:r}=e.userData;this.pivot=new Q(...i),this.axis=new Q(...s);const c=new Q(...a).sub(this.pivot);this.lever=c.x*this.axis.y-c.y*this.axis.x,this.offset=c.dot(this.axis)-r;const{lever:l,offset:f}=this,u=Math.sqrt(l*l-(2*f-o)*o);this.arc=2*Math.atan(-o/(l+Math.sign(l)*u))}setPress(e){const t=this.arc*e;this.cap.rotation.z=t,this.cap.position.copy(this.pivot).applyQuaternion(this.cap.quaternion).negate().add(this.pivot).add(this.origin);const i=this.lever*Math.tan(t)+this.offset*(1/Math.cos(t)-1);this.rod.position.copy(this.rodRest).addScaledVector(this.axis,i)}}const Fa={Up:[0,1],Down:[0,-1],Left:[-1,0],Right:[1,0]};class m0{constructor(e){const t=e.parent;e.updateWorldMatrix(!0,!0);const i=new nn().setFromObject(e),a=this.pivot=new Lt;a.name="DPadHinge",t.worldToLocal(i.getCenter(a.position)),t.add(a),e.position.sub(a.position),a.add(e),this.rest=a.position.z,this.tilt=new Qe}directionAt(e){const t=this.pivot.worldToLocal(e.clone());return Math.abs(t.x)>Math.abs(t.y)?t.x>0?"Right":"Left":t.y>0?"Up":"Down"}setPress(e,t){this.tilt.set(e,t).clampLength(0,1);const i=Ft.degToRad(6.6);this.pivot.rotation.set(-this.tilt.y*i,this.tilt.x*i,0),this.pivot.position.z=this.rest-.0026*this.tilt.length()}}const Yi=(n,e)=>e*Math.tanh(n/e);class g0{keys=new Map;pitch=new ci;yaw=new ci;roll=new ci;depth=new ci;moving=!1;constructor(e,t){this.entry=e;const{nodes:i,group:a,shellLocalBox:s}=e,o=s.getSize(new Q),r=new nn,c=new Q;a.updateMatrixWorld(!0);for(const l of["BtnA","BtnB","BtnStart","BtnSelect","BtnL","BtnR",...Object.keys(Fa)]){const f=Fa[l],u=i[f?"DPad":l];if(!u)continue;a.worldToLocal(r.setFromObject(u).getCenter(c));const d=2*(c.x+(f?.[0]||0)*o.x*.047)/o.x,p=2*(c.y+(f?.[1]||0)*o.x*.047)/o.y,g=l==="BtnStart"||l==="BtnSelect",S=!!e.shoulders?.[l],h=g?.54:f?.86:1,m=E=>t(E?"key-down":"key-up",g?"rubber":S?"switch":"pad");this.keys.set(l,new el(m,g,E=>{const A=(E?1:-.43)*h;this.yaw.velocity+=d*A*(S?.42:1.52),this.pitch.velocity-=p*A*.96,this.roll.velocity-=d*A*(S?.6:.2),this.depth.velocity-=A*.7}))}}press(e,t){const i=this.keys.get(e);i&&(i.press(t),this.moving=!0)}release(e){for(const t of this.keys.values())t.held.has(e)&&(t.release(e),this.moving=!0)}hover(e){if(this.hovered!==e){this.hovered=e;for(const[t,i]of this.keys)i.hover=t===e;this.moving=!0}}reset(){this.hovered=null;for(const e of this.keys.values())e.reset();this.settle()}settle(){this.moving=!0,this.update(0,!1,!0)}update(e,t,i){if(!this.moving)return;const{group:a,nodes:s,nodeBasePos:o,shoulders:r,pad:c}=this.entry;this.moving=!1;for(const[l,f]of this.keys){const u=f.step(e,i);f.moving&&(this.moving=!0),!Fa[l]&&(r?.[l]?r[l].setPress(Math.max(0,u)):s[l].position.z=o[l].z-u*(f.soft?.011:.014))}if(c){const l=f=>this.keys.get(f).spring.value;c.setPress(l("Right")-l("Left"),l("Up")-l("Down"))}for(const l of[this.pitch,this.yaw,this.roll,this.depth])!t||i?l.snap():l.step(e,0,34,.56)&&(this.moving=!0);a.rotation.set(Yi(this.pitch.value,.021),Yi(this.yaw.value,.026),Yi(this.roll.value,.011)),a.position.z=Yi(this.depth.value,.016)}}function v0(n,e){return new vt({name:"Mat_ScreenLCD",uniforms:{...e.uniforms,uMap:{value:n},uBloom:{value:Kt.bloom},uLcdGrid:{value:.06},uRise:{value:new Q(1,1,1)},uMaskStrength:{value:document.documentElement.dataset.mask==="off"?0:document.documentElement.dataset.mask==="strong"?1.5:1},uWindow:{value:new yt},uGap:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec2 vPanel;
      varying vec3 vView;
      void main() {
        vPanel=position.xy;
        vUv=uv;
        vec4 p=modelViewMatrix*vec4(position,1.);
        vView=-p.xyz*normalMatrix;
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      uniform sampler2D uMap, uGrain;
      uniform bool uBloom;
      uniform float uLcdGrid,uGap,uMaskStrength;
      uniform vec3 uRise;
      uniform vec4 uWindow;
      varying vec2 vUv;
      varying vec2 vPanel;
      varying vec3 vView;
      void main() {
        vec3 V=normalize(vView);
        float grazing=1.-clamp(V.z,0.,1.);
        vec2 uv=vUv;
        vec2 d=vec2(.1);
        if(uGap>0.) {
          // Window and LCD have different extents. Keep the artwork inside
          // the print at rest and leave an inactive polarizer around it.
          vec2 relative=vPanel-uWindow.xy;
          vec2 halfSize=uWindow.zw*.5;
          uv=.5+relative*vec2(1.,-1.)/(uWindow.zw+vec2(.007));
          d=halfSize-abs(relative);
        }
        vec2 res=vec2(textureSize(uMap,0));
        vec2 fw=max(fwidth(uv)*res,.001);
        vec2 point=uv*res;
        vec2 nearest=(floor(point)+.5)/res;
        vec2 coord=mix(nearest,uv,smoothstep(vec2(.55),vec2(1.),fw));
        vec3 c=textureLod(uMap,clamp(coord,0.,1.),max(0.,log2(max(fw.x,fw.y)))).rgb;
        // Gather two levels of the LCD mip pyramid in linear light.
        if(uBloom){
          vec3 fine=textureLod(uMap,uv,2.35).rgb;
          vec3 wide=textureLod(uMap,uv,4.75).rgb;
          vec3 l=vec3(.2126,.7152,.0722);
          vec3 glow=.34*fine*smoothstep(.17,.68,dot(fine,l))
                    +.23*wide*smoothstep(.07,.44,dot(wide,l));
          c+=glow*(1.-.68*c)*smoothstep(0.,.018,min(d.x,d.y));
        }
        vec2 pixel=uv*vec2(240.,160.);
        // Integrate periodic lines over the fragment footprint. Suppress
        // unresolvable RGB stripes during camera movement and downsampling.
        vec2 cell=fwidth(pixel);
        vec2 fade=1.-smoothstep(vec2(.32),vec2(.64),cell);
        vec2 lattice=cos(6.2831853*pixel)*fade;
        vec3 rgb=cos(6.2831853*pixel.x+vec3(.0,2.094,4.188))*(1.-smoothstep(.22,.45,cell.x));
        float grain=texture2D(uGrain,uv*vec2(2.1,1.4)).r-.5;
        float fleck=textureLod(uGrain,(floor(pixel)+.5)/256.,0.).g-.5;
        float amount=clamp(uLcdGrid*16.67,0.,1.43)*uMaskStrength;
        c*=1.+amount*(.19*grain+.082*fleck-.092*lattice.x-.132*lattice.y+.058*rgb-.057);
        c+=amount*vec3(.004,.006,.006)*(.85+grain);
        // Row drivers settle from top to bottom over the first backlight
        // cycle. Sample the existing art, without changing the logo clock.
        vec2 rim=abs(uv*2.-1.);
        c*=1.-.155*amount*uRise.y*smoothstep(.67,1.75,dot(rim,rim));
        if(uRise.x<1.){
          float front=uRise.x*1.52-.24-floor(uv.y*160.)/160.;
          float row=smoothstep(-.24,.24,front);
          float tail=1.-smoothstep(.0,.15,abs(front));
          vec3 transmission=vec3(.17,.29,.37)+row*vec3(.83,.71,.63);
          c=mix(c,c*transmission+tail*vec3(.12,.23,.28),min(1.,amount*uRise.z));
        }
        if(uGap>0.) {
          float border=min(d.x,d.y);
          float shade=min(d.x,d.y+sign(vPanel.y)*-.004);
          vec3 polarizer=vec3(.021,.032,.032)+max(0.,grain)*.014;
          c=mix(c,polarizer,clamp(grazing*.54,0.,.47));
          c=mix(polarizer,c,smoothstep(-.003,.001,border));
          c*=.55+.45*smoothstep(-.005,uGap*.61,shade);
          c+=vec3(.042,.052,.049)*(1.-smoothstep(.0,.002,abs(border+.006)));
        }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }
    `})}function _0(n,e){return new vt({name:"Mat_BezelRim",uniforms:{...n.uniforms,...n.mouldUniforms,uPanel:{value:e},uBloom:{value:Kt.bloom},uAperture:{value:new yt},uDepthRange:{value:new Qe}},transparent:!0,depthWrite:!1,side:an,vertexShader:`
      varying vec2 vMouldUV;
      varying vec3 vPart,vNormal,vEye;
      varying float vSide;
      void main(){
        vMouldUV=uv;
        vPart=position;
        vNormal=normalMatrix*normal;
        vSide=1.-abs(normal.z);
        vec4 p=modelViewMatrix*vec4(position,1.);
        vEye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      ${jn}
      ${dl}
      uniform vec2 uDepthRange;
      uniform vec4 uAperture;
      uniform bool uBloom;
      uniform sampler2D uPanel;
      varying vec3 vPart,vNormal,vEye;
      varying float vSide;
      void main(){
        Surface f=surfaceAt(vPart);
        vec3 N=mouldNormal(-vEye,normalize(vNormal),.18), V=normalize(vEye);
        float smudge=mouldFinish().x*(.34+.66*min(uWear,1.5));
        vec3 R=reflect(-V,N);
        float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);
        float z=clamp((vPart.z-uDepthRange.x)/(uDepthRange.y-uDepthRange.x),0.,1.);
        float slope=R.x-.52*R.y+.245*uPointer.x+.106*uPointer.y;
        float panel=softBand(slope+.197,.044,max(.06,.148+.27*smudge));
        float bar=softBand(slope+.257,.015,.026);
        // A second, fainter reflection from the inner face is displaced
        // by the round trip through the cover. Use the measured thickness.
        vec3 ray=refract(-V,N,1./1.51);
        float offset=2.*(uDepthRange.y-uDepthRange.x)/max(.45,abs(dot(ray,N)));
        float shift=offset*dot(ray+N,vec3(1.,-.52,0.))*3.85;
        float reflected=softBand(slope+.257+shift,.012,.022);
        float fill=softBand(slope-.373,.02,.155);
        float rough=clamp(.88+.18*f.mottling+.065*f.fine-smudge*1.16,.48,1.32);
        float overhead=softBand(R.y+.91,.026,.11)*softBand(R.x+.25,.14,.285);
        float corner=softBand(slope+.208,.023,.013)*smoothstep(.02,.18,R.y-R.x);
        float alpha=(.023+.148*panel+.064*bar+.034*reflected+.072*fill+.132*corner)*rough;
        alpha+=.51*rim+.16*overhead;
        // Abrasions and dust remain on the outer surface during parallax.
        alpha+=f.cut*(.09+.18*panel)+f.dirt*.136+uWear*max(0.,f.fine-.23)*.056;
        vec3 tint=mix(vec3(.65,.78,.94),vec3(1.,.956,.87),bar*.62);
        #ifdef SUN_WINDOW
          // Real panes on the surround, restrained reflection over the LCD.
          vec3 worldR=vec3(vec4(R,0.)*viewMatrix);
          vec3 room=windowLight(worldR+vec3(-.04*uPointer.x,.022*uPointer.y,0.),1.6+2.4*smudge);
          float energy=dot(room,vec3(.2126,.7152,.0722));
          float outside=smoothstep(-.012,.002,max(abs(vPart.x-uAperture.x)-.5*uAperture.z,
            abs(vPart.y-uAperture.y)-.5*uAperture.w));
          alpha=alpha*.51+.22*rim+energy*mix(.009,.046,outside)*rough;
          tint=mix(tint,room/max(energy,.14),.61);
        #endif
        float edge=softBand(z-.896,.036,.092)+.32*softBand(z-.15,.016,.1);
        tint=mix(tint,vec3(.045,.068,.094)+edge*vec3(.35,.42,.46),vSide);
        alpha=mix(alpha,.47+.33*edge,vSide);
        float sweep=softBand(slope+.65-1.3*uSun.z,.011,.105)*uSun.y;
        alpha+=.23*sweep;
        tint+=vec3(.65,.19,.06)*sweep;
        // Veiling glare on the printed surround. Keep the air-gap shadow
        // and untouched glass over the body text independent from this term.
        if(uBloom){
          vec2 q=vPart.xy-uAperture.xy;
          vec2 aperture=uAperture.zw;
          vec2 edgeDist=abs(q)-aperture*.5;
          float distanceToEdge=length(max(edgeDist,0.));
          vec2 at=clamp(.5+vec2(1.,-1.)*q/aperture,.055,.945);
          vec3 halo=textureLod(uPanel,at,5.4).rgb;
          float peak=max(halo.r,max(halo.g,halo.b));
          float spill=smoothstep(.035,.39,peak)*exp(-distanceToEdge*66.)
            *smoothstep(-.004,.001,max(edgeDist.x,edgeDist.y));
          alpha+=spill*.18;
          tint=mix(tint,halo*2.4,spill*.75);
        }
        gl_FragColor=vec4(tint,clamp(alpha,.0,.91));
        #include <colorspace_fragment>
      }
    `})}const M0=-10,x0=["M36 12H25Q24 8 18 8Q12 8 12 11C12 16 37 12 37 27Q37 40 18 40Q0 40 0 26H11Q12 32 19 32Q25 32 25 28C25 23 1 27 1 12Q1 0 18 0Q35 0 36 12Z","M40 1H51V23Q51 31 59 31Q66 31 66 23V1H77V24Q77 40 58 40Q40 40 40 24Z","M81 39V1H92L109 23V1H119V39H108L91 17V39Z","M119 39 136 1H148L165 39H153L150 32H133L130 39ZM136 24H147L142 11Z","M165 39V1H181L189 24 198 1H213V39H203V13L193 39H185L175 13V39Z","M217 1H228V39H217Z"],S0=["M0 31 18 1H30L49 31H37L24 9 16 23H27L32 31Z","M46 31V1H74C91 1 93 18 80 21L93 31H78L63 17H73Q81 12 74 9H56V31Z","M128 1 123 9H106C95 9 95 23 106 23H128L122 31H105C80 31 80 1 105 1Z","M129 1H139V12H158V1H168V31H158V20H139V31H129Z","M172 1H182V31H172Z","M182 1H195L207 22 219 1H231L213 31H201Z","M231 1H268L263 9H241V12H263L258 19H241V23H267L262 31H231Z"];function T0(n,e,t){function i(o,r,c,l,f,u,d,p=!1){const g=document.createElement("canvas");g.width=r*2,g.height=c*2;const S=g.getContext("2d");S.scale(2,2),S.translate(r/2,c/2),S.textAlign="center",S.textBaseline="middle",d(S);const h=new zn(g);h.colorSpace=Wt,h.anisotropy=4;const m={map:h,transparent:!0,depthWrite:!1,toneMapped:!1},E=p?t.foil(m):new Zt(m);p||t.print(E,.29);const A=new Ve(new Vt(r/1e3,c/1e3),E);return A.position.set(l/1e3,f/1e3,u/1e3),A.renderOrder=5,A.userData.print=!0,A.raycast=()=>{},o.add(A),e.push(h,E),A}const{rawScene:a}=n,s=i(a,480,60,0,-239,79.65,o=>{o.fillStyle="#fff",o.scale(.84,.84),o.transform(1,0,Math.tan(M0*Math.PI/180),1,0,0);function r(c,l,f,u){c.forEach((d,p)=>{o.save(),o.translate(l+u[p],f),o.fill(new Path2D(d),"evenodd"),o.restore()})}r(x0,-266,-20,[0,0,0,3,6,6]),r(S0,-11,-14,[-8,-3,2,4,3,5.5,8])},!0);s.name="SUNAMI ARCHIVE",i(a,1440,780,0,0,95,o=>{function r(l,f,u,d,p=0,g=1){o.save(),o.translate(l,f),o.rotate(p),o.globalAlpha=g;const S=o.createLinearGradient(0,-d/2,0,d/2);S.addColorStop(0,"#26284448"),S.addColorStop(.42,"#4d52711c"),S.addColorStop(1,"#b0c5fd14"),o.beginPath(),o.roundRect(-u/2,-d/2,u,d,d/2),o.fillStyle=S,o.fill(),o.lineWidth=2,o.strokeStyle="#acb3cd14",o.stroke(),o.restore()}function c(l,f,u){const d=o.createRadialGradient(l,f,u*.55,l-4,f+6,u*1.35);d.addColorStop(0,"#0b1025"),d.addColorStop(.52,"#14192aed"),d.addColorStop(.72,"#14192a8a"),d.addColorStop(1,"#14192a00"),o.fillStyle=d,o.fillRect(l-u*1.6,f-u*1.6,u*3.2,u*3.2)}r(-536,-76,247,247),r(532,-62,286,144,-.318);for(const[l,f,u]of[[601,-85,48],[464,-40,48],[-440,128,25],[-441,210,25]])c(l,f,u);o.save(),o.translate(-536,-76),o.fillStyle="#16182aee",o.shadowColor="#121429e0",o.shadowBlur=15,o.shadowOffsetX=4,o.shadowOffsetY=12;for(let l=0;l<2;l++)o.beginPath(),o.roundRect(-100,-38,200,76,9),o.fill(),o.rotate(Math.PI/2);o.restore()})}class b0{constructor(e,t,i=()=>{}){this.shellMaterials=e,this.screenRenderer=t,this.root=new Lt,this.root.name="ConsoleRigRoot",this.loader=new cs,this.texLoader=new as,this.formEntries=new Map,this.loadedTextures={ao:new Map,pcb:new Map},this.loadedTextureNames=new Set,this.activeForm="gba",this.activeEntry=null,this.screenMat=v0(t.texture,e.finish),this.lensMat=_0(e.finish,t.texture),this.sound=i,this._ownedCleanResources=[],this._cleanTrimMat=new Et({color:new Ee("#CDD2DC"),roughness:.42,metalness:.06,envMapIntensity:.85,side:an}),e.finish.install(this._cleanTrimMat,"button"),this._tmpBox=new nn,this._tmpSize=new Q,this._tmpCenter=new Q,this._tmpQuat=new is,this._tmpVecA=new Q,this._tmpVecB=new Q}async loadForm(e){if(this.formEntries.has(e))return this.formEntries.get(e);const t=xo[e]||xo.gba,i=Oi(t);let a=null;try{a=await this._loadGltf(i)}catch{a=null}const s=a?this._buildEntryFromGltf(e,a.scene,t):this._buildFallbackEntry(e);return s.group.visible=!1,s.feedback=new g0(s,this.sound),this.root.add(s.group),this.formEntries.set(e,s),s}async loadTexturesForForm(e){const t=await this._loadFirstTexture(So.ao[e]||[],`ao-${e}`,!0),i=await this._loadFirstTexture(So.pcb[e]||[],`pcb-${e}`,!1);return this.loadedTextures.ao.set(e,t),this.loadedTextures.pcb.set(e,i),{aoMap:t,pcbMap:i}}async _loadFirstTexture(e,t,i){const a=i?this.loadedTextures.ao:this.loadedTextures.pcb;if(a.has(t))return a.get(t);for(const s of e){const o=Oi(s);try{const r=await this._loadTexture(o);return r.flipY=!1,r.colorSpace=i?Yn:Wt,r.anisotropy=4,r.needsUpdate=!0,this.loadedTextureNames.add(s.split("/").pop()),r}catch{}}return null}_loadGltf(e){return new Promise((t,i)=>{this.loader.load(e,t,void 0,i)})}_loadTexture(e){return new Promise((t,i)=>{this.texLoader.load(e,t,void 0,i)})}_buildEntryFromGltf(e,t,i){const a=new Lt;a.name=`Console_${e}`,t.updateMatrixWorld(!0);const s=new nn().setFromObject(t),o=s.getSize(new Q),r=s.getCenter(new Q),c=Math.max(o.x,o.y,.01),f=(e==="gb"?1.24:e==="gbasp"?1.26:1.44)/c;t.scale.setScalar(f),t.position.set(-r.x*f,-r.y*f,-r.z*f),a.add(t),a.updateMatrixWorld(!0);const u={},d={},p=[];t.traverse(V=>{vd.includes(V.name)&&!u[V.name]&&(u[V.name]=V,d[V.name]=V.position.clone()),(V.name==="PCBInner_Details"||V.name==="HardwareTrim"||V.name==="ShellInternal"||V.name.startsWith("Internal"))&&p.push(V)});const g=u.ShellOuter?.material;let S=null;if(e==="gba"&&g?.normalMap&&g.roughnessMap){S={normal:g.normalMap,roughness:g.roughnessMap};for(const V of Object.values(S))V.anisotropy=4,this.loadedTextureNames.add(V.name)}const h=this._extractScreenLocalCorners(u.ScreenPlane,e),m=new Gt().copy(a.matrixWorld).invert(),E=new Q;let A=.6,C=.4;if(u.ScreenPlane){const V=new Gt().multiplyMatrices(m,u.ScreenPlane.matrixWorld),W=h.map(L=>L.clone().applyMatrix4(V));for(const L of W)E.add(L);E.multiplyScalar(.25),A=W[0].distanceTo(W[1]),C=W[0].distanceTo(W[3])}const N=new Lt;N.name="SeatedCartMount";const y=e==="gba"?u.CartSlot:null,R=y?.position||new Q(0,.39,-.04);N.position.copy(R).sub(r).multiplyScalar(f),N.userData.seatedOffsetY=(y?.userData.seatedOffsetY??-.04)*f,N.userData.seatedOffsetZ=(y?.userData.seatedOffsetZ??0)*f,N.userData.seatedScale=.6*f/.475,a.add(N);const M=u.ScreenPlane,w=M?.userData.window;let O=null;if(w&&u.ShellAccent){const[V,W,L,F,B]=w,$=new nn().setFromObject(u.ShellAccent).max,te=t.worldToLocal($).x;O=new Q((V+F/2+te)*.5,W-B/2+.022,L).sub(M.position)}const T=new nn().setFromObject(a),I={form:e,group:a,rawScene:t,mould:S,nodes:u,internalNodes:p,nodeBasePos:d,screenLocalCorners:h,screenLocalCenter:E,lensMark:O,screenLocalW:A,screenLocalH:C,shellLocalBox:T,slotMount:N,isFallback:!1,modelFile:i.split("/").pop()};u.DPad&&(I.pad=new m0(u.DPad)),I.shoulders={};for(const V of["L","R"]){const W="Btn"+V,L=u[W],F=t.getObjectByName("InternalPlunger"+V);L?.userData.axle&&F&&(I.shoulders[W]=new p0(L,F))}return e==="gba"&&i0(t),this._bindMaterials(I),e==="gba"&&T0(I,this._ownedCleanResources,this.shellMaterials.finish),I}_buildFallbackEntry(e){const t=new Lt;t.name=`ConsoleFallback_${e}`;const i={},a={},s=e==="gb"||e==="gbasp"?.92:1.44,o=e==="gb"?1.46:e==="gbasp"?1.56:.84,r=.24,c=new Ve(new bn(s,o,r),this.shellMaterials.getShellMaterial());c.name="ShellOuter",t.add(c),i.ShellOuter=c;const l=new Ve(new bn(s*.86,o*.8,.03),this.shellMaterials.pcbMat);l.name="PCBInner",l.position.set(0,0,-.02),t.add(l),i.PCBInner=l;const f=e==="gb"?.62:.68,u=f/(To[e]||1.5),d=new Ve(new Vt(f,u),this.screenMat);d.name="ScreenPlane",d.position.set(0,.04,r*.5+.008),t.add(d),i.ScreenPlane=d;const p=new Ve(new bn(.56,.06,.08),this.shellMaterials.cartSlotMat);p.name="CartSlot",p.position.set(0,o*.5,-.02),t.add(p),i.CartSlot=p;const g=new Lt;g.position.set(0,o*.5,-.02),t.add(g);const S=this._extractScreenLocalCorners(d,e);return{form:e,group:t,rawScene:t,nodes:i,internalNodes:[],nodeBasePos:a,screenLocalCorners:S,screenLocalCenter:d.position.clone(),screenLocalW:f,screenLocalH:u,shellLocalBox:new nn().setFromObject(t),slotMount:g,isFallback:!0,modelFile:`fallback-${e}`}}_extractScreenLocalCorners(e,t){if(e?.userData.window){const[o,r,,c,l]=e.userData.window;return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([f,u])=>new Q(o+f*c/2,r+u*l/2,e.position.z).sub(e.position))}if(e&&e.isMesh&&e.geometry){e.geometry.computeBoundingBox();const o=e.geometry.boundingBox;if(o){const r=(o.min.z+o.max.z)*.5;return[new Q(o.min.x,o.min.y,r),new Q(o.max.x,o.min.y,r),new Q(o.max.x,o.max.y,r),new Q(o.min.x,o.max.y,r)]}}const i=To[t]||1.5,a=.34,s=a/i;return[new Q(-a,-s,0),new Q(a,-s,0),new Q(a,s,0),new Q(-a,s,0)]}_bindMaterials(e){const{nodes:t,internalNodes:i}=e,a=(l,f,u=3)=>{l&&l.traverse(d=>{d.isMesh&&(d.material=f,d.renderOrder=u)})};this.shellMaterials.bindMould(e.mould,this._cleanTrimMat);const s=this.shellMaterials.getShellMaterial();if(t.ShellOuter){let l=0,f=null;t.ShellOuter.traverse(u=>{!u.isMesh||u.userData.print||(u.geometry?.attributes?.uv1&&(l=1),u.material?.aoMap&&!u.userData.originalAoMap&&(u.userData.originalAoMap=u.material.aoMap),u.userData.originalAoMap&&(f=u.userData.originalAoMap),u.material=s,u.renderOrder=2)}),this.shellMaterials.setTextures({aoMap:this.shellMaterials.aoMap||f,pcbMap:this.shellMaterials.pcbMap,aoChannel:l})}t.PCBInner&&t.PCBInner.traverse(l=>{l.isMesh&&(l.material=this.shellMaterials.pcbMat,l.renderOrder=0)});for(const l of i||[])l.traverse(f=>{f.isMesh&&(f.renderOrder=1)});a(t.ScreenPlane,this.screenMat,3);const o=t.ScreenPlane,r=this.screenMat.uniforms;if(o?.userData.window){const[l,f,u,d,p]=o.userData.window;r.uGap.value=u-o.position.z,r.uWindow.value.set(l-o.position.x,f-o.position.y,d,p),this.lensMat.uniforms.uAperture.value.set(l,f,d,p),this.lensMat.uniforms.uDepthRange.value.fromArray(o.userData.glassBounds)}else r.uGap.value=0;t.ShellAccent&&t.ShellAccent.traverse(l=>{if(!l.isMesh||l.userData.print)return;const f=String(l.material?.name||"");if(f==="Mat_DisplaySeal")return;if(e.form==="gba"&&f==="Mat_BezelRim"&&o?.userData.window){l.material=this.lensMat,l.renderOrder=6;return}if(e.form==="gba"&&f==="Mat_BezelAccent"){l.material=this.shellMaterials.bezelPrint,l.renderOrder=3;return}if(!!l.material?.map||f.includes("Accent")||f.includes("Print")||f.includes("Plate")||f.includes("Plaque")){l.renderOrder=3;return}l.material=this.shellMaterials.accentMat,l.renderOrder=3});const c=(l,f)=>{l&&l.traverse(u=>{if(!u.isMesh||u.userData.print)return;const d=String(u.material?.name||"");if(u.material?.map||d.includes("Cap")||d.includes("WellFrosted")){u.renderOrder=3;return}u.material=f,u.renderOrder=3})};t.HardwareTrim&&t.HardwareTrim.traverse(l=>{if(!l.isMesh||l.userData.print)return;const f=String(l.material?.name||"");if(f==="Mat_LinkPort"){l.renderOrder=3;const u=l.material;u.envMapIntensity=1.12,u.customProgramCacheKey=()=>"link-port",u.onBeforeCompile=d=>{d.vertexShader=`varying vec3 vSocket;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSocket=position;`),d.fragmentShader=`varying vec3 vSocket;
`+d.fragmentShader.replace("#include <opaque_fragment>",`
                vec3 r = reflect(-normalize(vViewPosition),normal);
                float band = r.x+.59*r.y+12.*(vSocket.x-.059)+6.*(vSocket.z-.056);
                float strip = 1.-smoothstep(.02,.22,abs(band+.12));
                float cut = 1.-smoothstep(.07,.35,abs(band-.36));
                vec3 steel=outgoingLight/(.85+1.3*outgoingLight);
                steel=steel*(1.-cut*.68)+vec3(.075,.083,.112);
                steel+=vec3(.42,.48,.60)*strip*(1.-roughnessFactor);
                outgoingLight=mix(outgoingLight,steel,metalnessFactor);
                #include <opaque_fragment>`)};return}(e.form==="gba"||f.includes("GRHardware"))&&(l.material=this._cleanTrimMat,l.renderOrder=3)}),a(t.PowerLED,this.shellMaterials.ledMat,4),c(t.DPad,this.shellMaterials.buttonDarkMat),c(t.BtnA,this.shellMaterials.buttonLightMat),c(t.BtnB,this.shellMaterials.buttonLightMat),c(t.BtnStart,this.shellMaterials.buttonDarkMat),c(t.BtnSelect,this.shellMaterials.buttonDarkMat),c(t.BtnL,this.shellMaterials.shoulderMat),c(t.BtnR,this.shellMaterials.shoulderMat),t.CartSlot&&t.CartSlot.traverse(l=>{if(!l.isMesh||l.userData.print)return;const f=String(l.material?.name||"");if(f.includes("Gold")||f.includes("Metal")){l.renderOrder=1;return}l.material=this.shellMaterials.cartSlotMat,l.renderOrder=1})}async setActiveForm(e){const t=["gba","gb","gbasp"].includes(e)?e:"gba";this.activeForm=t;const i=await this.loadForm(t),a=await this.loadTexturesForForm(t);this.shellMaterials.setTextures(a),this.shellMaterials.applyConfig({});for(const[s,o]of this.formEntries.entries())o.group.visible=s===t;return this.activeEntry!==i&&this.activeEntry?.feedback.reset(),this.activeEntry=i,this._bindMaterials(i),i}refreshMaterials(){this.activeEntry&&this._bindMaterials(this.activeEntry)}get feedback(){return this.activeEntry?.feedback}pressButton(e,t){this.feedback?.press(e,t)}update(e,t=!1,i=!1){this.feedback?.update(e,t,i)}setScreenLcdGrid(e){this.screenMat.uniforms.uLcdGrid.value=e}getScreenMetricsLocal(){if(!this.activeEntry)return{center:new Q(0,0,.08),w:.6,h:.4,shellW:1.44,shellH:.84};const e=this.activeEntry,t=e.shellLocalBox.getSize(this._tmpSize);return{center:e.screenLocalCenter,w:e.screenLocalW,h:e.screenLocalH,shellW:t.x,shellH:t.y}}getScreenCornersWorld(e){if(!this.activeEntry||!this.activeEntry.nodes.ScreenPlane)return!1;this.root.updateMatrixWorld(!0);const t=this.activeEntry.nodes.ScreenPlane,i=this.activeEntry.screenLocalCorners;for(let a=0;a<4;a++)e[a].copy(i[a]).applyMatrix4(t.matrixWorld);return!0}getScreenCenterWorld(e){if(!this.activeEntry||!this.activeEntry.nodes.ScreenPlane)return e.copy(this.root.position);this.root.updateMatrixWorld(!0);const t=this.activeEntry.screenLocalCorners;e.set(0,0,0);for(let i=0;i<4;i++)e.add(t[i]);return e.multiplyScalar(.25).applyMatrix4(this.activeEntry.nodes.ScreenPlane.matrixWorld),e}getScreenNormalWorld(e){return!this.activeEntry||!this.activeEntry.nodes.ScreenPlane?e.set(0,0,1):(this.root.updateMatrixWorld(!0),this.activeEntry.nodes.ScreenPlane.getWorldQuaternion(this._tmpQuat),e.set(0,0,1).applyQuaternion(this._tmpQuat).normalize(),e.z<0&&e.negate(),e)}getSlotMount(){return this.activeEntry?.slotMount||null}getCartSlotWorldPosition(e){const t=this.getSlotMount();return t?(this.root.updateMatrixWorld(!0),t.getWorldPosition(e)):e.set(0,.25,0)}getLoadedInfo(){const e=[],t=[];for(const i of this.formEntries.values())i.isFallback?t.push(i.modelFile):e.push(i.modelFile);return{loadedModels:e,fallbackModels:t,loadedTextures:Array.from(this.loadedTextureNames)}}dispose(){for(const e of this.formEntries.values()){if(e.mould)for(const t of Object.values(e.mould))t.dispose();e.group.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.dispose()})}this.formEntries.clear();for(const e of this.loadedTextures.ao.values())e&&e.dispose();for(const e of this.loadedTextures.pcb.values())e&&e.dispose();for(const e of this._ownedCleanResources)e.dispose();this._ownedCleanResources=[],this._cleanTrimMat.dispose(),this.screenMat.dispose(),this.lensMat.dispose()}}const Nn=128;class E0{constructor(e){this.spec=e;const t=e?.zzzArchiveFilter||{};this.overlayScene=new Fi,this.overlayCamera=new oa(-1,1,1,-1,0,1),this.overlayMat=new vt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:0},uShutter:{value:0},uShutterPos:{value:0},uChroma:{value:0},uFlash:{value:0},uLcdOpacity:{value:0},uFilterStrength:{value:.72},uScanlineOpacity:{value:t.scanlineOpacity??.055},uGrainStrength:{value:t.grainStrength??.028},uEdgeChromaPx:{value:t.edgeChromaPx??1.4},uMaskRect:{value:new yt(0,0,0,0)},uAccent:{value:new Ee(e?.palette?.accent||"#E8F700")},uResolution:{value:new Qe(1440,900)}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uShutter;
        uniform float uShutterPos;
        uniform float uChroma;
        uniform float uFlash;
        uniform float uLcdOpacity;
        uniform float uFilterStrength;
        uniform float uScanlineOpacity;
        uniform float uGrainStrength;
        uniform float uEdgeChromaPx;
        uniform vec4 uMaskRect;
        uniform vec3 uAccent;
        uniform vec2 uResolution;
        varying vec2 vUv;

        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        void main() {
          vec2 px = vUv * uResolution;
          vec3 col = vec3(0.0);
          float alpha = 0.0;

          // Check if pixel lies inside the active DOM reading box (mute archive filter inside prose!).
          bool inMask = uMaskRect.z > uMaskRect.x &&
            vUv.x >= uMaskRect.x && vUv.x <= uMaskRect.z &&
            vUv.y >= uMaskRect.y && vUv.y <= uMaskRect.w;

          // 1. ZZZ Video Archive subtle scanlines + organic film grain + outer-edge chromatic tint.
          if (uFilterStrength > 0.01 && !inMask) {
            float fineScan = step(0.5, fract(px.y / 3.0)) * uScanlineOpacity * uFilterStrength;
            float grain = (hash12(px + vec2(floor(uTime * 18.0) * 17.0, 0.0)) - 0.5) * uGrainStrength * uFilterStrength;
            float edge = smoothstep(0.42, 0.98, length((vUv - 0.5) * vec2(1.4, 1.2)));
            vec3 chromaFringe = vec3(
              edge * step(0.5, vUv.x) * 0.035,
              0.0,
              edge * step(vUv.x, 0.5) * 0.045
            ) * (uEdgeChromaPx * 0.65) * uFilterStrength;

            col += chromaFringe + vec3(grain * 0.5 + 0.01);
            alpha = max(alpha, clamp(fineScan + abs(grain) * 0.75 + length(chromaFringe), 0.0, 0.22));
          }

          // 2. Scanline shutter wipe + 45deg ZZZ stripe motif + chromatic edge fringes (shutter220).
          if (uShutter > 0.001) {
            float yDist = abs(vUv.y - uShutterPos);
            float bar = (1.-smoothstep(0.,0.16, yDist)) * uShutter;
            float band = step(0.5, fract(vUv.y * 96.0)) * 0.24 * uShutter;
            float diagStripe = step(0.5, fract((px.x + px.y) / 10.0)) * 0.22 * bar;

            float rShift = (1.-smoothstep(0.,0.11, abs(vUv.y - (uShutterPos - 0.022)))) * uChroma;
            float gShift = (1.-smoothstep(0.,0.09, abs(vUv.y - uShutterPos))) * uChroma;
            float bShift = (1.-smoothstep(0.,0.11, abs(vUv.y - (uShutterPos + 0.022)))) * uChroma;

            vec3 shutterTint = mix(vec3(0.04, 0.06, 0.1), uAccent, bar * 0.62 + diagStripe * 0.45);
            vec3 chromaEdge = vec3(rShift * 1.15, gShift * 0.95, bShift * 1.25) * 1.35;

            float veil = band + bar * 0.68;
            col += shutterTint * veil + chromaEdge;
            alpha = max(alpha, clamp(veil + length(chromaEdge) * 0.55, 0.0, 0.88));
          }

          // 3. Flash pulse.
          if (uFlash > 0.001) {
            vec3 flashCol = mix(vec3(0.95, 0.98, 1.0), uAccent, 0.22);
            col += flashCol * uFlash;
            alpha = max(alpha, clamp(uFlash * 0.78, 0.0, 0.82));
          }

          // 4. Handheld LCD RGB subpixel triad overlay (0% in lcd0, 4% in lcd4).
          if (uLcdOpacity > 0.001) {
            float colIdx = mod(floor(px.x), 3.0);
            vec3 triad = vec3(
              step(colIdx, 0.5),
              step(0.5, colIdx) * step(colIdx, 1.5),
              step(1.5, colIdx)
            );
            float scan = 0.65 + 0.35 * step(0.5, fract(px.y * 0.5));
            col += (triad * 0.25) * scan;
            alpha = max(alpha, uLcdOpacity);
          }

          if (alpha < 0.001) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),this.overlayGeo=new Vt(2,2),this.overlayMesh=new Ve(this.overlayGeo,this.overlayMat),this.overlayMesh.frustumCulled=!1,this.overlayScene.add(this.overlayMesh),this.positions=new Float32Array(Nn*3),this.velocities=new Float32Array(Nn*3),this.lives=new Float32Array(Nn),this.maxLives=new Float32Array(Nn),this.colors=new Float32Array(Nn*3),this.sparkGeo=new Mi,this.sparkGeo.setAttribute("position",new rn(this.positions,3)),this.sparkGeo.setAttribute("aLife",new rn(this.lives,1)),this.sparkGeo.setAttribute("aMaxLife",new rn(this.maxLives,1)),this.sparkGeo.setAttribute("aColor",new rn(this.colors,3)),this.sparkMat=new vt({uniforms:{uPixel:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1,blending:Ui,vertexShader:`
        attribute float aLife;
        uniform float uPixel;
        attribute float aMaxLife;
        attribute vec3 aColor;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float ratio = aMaxLife > 0.0 ? clamp(aLife / aMaxLife, 0.0, 1.0) : 0.0;
          vAlpha = ratio;
          vColor = aColor;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = max(1.,uPixel*ratio*(aMaxLife>.34?16.:8.));
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          if (vAlpha <= 0.005) discard;
          vec2 c = abs(gl_PointCoord - 0.5);
          float glow=1.-smoothstep(.03,.5,length(c));
          float arms=(1.-smoothstep(.01,.075,min(c.x,c.y)))*glow;
          gl_FragColor = vec4(vColor, vAlpha*(.62*glow*glow+arms));
        }
      `}),this.points=new Lr(this.sparkGeo,this.sparkMat),this.points.frustumCulled=!1,this.points.visible=!1,this.activeSparkCount=0,this.lip=new Ve(new Vt(1.34,.26),new vt({depthTest:!1,depthWrite:!1,transparent:!0,blending:Ui,uniforms:{age:{value:1},energy:{value:0},tint:this.overlayMat.uniforms.uAccent},vertexShader:`varying vec2 p;
        void main(){
          p=position.xy;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`varying vec2 p;
        uniform float age,energy;
        uniform vec3 tint;
        void main(){
          float x=abs(p.x),y=abs(p.y);
          float d=x-(.49-.4*pow(1.-age,3.));
          float arc=exp(-55.*d*d);
          float track=exp(-y*370.)*(.28+.95*arc);
          float flare=exp(-abs(d)*36.-y*52.)+exp(-y*45.)*arc*.52;
          float mask=(1.-smoothstep(.48,.62,x))*(1.-smoothstep(.09,.125,y));
          gl_FragColor=vec4(mix(sqrt(tint),vec3(1.,.95,.85),.25+.6*arc),
            min(.94,(track+flare)*mask*energy*(1.-smoothstep(.08,1.,age))));
        }`})),this.lip.visible=!1,this.lip.renderOrder=28,this.origin=new Q,this._sparkCursor=0,this._tmpColor=new Ee,this._paletteHex=["#E8F700","#58c4ff","#f472b6","#ffffff"]}attachSparksTo(e){e.add(this.points,this.lip)}setMotionSpec(e){this.spec=e;const t=e?.zzzArchiveFilter||{},i=this.overlayMat.uniforms;t.scanlineOpacity!==void 0&&(i.uScanlineOpacity.value=t.scanlineOpacity),t.grainStrength!==void 0&&(i.uGrainStrength.value=t.grainStrength),t.edgeChromaPx!==void 0&&(i.uEdgeChromaPx.value=t.edgeChromaPx)}setResolution(e,t){this.overlayMat.uniforms.uResolution.value.set(Math.max(1,e),Math.max(1,t))}setAccent(e){e&&(this.overlayMat.uniforms.uAccent.value.set(e),this._paletteHex[0]=e)}setArchiveFilter(e){this.overlayMat.uniforms.uFilterStrength.value=ze(e,0,1)}setReadingMaskRect(e,t,i){const a=this.overlayMat.uniforms.uMaskRect.value;if(!e||!e.visible||t<=0||i<=0){a.set(0,0,0,0);return}const s=ze(e.left/t,0,1),o=ze((e.left+e.width)/t,0,1),r=ze(1-(e.top+e.height)/i,0,1),c=ze(1-e.top/i,0,1);a.set(s,r,o,c)}cancel(){this.lip.visible=!1,this.activeSparkCount=0,this.lives.fill(0),this.points.visible=!1,this.setFlash(0),this.setShutterState(0,!1)}seat(e,t=!1){if(e.reducedMotion)return;const i=e.consoleRig.getSlotMount(),a=i.getWorldScale(this.origin).x*i.userData.seatedScale*.475,s=yn.flare*(t?.46:1),o=this.lip.material.uniforms;o.age.value=0,o.energy.value=s,this.lip.visible=!0,this.lip.scale.setScalar(a),i.getWorldPosition(this.lip.position),this.lip.position.y+=.014*a,this.lip.position.z+=.04*a;for(const r of[-1,1])this.origin.copy(this.lip.position),this.origin.x+=r*a*.44,this.burst(this.origin,Math.ceil(9*s),a*.59,r)}burst(e,t=48,i=2.6,a=0){const s=Math.min(Nn,t|0);for(let o=0;o<s;o++){const r=this._sparkCursor%Nn;this._sparkCursor++;const c=r*3,l=o*47+a*19;this.positions[c]=e.x+Math.sin(l)*i*.038,this.positions[c+1]=e.y+Math.cos(l)*i*.009,this.positions[c+2]=e.z+.014;const f=a?(a<0?Math.PI:0)+a*(.6+Math.sin(3*l)*.88):Math.PI*2*o/s,u=i*(.78+.53*Math.cos(l*7.1));this.velocities[c]=Math.cos(f)*u,this.velocities[c+1]=Math.sin(f)*u*.85,this.velocities[c+2]=(.3+.48*Math.cos(l))*u*.5;const d=.295+.107*Math.sin(l*1.87);this.lives[r]=d,this.maxLives[r]=d,this._tmpColor.set(o%3===0?16766107:16774868),o%3===1&&this._tmpColor.lerp(this.overlayMat.uniforms.uAccent.value,.65),this.colors[c]=this._tmpColor.r,this.colors[c+1]=this._tmpColor.g,this.colors[c+2]=this._tmpColor.b}this.points.visible=!0,this.activeSparkCount=Math.max(this.activeSparkCount,s),this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.aLife.needsUpdate=!0,this.sparkGeo.attributes.aMaxLife.needsUpdate=!0,this.sparkGeo.attributes.aColor.needsUpdate=!0}setShutterState(e,t){const i=this.overlayMat.uniforms;if(!t){i.uShutter.value=0,i.uChroma.value=0,i.uFlash.value=0;return}const a=ze(e,0,1),s=Math.sin(a*Math.PI);i.uShutter.value=s*.9,i.uShutterPos.value=1-a,i.uChroma.value=s*(this.spec.chromaticAberration?.maxOffset||.012)*40,i.uFlash.value=Math.pow(Math.max(0,1-Math.abs(a-.55)*4),2)*.5}setFlash(e){this.overlayMat.uniforms.uFlash.value=ze(e,0,1)}setLcdOpacity(e){this.overlayMat.uniforms.uLcdOpacity.value=ze(e,0,.12)}update(e,t,i){if(this.overlayMat.uniforms.uTime.value=i.reducedMotion?0:t,this.lip.visible){const r=this.lip.material.uniforms.age;r.value=Math.min(1,r.value+e/.26),this.lip.visible=r.value<1,i.consoleRig.getSlotMount().getWorldPosition(this.lip.position),this.lip.position.y+=.014*this.lip.scale.x}if(this.activeSparkCount<=0)return;const a=i.renderer.domElement.height;this.sparkMat.uniforms.uPixel.value=ze(a/800,.64,1.8);const s=Math.pow(.94,e*60);let o=0;for(let r=0;r<Nn;r++){let c=this.lives[r];if(c<=0)continue;if(c-=e,c<=0){this.lives[r]=0;continue}o++,this.lives[r]=c;const l=r*3;this.positions[l]+=this.velocities[l]*e,this.positions[l+1]+=this.velocities[l+1]*e,this.positions[l+2]+=this.velocities[l+2]*e,this.velocities[l]*=s,this.velocities[l+1]=this.velocities[l+1]*s-1*e}this.activeSparkCount=o,this.points.visible=o>0,this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.aLife.needsUpdate=!0}renderOverlay(e){const t=this.overlayMat.uniforms;if(!(t.uShutter.value>.001||t.uFlash.value>.001||t.uLcdOpacity.value>.001||t.uFilterStrength.value>.01))return;const a=e.autoClear;e.autoClear=!1,e.clearDepth(),e.render(this.overlayScene,this.overlayCamera),e.autoClear=a}dispose(){this.lip.material.dispose(),this.lip.geometry.dispose(),this.overlayGeo.dispose(),this.overlayMat.dispose(),this.sparkGeo.dispose(),this.sparkMat.dispose()}}class y0{constructor(){this.camPos=new Q(0,0,4.2),this.camTarget=new Q(0,0,0),this.targetCamPos=new Q(0,0,4.2),this.targetCamTarget=new Q(0,0,0),this.consolePos=new Q(0,-.22,0),this.consoleRot=new Di(0,0,0),this.consoleScale=2.4,this._corners=[new Q,new Q,new Q,new Q],this._mark=new Q,this._rectCache={left:0,top:0,width:0,height:0,visible:!1}}_viewportAtZ0(e){const t=Math.max(.5,this.targetCamPos.z),i=Ft.degToRad(e.fov),a=2*t*Math.tan(i*.5);return{w:a*e.aspect,h:a}}computeBootConsolePose(e,t,i,a){const s=e.getScreenMetricsLocal(),o=this._viewportAtZ0(t),r=o.w*.87/Math.max(.4,s.shellW),c=o.h*.68/Math.max(.4,s.shellH),l=Math.min(r,c);return i.set(0,ta()?0:-.19,0),a.set(0,0,0),l}computeReadingConsolePose(e,t,i,a,s,o=1){const r=e.getScreenMetricsLocal(),c=this._viewportAtZ0(t);if(i==="breakout"){const y=c.h*1.45/Math.max(.2,r.h);return a.set(-r.center.x*y,-r.center.y*y,0),s.set(0,0,0),y}if(this.whole)return this.computeBootConsolePose(e,t,a,s);const l=It(),f=l&&t.aspect>=1.15,u=t.aspect<.95,d=ta(),p=d?1-d/innerHeight:f?1.06:u?Math.min(.735,.78-56/window.innerHeight):.735,g=c.h*p/Math.max(.2,r.h),S=c.w*(t.aspect<.95?3:.78)/Math.max(.2,r.w),h=d?g:Math.min(g,S),m=d?Math.min(.95*c.w,c.h*(1-(d+64)/innerHeight-.05)/1.3):.95*c.w,E=o===1?h:Te(Math.min(m/r.w,c.h*.73/r.h),h,o),A=d?-.5*c.h*d/innerHeight:f?.32*c.h-.5*r.h*h:-.235+(.735-p)*c.h*.5,C=d?.07*m:-.08*c.h,N=Te(C,A,o);return a.set(-r.center.x*E,N-r.center.y*E,-r.center.z*E),s.set(0,0,0),E}computeBrowseConsolePose(e,t,i,a,s){const o=e.getScreenMetricsLocal(),r=this._viewportAtZ0(t),c=r.w*.86/Math.max(.4,o.shellW),l=r.h*.68/Math.max(.4,o.shellH),f=Math.min(c,It()&&t.aspect>1?l*.92:l),u=Ft.degToRad(ze(i??54,42,66)),d=-.24,p=.5+.13*ze((t.aspect-.6)/.4,0,1),g=It()?(.5-p)*r.h*(1-d/this.targetCamPos.z):-.53;return a.set(0,g,d),s.set(u,0,0),f}projectScreenRect(e,t,i,a,s,o){const r=this._rectCache;if(r.quad=null,r.lens=null,!e||i<=0||a<=0)return r.left=0,r.top=0,r.width=0,r.height=0,r.visible=!1,r;if(s==="breakout"&&(o==="reading_zoom"||o==="landing_zoom"))return r.left=0,r.top=0,r.width=i,r.height=a,r.visible=!0,r;if(t.updateMatrixWorld(),!e.getScreenCornersWorld(this._corners))return r.left=0,r.top=0,r.width=0,r.height=0,r.visible=!1,r;const l=[];let f=1/0,u=-1/0,d=1/0,p=-1/0,g=!1;for(let E=0;E<4;E++){const A=this._corners[E];A.project(t),A.z>=-1&&A.z<=1&&(g=!0);const C=(A.x*.5+.5)*i,N=(-A.y*.5+.5)*a;l.push({x:C,y:N}),C<f&&(f=C),C>u&&(u=C),N<d&&(d=N),N>p&&(p=N)}r.quad=l.reverse();const S=e.activeEntry;if(S.lensMark){const E=this._mark.copy(S.lensMark).applyMatrix4(S.nodes.ScreenPlane.matrixWorld).project(t);r.lens={x:(1+E.x)*.5*i,y:(1-E.y)*.5*a}}const h=Math.max(0,u-f),m=Math.max(0,p-d);return r.left=Math.round(f*10)/10,r.top=Math.round(d*10)/10,r.width=Math.round(h*10)/10,r.height=Math.round(m*10)/10,r.visible=g&&h>8&&m>8,r}dampToTarget(e,t=9){const i=1-Math.exp(-t*ze(e,0,.1));this.camPos.x=Te(this.camPos.x,this.targetCamPos.x,i),this.camPos.y=Te(this.camPos.y,this.targetCamPos.y,i),this.camPos.z=Te(this.camPos.z,this.targetCamPos.z,i),this.camTarget.x=Te(this.camTarget.x,this.targetCamTarget.x,i),this.camTarget.y=Te(this.camTarget.y,this.targetCamTarget.y,i),this.camTarget.z=Te(this.camTarget.z,this.targetCamTarget.z,i)}snapToTarget(){this.camPos.copy(this.targetCamPos),this.camTarget.copy(this.targetCamTarget)}}class A0{constructor(e,t={}){this.canvas=e,this.options=t||{},this.motionSpec=_d(this.options.motionSpec),this.cartridges=Array.isArray(this.options.cartridges)?this.options.cartridges:[],this.experiments=this._normalizeExperiments(this.options.experiments),this.aesthetics={form:"gba",shell:"glacier",customColor:"#7EA8C8",wear:"used",...this.options.aesthetics||{}};const i=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;this.reducedMotion=!!(this.options.reducedMotion??i),this.initialRoute=this.options.initialRoute||null,this.onStateChange=typeof this.options.onStateChange=="function"?this.options.onStateChange:()=>{},this.onCartridgeHover=typeof this.options.onCartridgeHover=="function"?this.options.onCartridgeHover:()=>{},this.onCartridgeSelect=typeof this.options.onCartridgeSelect=="function"?this.options.onCartridgeSelect:()=>{},this.onBootComplete=typeof this.options.onBootComplete=="function"?this.options.onBootComplete:()=>{},this.onAudioCue=typeof this.options.onAudioCue=="function"?this.options.onAudioCue:()=>{},this.state="boot",this.phase="boot_static",this.bootSkipped=!1,this.startAt=null,this.bootElapsedMs=0,this.bootStartWallMs=0,this._renderedFrameCount=0,this.bootChimeFired=!1,this.confirmFired=!1,this.transitionState=null,this.activeSectionId=null,this.selectedCartridgeId=null,this.hoveredCartridgeId=null,this.disposed=!1,this.initialized=!1,this.renderer=null,this.scene=null,this.shelfScene=null,this.camera=null,this.studio=null,this.screenRenderer=null,this.shellMaterials=null,this.consoleRig=null,this.shelf=null,this.effects=null,this.handoff=new y0,this.raycaster=new Md,this.pointerNdc=new Qe(-10,-10),this.pointerParallax=new Qe(0,0),this._frameSamples=new Float32Array(60),this._frameSampleCount=0,this._frameSampleIdx=0,this._lastRafTime=0,this._elapsedSec=0,this.lcdScale=(this.options.lcd??70)/70,this._rafId=0,this._rendererBackend="unknown",this._targetConsolePos=new Q(0,-.24,0),this._targetConsoleRot=new Di(0,0,0),this._targetConsoleScale=2.4,this._bootP0=new Q,this._bootR0=new Di,this._bootP1=new Q,this._bootR1=new Di,this._tmpVecA=new Q,this._tmpVecB=new Q,this._formSwapToken=0,this._lastEmittedPhase="",this._lastRectCheck=null,this._onResize=this._handleResize.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerDown=this._handlePointerDown.bind(this),this._onPointerLeave=this._handlePointerLeave.bind(this),this._onWheel=this._handleWheel.bind(this),this._tickBound=this._tick.bind(this)}_normalizeExperiments(e={}){const t={expA:"framed_zoom",expB:"fresnel",expC:"insert_ritual",swapSpeed:xd,expD:"adaptive",...e};return t.expA==="inframe"&&(t.expA="framed_zoom"),t.expC==="eject850"&&(t.expC="insert_ritual"),t}async init(){if(this.initialized||this.disposed)return;this.renderer=new Cm({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});const e=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(e),this.renderer.outputColorSpace=Wt,this.renderer.toneMapping=ns,this.renderer.toneMappingExposure=1.08,this.renderer.info.autoReset=!1,"transmissionResolutionScale"in this.renderer&&(this.renderer.transmissionResolutionScale=.65),this._detectBackend(),this.scene=new Fi,this.scene.background=new Ee(this.motionSpec.palette.bgBottom||"#0A0D13"),this.shelfScene=new Fi;const t=new Or("#F4F6FC","#313748",1.45),i=new Ln("#FFFDF5",1.75);i.position.set(1.6,3.8,4.4);const a=new Ln("#B9CDFF",.9);a.position.set(-2.5,2,2.5),this.shelfScene.add(t,i,a),this.railLights={sHemi:t,sKey:i};const{width:s,height:o}=this._getCanvasSize();this.camera=new qn(36,s/Math.max(1,o),.1,30),this.camera.position.set(0,0,4.2),this.camera.lookAt(0,0,0),this.renderer.setSize(s,o,!1),this.studio=new Vg(this.renderer,this.scene,this.motionSpec),this.shelfScene.environment=this.scene.environment,this.screenRenderer=new Sd(this.motionSpec),this.screenRenderer.setForm(this.aesthetics.form),this.screenRenderer.setCartridgeCount(this.cartridges.length),this.shellMaterials=new h0,this.interior=new e0(this.studio.lights,this.shellMaterials.shellMatFresnel),this.shellMaterials.applyConfig({expB:this.experiments.expB,form:this.aesthetics.form,wear:this.aesthetics.wear,shell:this.aesthetics.shell,customColor:this.aesthetics.customColor}),this.consoleRig=new b0(this.shellMaterials,this.screenRenderer,this.onAudioCue),this.scene.add(this.consoleRig.root),this.shelf=new Eg(this.motionSpec,this.shellMaterials.finish,()=>this.wake()),this.shelf.reducedMotion=this.reducedMotion,this.shelfScene.add(this.shelf.root),this.shelf.attachFlyingTo(this.shelfScene,this.scene),this.effects=new E0(this.motionSpec),this.effects.attachSparksTo(this.scene),this.effects.setResolution(s,o);const r=new URLSearchParams(location.search),c=r.get("light")!=="studio",l=r.get("focus")!=="off";this.studio.archiveEnabled=r.get("archive")!=="off";const f=c||l?rr(()=>import("./OpticsStudy-Gb_PvLyU.js"),__vite__mapDeps([5,6,1,2,3]),import.meta.url).then(d=>d.installOptics(this,c,l)).catch(d=>console.warn("Using studio lighting",d)):null;if(await Promise.all([f,this.consoleRig.setActiveForm(this.aesthetics.form),this.shelf.init(),this.screenRenderer.ready,this.studio.ready]),this.disposed)return;this.shelf.resize(this.camera.aspect),this.shelf.setCartridges(this.cartridges),this._syncVisualOverlays(),window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerdown",this._onPointerDown),document.documentElement.addEventListener("pointerleave",this._onPointerLeave),this.canvas.addEventListener("wheel",this._onWheel,{passive:!0}),this.handoff.whole=!!this.options.whole,this.studio.batteryKit&&(this.batteries=new Jg(this));const u=this._parseInitialRoute(this.initialRoute);u?(this.bootSkipped=!0,this._enterReadingImmediate(u)):this.reducedMotion?(this.bootSkipped=!0,this._enterLandingImmediate()):this._startBootState(),this._visibility=()=>{const d=performance.now();if(document.hidden){this.consoleRig.feedback?.reset(),this.hideTime=d;return}if(!this.hideTime)return;const p=g=>g&&g+d-Math.max(g,this.hideTime);this.bootStartWallMs=p(this.bootStartWallMs),this.startAt=p(this.startAt);for(const g of[this.transitionState,this.viewTween])g?.startWallMs&&(g.startWallMs=p(g.startWallMs)),g?.start&&(g.start=p(g.start));this._lastRafTime=d,this.hideTime=null,this.wake()},document.addEventListener("visibilitychange",this._visibility),this._visibility(),this.initialized=!0,this._lastRafTime=performance.now(),this._rafId=requestAnimationFrame(this._tickBound)}_startBootState(){this.peek=null,this.returning=!1,this.viewTween=null,this.screenRenderer.samples.length=0,this.transitionState=null,this._setHoveredId(null),this.shelf.seatImmediate(St.id,this.consoleRig.getSlotMount()),this.screenRenderer.prepareLoadCard(St),this.shelf.setBrowseActive(!1),this.state="boot",this.phase="boot_static",this.startAt=null,this.bootElapsedMs=0,this.bootStartWallMs=0,this.titleReady=!1,this._renderedFrameCount=0,this.bootChimeFired=!1,this.confirmFired=!1,this.shellMaterials.setLedState("off"),this.screenRenderer.updateBootStatic(0,.25),this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState("boot",{phase:"boot_static",instant:!0})}_snapConsoleToTarget(){this.consoleRig&&(this.consoleRig.root.position.copy(this._targetConsolePos),this.consoleRig.root.rotation.copy(this._targetConsoleRot),this.consoleRig.root.scale.setScalar(this._targetConsoleScale),this.consoleRig.root.updateMatrixWorld(!0))}_detectBackend(){try{const e=this.renderer.getContext(),t=e.getExtension("WEBGL_debug_renderer_info");if(t){const i=e.getParameter(t.UNMASKED_RENDERER_WEBGL);if(i){this._rendererBackend=String(i);return}}this._rendererBackend=String(e.getParameter(e.RENDERER)||"webgl2")}catch{this._rendererBackend="webgl-unknown"}}_parseInitialRoute(e){if(!e||typeof e!="string")return null;const t=e.replace(/^#/,"").trim();return!t||t==="shelf"||t==="home"?null:t}_getCanvasSize(){const e=this.canvas.getBoundingClientRect();return{width:Math.max(1,Math.round(e.width||window.innerWidth||1440)),height:Math.max(1,Math.round(e.height||window.innerHeight||900))}}_handleResize(){if(this.disposed||!this.renderer||!this.camera)return;this.cancelRackTouch?.();const{width:e,height:t}=this._getCanvasSize();if(this.wake(),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.shelf.resize(this.camera.aspect),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,t,!1),this.effects?.setResolution(e,t),this._recomputeConsoleTargetForPhase(),this.shelf.insertAnim?.turn&&this.phase==="cart_flip_insert"){const i=this.shelf.insertAnim;i.turn=qo(this,i),i.turn(ze((i.timeline.elapsedMs||0)/i.timeline.flipMs,0,1))}(this.phase==="landing_zoom"||this.phase==="reading_zoom")&&this._snapConsoleToTarget(),this._syncVisualOverlays()}_handleWheel(e){if(!this.initialized||this.disposed)return;const t=this.canvas.getBoundingClientRect();if((t.height>0?(e.clientY-t.top)/t.height:1)<=.22&&this.shelf.getCanScroll()){const a=Math.sign(e.deltaY||e.deltaX);a!==0&&this.scrollShelf(a)}}_handlePointerMove(e){if(!this.initialized||this.disposed||this.batteries?.active)return;const t=this.canvas.getBoundingClientRect();if(t.width<=0||t.height<=0)return;const i=(e.clientY-t.top)/t.height;if(this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-(i*2-1),e.pointerType==="touch")return;const a=e.target===this.canvas;if(a||this.consoleRig.feedback.hover(null),this.shelf.languageOpen){a&&this._hoverButton(this._buttonHit(!0));return}if(this.pointerParallax.copy(this.pointerNdc),this.wake(),this.state==="transition")return;if(this.state==="boot"&&this.startAt===null||this.state==="landing"||this.state==="reading"){const o=e.target===this.canvas&&(i<.18||this.peek)?this._raycastCartridgeId():null;if(this._peek(o),a){const r=o?null:this._buttonHit();this._hoverButton(r,o||!r&&this.batteries?.hit())}return}this.state==="shelf"&&e.target===this.canvas?this._updateRaycastHover():a&&this._hoverButton(this._buttonHit())}_hoverButton(e,t=!1){this.consoleRig.feedback.hover(e==="screen"||e==="zoom"?null:e),this.canvas.style.cursor=e||t?"pointer":"default"}_peek(e){this.peek===e||!e&&!this.peek||(this.peek=e,this.shelf.setBrowseActive(!!e,{onTitle:this.state==="boot"}),this._setHoveredId(e),this.wake(),!(this.reducedMotion||this.state==="boot")&&(e?(this.viewTween=null,this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,this.motionSpec.shelfHover?.consolePitchDeg??54,this._targetConsolePos,this._targetConsoleRot)):this._recomputeConsoleTargetForPhase()))}get tracking(){return!this.reducedMotion&&(this.state==="landing"||this.handoff.whole||!!this.peek||!!this.returning)}_restPose(e){const t=this.consoleRig.root,i=this.reducedMotion?1:1-Math.exp(-e*12),a=this.shellMaterials.finish.uniforms.uPointer.value,s=this.state==="landing"&&this.handoff.whole&&!this.reducedMotion;if(this.peek&&(this.returning=!0),this.returning&&(t.position.lerp(this._targetConsolePos,i),t.scale.setScalar(Te(t.scale.x,this._targetConsoleScale,i)),t.rotation.x=Te(t.rotation.x,this._targetConsoleRot.x,i),t.rotation.y=Te(t.rotation.y,this.peek?a.x*.04:0,i),!this.peek&&Math.abs(t.scale.x-this._targetConsoleScale)<.001&&t.position.distanceTo(this._targetConsolePos)<.001&&(this.returning=!1,this._snapConsoleToTarget(),this.options.onGeometryChange?.())),s&&!this.peek){const o=this.returning||this.viewTween?i:1;this._pointerPose(0,o)}}pressLanguageButton(e){if(!this.initialized||this.disposed||!this.shelf.languageOpen)return;const t=this.canvas.getBoundingClientRect();this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2);const i=this._buttonHit(!0);if(i)return this.consoleRig.pressButton(i),this.wake(),i}_buttonHit(e=!1){if(e&&(1-this.pointerNdc.y)*.5<(this.shelf.rackFraction||.14))return null;const{nodes:t}=this.consoleRig.activeEntry;this.raycaster.setFromCamera(this.pointerNdc,this.camera);for(const i of["BtnA","BtnB","BtnStart","BtnSelect","DPad","BtnL","BtnR"]){const a=t[i];if(!a)continue;const[s]=this.raycaster.intersectObject(a,!0);if(s)return i!=="DPad"?i:this.consoleRig.activeEntry.pad.directionAt(s.point)}if(e)return null;if(t.ShellAccent&&this.raycaster.intersectObject(t.ShellAccent,!0).length){if(this.state==="boot")return"screen";if(this.state==="shelf")return"BtnB";if(["landing","reading"].includes(this.state))return"zoom"}return(this.state==="boot"||this.state==="shelf")&&t.ShellOuter&&this.raycaster.intersectObject(t.ShellOuter,!1).length?this.state==="boot"?"screen":"BtnB":null}startTitle(e=!0){if(this.state==="boot"&&this.startAt===null){if(this._peek(null),this.phase!=="boot_logo"||this.bootElapsedMs<Pt.wake+Pt.drop)return this.skipBoot();e&&this.consoleRig.pressButton("BtnStart"),this.startAt=performance.now()+78,this.onAudioCue("select")}}setWhole(e){if(this.handoff.whole=e,!["reading","landing"].includes(this.state))return;const t=this.consoleRig.root;this.viewTween={pos:t.position.clone(),rot:t.rotation.clone(),scale:t.scale.x,start:performance.now()},this._recomputeConsoleTargetForPhase(),this.reducedMotion&&(this.viewTween=null,this._snapConsoleToTarget())}home(){if(this.activeSectionId=null,this.selectedCartridgeId=null,this._setHoveredId(null),this.peek=null,this.returning=!1,this.viewTween=null,this.transitionState?.mode==="extract"&&!this.transitionState.repair){this.transitionState.targetId=null;return}if(this.shelf.insertedId===St.id)return this._enterLandingImmediate();if(!this.reducedMotion&&this.shelf.seatedGroup.visible&&this.shelf.seatedGroup.parent===this.consoleRig.getSlotMount())return Qi(this,null);this._enterLandingImmediate()}_handlePointerLeave(e){e.pointerType!=="touch"&&(this.consoleRig.feedback?.hover(null),this.pointerParallax.set(0,0),this._peek(null),this.wake(),this.hoveredCartridgeId&&!this.shelf.languageOpen&&this._setHoveredId(null))}_handlePointerDown(e){if(!this.initialized||this.disposed||e.button!==0)return;if(this.batteries&&(this.batteries.pending=null),this.shelf.languageOpen){e.preventDefault();return}if(this.introPending&&this.state==="boot")return this.skipBoot();const t=this.canvas.getBoundingClientRect();if(this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),e.pointerType==="touch"&&It()&&this.state!=="transition"){if(e.isPrimary===!1||this.cancelRackTouch)return;const s=this._rackSlot();if(s&&(this.state==="landing"||this.state==="reading")){this._startRackTouch(e,t,s);return}if(s&&this.state==="boot")return this.hoverCartridgeById(s)}if(this.state==="transition"){const s=this.pointerNdc.y>.71&&this._raycastCartridgeId();if(s&&s!==this.transitionState?.targetId)return this._pickCartridge(s);const o=this._buttonHit();return["BtnL","BtnR","BtnB","BtnA"].includes(o)?this.options.onControl(o,!0,e.pointerId):this.completeCut()}const i=this._raycastCartridgeId();if(i){if(e.pointerType==="touch"&&this.hoveredCartridgeId!==i){this.hoverCartridgeById(i);return}return this._pickCartridge(i)}const a=this._buttonHit();a==="screen"?this.startTitle():a?(a!=="zoom"&&this.canvas.setPointerCapture?.(e.pointerId),this.options.onControl(a,!0,e.pointerId)):this.batteries?.down(e)}_pickCartridge(e){this.onCartridgeSelect(this.shelf.findById(e).cartridge),e!==St.id&&this.openSection(e)}_rackSlot(){const e=(1-this.pointerNdc.y)*.5;if(e<0||e>=(this.shelf.rackFraction||.14))return null;const t=this.pointerNdc.x*this.shelf.span*.5-this.shelf.scrollX;return this.shelf.slots.find(i=>i.pivot.visible&&Math.abs(i.baseX-t)<this.shelf.spacingX*.5)?.id}_startRackTouch(e,t,i){let a=!1,s=i;const o=this.canvas,r=new AbortController,c=()=>{!s||this.state==="transition"||this.disposed||(a=!0,this.hoverCartridgeById(s))},l=setTimeout(c,350);this.cancelRackTouch=()=>{clearTimeout(l),r.abort(),this.cancelRackTouch=null};const f=u=>{if(e.pointerId===u.pointerId){if(this.pointerNdc.set((u.clientX-t.left)/t.width*2-1,1-(u.clientY-t.top)/t.height*2),s=this._rackSlot(),u.type==="pointermove"){s&&(a||Math.abs(u.clientX-e.clientX)>12)&&s!==this.hoveredCartridgeId&&c();return}this.cancelRackTouch(),u.type==="pointerup"&&!a&&s===i&&this.state!=="transition"&&this._pickCartridge(i)}};o.setPointerCapture(e.pointerId);for(const u of["pointermove","pointerup","pointercancel","lostpointercapture"])o.addEventListener(u,f,{signal:r.signal})}_raycastCartridgeId(){const e=this.shelf.getHitTargets();if(!e.length)return null;if(this.state==="shelf"||this.peek){const a=this._rackSlot();if(a&&a!==this.shelf.insertedId)return a}this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObjects(e,!1);if(!t.length)return null;const i=t[0].object.userData?.cartId||null;return i&&i===this.shelf.insertedId?null:i}_updateRaycastHover(){const e=this._raycastCartridgeId();this._setHoveredId(e);const t=e?null:this._buttonHit(!0);this._hoverButton(t,e||!t&&this._buttonHit())}_setHoveredId(e){if(!this.shelf.setHoveredId(e))return;this.hoveredCartridgeId=e;const i=e?this.shelf.findById(e):null;this.onCartridgeHover(i?i.cartridge:null),i&&this.onAudioCue("hover",i.cartridge)}hoverCartridgeById(e){this.shelf&&(e&&this.phase!=="shelf_browse"&&this.state!=="transition"&&this.enterShelfBrowse(),this._setHoveredId(e||null),this.shelf.setFocusedId(e||null))}focusCartridge(e){this.hoverCartridgeById(e)}scrollShelf(e=1){this.wake(),this._setHoveredId(null),this.shelf.setFocusedId(null),this.shelf?.scrollShelf(e),this.onAudioCue("hover")}_contact(e){this.state="transition",this.phase=e,this.transitionState={mode:"contact",targetId:"contact",startWallMs:performance.now()},e==="contact_fail"?(this.screenRenderer.showRestart(825,!1),this.shellMaterials.setLedState("idle",this._elapsedSec)):(this.shellMaterials.setLedState("off"),e==="contact_blow"&&this.onAudioCue("breath")),this._emitState(this.state,{phase:e})}completeCut(e=!1){const t=this.transitionState;if(t){if(e&&t.targetId==="contact")return this.effects.cancel(),this.contactClean=!0,this._enterReadingImmediate("contact");if(this.phase==="contact_fail")return Qi(this,"contact",!0);if(this.phase==="contact_pins")return this._contact("contact_blow");if(!(t.repair||t.mode==="contact")){if(this.effects.cancel(),!t.targetId)return this._enterLandingImmediate();if(t.targetId==="contact"&&!this.contactClean)return this.shelf.seatImmediate("contact",this.consoleRig.getSlotMount()),this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._contact("contact_fail");this._enterReadingImmediate(t.targetId)}}}enterShelfBrowse(){if(this.disposed||!this.initialized||this.phase==="shelf_browse"&&this.state==="shelf")return;this.viewTween=null,this.transitionState=null,this.effects.cancel(),this.browseTitleTime=this.state==="boot"?Math.max(Pt.drop,this.bootElapsedMs-Pt.wake):null,this.state="shelf",this.phase="shelf_browse",this.peek=null,this.returning=!1,this.shelf.setBrowseActive(!0),this.effects.setShutterState(0,!1),this.effects.setFlash(0),this.shellMaterials.setLedState("idle",this._elapsedSec);const e=this.motionSpec.shelfHover?.consolePitchDeg??54;this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,e,this._targetConsolePos,this._targetConsoleRot),this._syncVisualOverlays(),this._emitState("shelf",{phase:"shelf_browse",screenRect:this.getScreenRectPx()})}exitShelfBrowse(){if(!(this.disposed||!this.initialized)){if(this._setHoveredId(null),this.shelf.setBrowseActive(!1),this.state==="shelf"&&this.browseTitleTime!=null){this.state="boot",this.phase="boot_logo",this.startAt=null,this.bootElapsedMs=Pt.wake+this.browseTitleTime,this.bootStartWallMs=performance.now()-this.bootElapsedMs,this.browseTitleTime=null,this.titleReady=!1,this._recomputeConsoleTargetForPhase(),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState("boot",{phase:this.phase});return}this.activeSectionId?this._enterReadingImmediate(this.activeSectionId):this._enterLandingImmediate()}}skipBoot(){this.disposed||this.state!=="boot"||(this.bootSkipped=!0,this._enterLandingImmediate(),this.onBootComplete())}replayBoot(){this.disposed||!this.initialized||(this.activeSectionId=null,this.selectedCartridgeId=null,this.bootSkipped=!1,this.reducedMotion?this.home():this._startBootState())}returnToShelf(){this.enterShelfBrowse(),this.onAudioCue("return")}openSection(e,{instant:t=!1,quick:i=!1,from:a=null}={}){if(this.viewTween=null,this.disposed)return;const s=String(e||"about").replace(/^#/,"");if(s===St.id)return this.home();const o=this.shelf?.findById(s),r=o?o.cartridge:this._synthesizeCartridgeMeta(s);if(this.state==="boot"&&(this.bootSkipped=!0),this.peek=null,this.returning=!1,this.effects.cancel(),this.activeSectionId=s,this.selectedCartridgeId=r.id,this.effects.setAccent(r.accentColor||"#E8F700"),this._setHoveredId(null),this.shelf.setBrowseActive(!1),t||this.reducedMotion){this._enterReadingImmediate(s);return}if(this.screenRenderer.prepareLoadCard(r),this.transitionState?.mode==="extract"&&!this.transitionState.repair){this.transitionState.targetId=s;return}if(this.shelf.seatedGroup.visible&&this.shelf.seatedGroup.parent===this.consoleRig.getSlotMount()&&this.shelf.insertedId!==s&&this.experiments.expC!=="shutter220")return Qi(this,s);const c=o?.id==="contact"&&!this.contactClean,l=!c&&!a&&(i||!o||this.experiments.expC==="shutter220")?"shutter220":"insert_ritual";if(this.transitionState={mode:l,challenge:c,targetId:s,cart:r,startWallMs:performance.now(),durationMs:205,...ss(this.experiments.swapSpeed)},l==="shutter220"){this.transitionState.durationMs=Math.min(220,this.motionSpec.transitionShutter220?.durationMs||205),this.state="transition",this.phase="cart_flip_insert",this.shelf.seatImmediate(r.id,this.consoleRig.getSlotMount()),this.screenRenderer.showCartridgeLoadCard(r,0);const p=this.shelf.getWorldCenterOf(r.id,this._tmpVecA);this.effects.burst(p||this.consoleRig.root.position,23,2.35),this.onAudioCue("shutter",r),this._emitState("transition",{phase:this.phase,mode:l,sectionId:s,cartridge:r});return}if(!Kt.overlap&&this.experiments.swapSpeed==="fast"){const p=this.motionSpec.cartridgeInsert||{};Object.assign(this.transitionState,{flipMs:Math.max(260,p.detachAndFlip180Ms||380),dropMs:Math.max(200,p.dropIntoSlotMs||390),snapMs:Math.max(80,p.seatSnapMs||120),zoomAt:315,bootAt:735})}const f=this.motionSpec.shelfHover?.consolePitchDeg??54,u=Ft.degToRad(f);this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,f,this._targetConsolePos,this._targetConsoleRot),this.shellMaterials.setLedState("off"),this.screenRenderer.begin("off");const d=this.consoleRig.getCartSlotWorldPosition(this._tmpVecB);if(this.shelf.startInsertRitual(r.id,this.consoleRig.getSlotMount(),d,u,{from:a,timeline:this.transitionState}),Kt.evenTurn&&this.shelf.insertAnim){const p=this.shelf.insertAnim;p.turn=qo(this,p),p.turn(0)}this.state="transition",this.phase="cart_flip_insert",this.onAudioCue("select",r),this._syncVisualOverlays(),this._emitState("transition",{phase:"cart_flip_insert",mode:l,sectionId:s,cartridge:r})}_cartridgePose(e,t,i){e.pushMs=It()&&!this.handoff.whole&&!this.reducedMotion?180:0;const a=e.pushMs?sn(ze((t-e.bootMs-e.labelMs)/e.pushMs,0,1)):1;return this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,i,this._targetConsoleRot,a)}_advanceCartridgeBoot(e,t){t<0||(e.load=t,t<e.bootMs?(this.phase!=="cart_boot"&&(this.shellMaterials.setLedState("boot",this._elapsedSec),this.phase="cart_boot",this.onAudioCue("logo",e.bootMs),this._emitState("transition",{phase:this.phase})),this.screenRenderer.showRestart(t,!e.challenge,e.bootMs)&&!e.challenge&&!e.confirmFired&&(e.confirmFired=!0,this.onAudioCue("confirm"))):e.challenge?this._contact("contact_fail"):t<e.bootMs+e.labelMs?this._showCartridgeTitle(e.cart,(t-e.bootMs)/e.labelMs):t<e.bootMs+e.labelMs+e.pushMs?this.screenRenderer.showReadingBackdrop(e.cart.id):e.cart.id===St.id?this._enterLandingImmediate():this._enterReadingImmediate(e.targetId))}_showCartridgeTitle(e,t){this.phase!=="cart_title"&&(this.phase="cart_title",this._emitState("transition",{phase:this.phase,cartridge:e})),this.screenRenderer.showCartridgeLoadCard(e,t)}_enterLandingImmediate(){this.shelf.seatImmediate(St.id,this.consoleRig.getSlotMount()),this.transitionState=null,this.activeSectionId=null,this.selectedCartridgeId=null,this.returning=!1,this.peek=null,this._setHoveredId(null),this.state="landing",this.phase="landing_zoom",this.shelf.setBrowseActive(!1),this.effects.cancel(),this.shellMaterials.setLedState("idle",this._elapsedSec),this.screenRenderer.showReadingBackdrop("landing"),this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._restPose(0),this._syncVisualOverlays(),this._emitState("landing",{phase:"landing_zoom",isLanding:!0,instant:!0,screenRect:this.getScreenRectPx()})}setWorkLandscape(e,t){if(!(this.state!=="reading"||!(this.activeSectionId==="works"||this.activeSectionId?.startsWith("work/")))){if(this.workSpill=null,t?.naturalWidth&&new URL(t.src,location.href).origin===location.origin){this.screenRenderer.showReadingBackdrop("works",t);const i=new Ee(e.accentColor||"#789ac6");this.workSpill=[.007+.032*i.r,.007+.032*i.g,.007+.032*i.b]}else this.screenRenderer.showReadingBackdrop("works");this.wake()}}_enterReadingImmediate(e){this.transitionState=null,this.activeSectionId=e,this._setHoveredId(null),this.state="reading",this.phase="reading_zoom",this.shelf.setBrowseActive(!1);const t=this.shelf.findById(e)?e:e.startsWith("paper/")?"research":e.startsWith("work/")?"works":e==="contact"?"cv":e;this.shelf.seatImmediate(t,this.consoleRig.getSlotMount()),this.effects.cancel(),this.shellMaterials.setLedState("idle",this._elapsedSec),this.shelf?.findById(e)?.cartridge||this._synthesizeCartridgeMeta(e),this.screenRenderer.showReadingBackdrop(t),this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState("reading",{phase:"reading_zoom",sectionId:e,instant:!0,screenRect:this.getScreenRectPx()})}_recomputeConsoleTargetForPhase(){if(!(!this.consoleRig||!this.camera))if(this.peek&&this.state!=="boot")this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,this.motionSpec.shelfHover?.consolePitchDeg??54,this._targetConsolePos,this._targetConsoleRot);else if(this.phase==="boot_static"||this.phase==="boot_logo"||this.phase==="console_upright")this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot);else if(this.phase==="shelf_browse"||this.phase==="cart_flip_insert"||this.phase==="cart_drop"||this.phase==="cart_seated"){const e=this.motionSpec.shelfHover?.consolePitchDeg??54;this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,e,this._targetConsolePos,this._targetConsoleRot)}else this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot)}setLCD(e){this.lcdScale=e/70,this.consoleRig?.screenMat&&(this.consoleRig.screenMat.uniforms.uMaskStrength.value=1),(this.state==="boot"||this.state==="transition")&&this._syncVisualOverlays()}_syncVisualOverlays(){if(!this.effects||!this.consoleRig)return;if(this.phase==="landing_zoom"||this.phase==="reading_zoom"){const t=this.experiments.expD==="lcd4"?this.motionSpec.scanline?.readingLcd4Opacity??.04:0;this.effects.setLcdOpacity(t),this.effects.setArchiveFilter(0),this.consoleRig.setScreenLcdGrid(t>0?.14*this.lcdScale:0);const{width:i,height:a}=this._getCanvasSize(),s=this.getScreenRectPx();this.effects.setReadingMaskRect(s,i,a)}else this.effects.setLcdOpacity(0),this.effects.setArchiveFilter(this.phase==="shelf_browse"?.65:this.phase==="boot_logo"?.18:.3),this.consoleRig.setScreenLcdGrid(.06*this.lcdScale),this.effects.setReadingMaskRect(null,0,0)}setExperiments(e={}){if(this.disposed)return;const t=this._normalizeExperiments({...this.experiments,...e}),i=this.experiments.expA,a=this.experiments.expB;this.experiments=t,this.shellMaterials&&t.expB!==a&&(this.shellMaterials.applyConfig({expB:t.expB}),this.consoleRig?.refreshMaterials(),this.onAudioCue("switch")),(this.phase==="landing_zoom"||this.phase==="reading_zoom")&&t.expA!==i?(this._recomputeConsoleTargetForPhase(),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState(this.phase==="landing_zoom"?"landing":"reading",{phase:this.phase,isLanding:this.phase==="landing_zoom",sectionId:this.activeSectionId,screenRect:this.getScreenRectPx()})):this._syncVisualOverlays()}setAesthetics(e={}){if(this.disposed)return;this.wake();const t=this.aesthetics.form;if(this.aesthetics={...this.aesthetics,...e},this.shellMaterials&&(this.shellMaterials.applyConfig({shell:this.aesthetics.shell,form:this.aesthetics.form,wear:this.aesthetics.wear,customColor:this.aesthetics.customColor}),this.consoleRig?.refreshMaterials()),this.aesthetics.form!==t&&this.consoleRig){const i=++this._formSwapToken,a=this.aesthetics.form;this.screenRenderer?.setForm(a),this.consoleRig.setActiveForm(a).then(()=>{this.disposed||i!==this._formSwapToken||(this.shelf.insertedId&&this.shelf.seatImmediate(this.shelf.insertedId,this.consoleRig.getSlotMount()),this._recomputeConsoleTargetForPhase(),this._snapConsoleToTarget(),this._syncVisualOverlays(),this.options.onGeometryChange?.(),this.wake(),this.onAudioCue("switch"))})}}setLanguageTray(e){!this.shelf||this.disposed||(e&&this.peek&&this._peek(null),this.shelf.setLanguageTray(e),this.wake())}previewLanguage(e){!this.shelf||this.disposed||(this.shelf.previewLanguage(e),this.screenRenderer.previewLanguage=e,this.wake())}updateCartridges(e){this.disposed||(this.cartridges=Array.isArray(e)?e:[],this.screenRenderer?.setCartridgeCount(this.cartridges.length),this.shelf?.setCartridges(this.cartridges),this.wake())}getScreenRectPx(){if(!this.initialized||!this.consoleRig||!this.camera)return{left:0,top:0,width:0,height:0,visible:!1};const{width:e,height:t}=this._getCanvasSize(),i=this.handoff.projectScreenRect(this.consoleRig,this.camera,e,t,this.experiments.expA,this.phase);return{left:i.left,top:i.top,width:i.width,height:i.height,visible:i.visible,quad:i.quad,lens:i.lens}}getDiagnostics(){let e=0,t=0;if(this._frameSampleCount>0){let l=0;const f=[];for(let u=0;u<this._frameSampleCount;u++){const d=this._frameSamples[u];l+=d,f.push(d)}e=l/this._frameSampleCount,f.sort((u,d)=>u-d),t=f[Math.min(f.length-1,Math.floor(f.length*.95))]}const i=this.consoleRig?this.consoleRig.getLoadedInfo():{loadedModels:[],fallbackModels:[],loadedTextures:[]},a=this.shelf?this.shelf.getLoadedInfo():{modelFile:"cartridge.glb",isFallback:!0},s=[...i.loadedModels],o=[...i.fallbackModels];a.isFallback?o.push(a.modelFile):s.push(a.modelFile);const r=this.renderer?.info,c=this.consoleRig?Math.round(Ft.radToDeg(this.consoleRig.root.rotation.x)*10)/10:0;return{state:this.state,phase:this.phase,insertedCartridgeId:this.shelf?.insertedId||null,consolePitchDeg:c,bootElapsedMs:Math.round(this.bootElapsedMs),canScrollShelf:this.shelf?this.shelf.getCanScroll():!1,screenRectPx:this.getScreenRectPx(),rendererBackend:this._rendererBackend,drawCalls:r?.render?.calls??0,triangles:r?.render?.triangles??0,geometries:r?.memory?.geometries??0,textures:r?.memory?.textures??0,loadedModels:s,fallbackModels:o,loadedTextures:i.loadedTextures,frameMsAvg:Math.round(e*100)/100,frameMsP95:Math.round(t*100)/100,fps:e>0?Math.round(1e3/e*10)/10:0,bootSkipped:this.bootSkipped,activeForm:this.aesthetics.form,activeShell:this.aesthetics.shell,activeMapping:"sections",experiments:{...this.experiments},cartridgeCount:this.cartridges.length,hoveredCartridgeId:this.hoveredCartridgeId,selectedCartridgeId:this.selectedCartridgeId}}_synthesizeCartridgeMeta(e){return{id:e,title:e.toUpperCase(),category:e.startsWith("paper/")?"PAPER":e.startsWith("work/")?"WORK":"CORE",accentColor:"#2E7BFF"}}_emitState(e,t={}){this.consoleRig?.feedback?.hover(null),this.mist&&this.phase!=="contact_blow"&&(this.mist.visible=!1),this.wake(),this._lastEmittedPhase=t.phase||this.phase,this.onStateChange({state:e,...t})}wake(){this.awakeUntil=performance.now()+850}_tick(e){if(this.disposed||(this._rafId=requestAnimationFrame(this._tickBound),document.hidden))return;if(this.batteries?.active){this._lastRafTime=e,this.batteries.render(e);return}if(this.introPending&&this.state==="boot"&&this._renderedFrameCount>=2)return;const t=e-this._lastRafTime;this._lastRafTime=e,t>0&&t<500&&(this._frameSamples[this._frameSampleIdx]=t,this._frameSampleIdx=(this._frameSampleIdx+1)%this._frameSamples.length,this._frameSampleCount<this._frameSamples.length&&this._frameSampleCount++);const i=ze(t*.001,.001,.05);if(this._elapsedSec+=i,this.viewTween){const r=this.viewTween,c=ze((performance.now()-r.start)/470,0,1),l=sn(c);this.consoleRig.root.position.lerpVectors(r.pos,this._targetConsolePos,l),this.consoleRig.root.scale.setScalar(Te(r.scale,this._targetConsoleScale,l)),this.handoff.whole||this.consoleRig.root.rotation.set(r.rot.x*(1-l),r.rot.y*(1-l),r.rot.z*(1-l)),c>=1&&(this.viewTween=null,this.wake())}if((this.state==="reading"||this.state==="landing")&&!this.viewTween&&!this.consoleRig.feedback.moving&&e>this.awakeUntil&&e-this.lastDraw<83)return;this.lastDraw=e,this.screenRenderer.rafTime=e,this._updateState(i);const a=this.phase==="cart_boot"&&!this.reducedMotion?ze((this.transitionState?.load??200)/190,0,1):1;this.consoleRig.screenMat.uniforms.uRise.value.set(a,yn.glass,yn.flare),this.shellMaterials.finish.uniforms.uPointer.value.lerp(this.pointerParallax,1-Math.exp(-i*6));const s=!this.viewTween&&(this.state==="boot"||this.state==="shelf"||this.phase==="cart_eject"||this.handoff.whole&&(this.state==="landing"||this.state==="reading"));this.consoleRig.update(i,s,this.reducedMotion),this.shelf.update(i,this._elapsedSec,r=>{(r==="cart_seat_snap"||r==="cart_seated_done")&&!this.transitionState?.struck?(this.transitionState&&(this.transitionState.struck=!0),this.onAudioCue("insert"),this.effects.seat(this)):r==="drop_start"&&this.onAudioCue("slide")},this.studio.archiveEnabled&&this.state==="transition"),this.studio.update(this,i),this.batteries?.sparks.update(e),this.effects.update(i,this._elapsedSec,this),this.renderer.info.reset(),this.interior.render(this.renderer,this.scene,this.camera,this.consoleRig,this.shelf),this.renderer.render(this.scene,this.camera);const o=this.renderer.autoClear;if(this.renderer.autoClear=!1,this.renderer.clearDepth(),this.renderer.render(this.shelfScene,this.camera),this.renderer.autoClear=o,this.edgeFocus?.render(this,i),this.effects.renderOverlay(this.renderer),this._renderedFrameCount++,!this.presented){this.presented=!0;const r=this.options.onFirstFrame?.();r&&(this.introPending=!0,r.then(()=>{this.introPending=!1,this._lastRafTime=performance.now()}))}this._renderedFrameCount===1&&this.state==="boot"&&this._prepareCartridge(),this.state==="boot"&&this._renderedFrameCount>=2&&!this.introPending&&!this.bootStartWallMs&&(this.bootStartWallMs=performance.now())}_prepareCartridge(){const{shelf:e,renderer:t,camera:i,scene:a}=this,s=e.slots[0];if(!s||new URLSearchParams(location.search).get("prewarm")==="off"||(e.seatedLabelMat.map??=s.labelMat.map,t.compile(e.seatedGroup,i,a),t.compile(s.pivot,i,this.shelfScene),t.compile(this.effects.points,i,a),!this.interior.entry))return;const o=t.getRenderTarget(),r=i.layers.mask;try{i.layers.set(1),t.setRenderTarget(this.interior.target),t.compile(e.seatedGroup,i,a)}finally{i.layers.mask=r,t.setRenderTarget(o)}}_revealPose(){const e=this.consoleRig.root;e.position.copy(this._targetConsolePos),e.scale.setScalar(this._targetConsoleScale);const t=1-sn(ze(this.bootElapsedMs/1340,0,1)),i=Kt.approach;e.scale.multiplyScalar(1+(i?.52:-.32)*t),this._pointerPose(t),i&&(e.position.x-=t*this._targetConsoleScale*.43)}_pointerPose(e=0,t=1){const i=this.consoleRig.root.rotation,a=this.shellMaterials.finish.uniforms.uPointer.value,s=Kt.approach;i.set(Te(i.x,(s?.42:-.18)*e-a.y*.053,t),Te(i.y,(s?-.5:.16)*e+a.x*.068,t),(s?-.123:.035)*e)}_updateState(e){if(this.state==="boot"){const t=this.motionSpec.boot,i=Pt.wake,a=performance.now();this.bootElapsedMs=this.bootStartWallMs?Math.max(0,a-this.bootStartWallMs):0;const s=this.startAt===null?-1:a-this.startAt;if(this.bootElapsedMs<i)this.phase="boot_static",this.screenRenderer.updateBootStatic(this.bootElapsedMs,this.bootElapsedMs/i),this.shellMaterials.setLedState(this.bootElapsedMs>=(t.ledIgniteAtMs||120)?"boot":"off",this._elapsedSec),this._revealPose();else if(s<0){this.phase!=="boot_logo"&&(this.phase="boot_logo",this._emitState("boot",{phase:"boot_logo"}));const o=this.bootElapsedMs-i;o>=Pt.drop&&!this.titleReady&&(this.titleReady=!0,this.options.onTitleReady?.()),o>=Pt.menuLoadAt&&o<Pt.drop?this.screenRenderer.showCartridgeLoadCard(St,(o-Pt.menuLoadAt)/(Pt.drop-Pt.menuLoadAt)):this.screenRenderer.updateBootLogo(o)&&!this.confirmFired&&(this.confirmFired=!0,this.onAudioCue("confirm")),this.shellMaterials.setLedState("boot",this._elapsedSec),!this.bootChimeFired&&o>=100&&(this.bootChimeFired=!0,this.onAudioCue("boot")),this._revealPose()}else if(s<Pt.push){this.phase!=="boot_zoom"&&(this.phase="boot_zoom",this._emitState("boot",{phase:"boot_zoom"}));const o=s/Pt.push;this.screenRenderer.updateBootLogo(this.bootElapsedMs-i,o);const r=sn(o),c=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._bootP0,this._bootR0),l=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._bootP1,this._bootR1);this.consoleRig.root.position.lerpVectors(this._bootP0,this._bootP1,r),this._pointerPose(),this.consoleRig.root.scale.setScalar(Te(c,l,r))}else this._enterLandingImmediate(),this.onBootComplete();return}if(this.state==="shelf"){this.consoleRig.root.rotation.z*=Math.exp(-16*e);const t=this.reducedMotion?1:1-Math.exp(-8.5*e);this.consoleRig.root.position.lerp(this._targetConsolePos,t),this.consoleRig.root.rotation.x=Te(this.consoleRig.root.rotation.x,this._targetConsoleRot.x,t),this.consoleRig.root.rotation.y=Te(this.consoleRig.root.rotation.y,this.pointerParallax.x*.04,t),this.consoleRig.root.scale.setScalar(Te(this.consoleRig.root.scale.x,this._targetConsoleScale,t)),this.browseTitleTime!=null&&(this.browseTitleTime+=e*1e3,this.screenRenderer.updateBootLogo(this.browseTitleTime));return}if(this.state==="transition"&&this.transitionState){const t=this.transitionState,i=Math.max(0,performance.now()-t.startWallMs);if(t.mode==="extract")return Cg(this,t,i);if(t.mode==="menu")return Ig(this,t,i);if(t.mode==="contact")return Rg(this,t,i);if(t.mode==="shutter220"){const o=ze(i/t.durationMs,0,1);this.screenRenderer.showCartridgeLoadCard(t.cart,o),this.effects.setShutterState(o,!0),o>=1&&this._enterReadingImmediate(t.targetId);return}t.elapsedMs=i;const a=t.flipMs,s=a+t.dropMs+t.snapMs;if(i<s){const o=i<a?"cart_flip_insert":i<a+t.dropMs?"cart_drop":"cart_seated";this.phase!==o&&(this.phase=o,this._emitState("transition",{phase:o,mode:"insert_ritual",sectionId:t.targetId}));const r=i>=a?1:1-Math.exp(-16*e*290/a);this.consoleRig.root.position.lerp(this._targetConsolePos,r),this.consoleRig.root.rotation.z*=1-r,this.consoleRig.root.rotation.x=Te(this.consoleRig.root.rotation.x,this._targetConsoleRot.x,r),this.consoleRig.root.rotation.y=Te(this.consoleRig.root.rotation.y,0,r),this.consoleRig.root.scale.setScalar(Te(this.consoleRig.root.scale.x,this._targetConsoleScale,r))}else{const o=this.consoleRig.root,r=i-s;t.join||(t.join={pos:o.position.clone(),rot:o.rotation.clone(),scale:o.scale.x},this.phase="console_upright",this._emitState("transition",{phase:this.phase,mode:t.mode,sectionId:t.targetId}));const c=1-(1-ze(r/t.riseMs,0,1))**3,l=sn(ze((r-t.zoomAt)/t.zoomMs,0,1)),f=t.challenge?this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._tmpVecA,this._targetConsoleRot):this._cartridgePose(t,r-t.bootAt,this._tmpVecA);o.position.lerpVectors(t.join.pos,this._tmpVecA,l),o.rotation.set(t.join.rot.x*(1-c),t.join.rot.y*(1-c),0),o.scale.setScalar(Te(t.join.scale,f,l)),this._advanceCartridgeBoot(t,r-t.bootAt)}return}(this.state==="reading"||this.state==="landing")&&(this._restPose(e),this.shellMaterials.setLedState("idle",this._elapsedSec))}dispose(){document.removeEventListener("visibilitychange",this._visibility),!this.disposed&&(this.disposed=!0,cancelAnimationFrame(this._rafId),window.removeEventListener("resize",this._onResize),this.canvas&&(this.cancelRackTouch?.(),window.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerdown",this._onPointerDown),document.documentElement.removeEventListener("pointerleave",this._onPointerLeave),this.canvas.removeEventListener("wheel",this._onWheel)),this.batteries?.dispose(),this.mist?.dispose(),this.shelf?.dispose(),this.consoleRig?.dispose(),this.interior?.dispose(),this.shellMaterials?.dispose(),this.screenRenderer?.dispose(),this.effects?.dispose(),this.edgeFocus?.dispose(),this.studio?.dispose(),this.renderer?.dispose())}}Fr();const le={canvas:document.getElementById("stage-canvas"),announcer:document.getElementById("live-announcer"),readerOverlay:document.getElementById("reader-overlay"),readerBody:document.getElementById("reader-body"),workDialog:document.getElementById("work-dialog"),workDialogShell:document.getElementById("work-dialog-shell"),webglFallback:document.getElementById("webgl-fallback")},ul=window.matchMedia("(prefers-reduced-motion: reduce)"),Pn=Td(),w0=performance.getEntriesByType("navigation")[0]?.type==="reload",aa=new URL(location.href);w0&&(aa.hash="");for(const n of["mapping","form","expB"])aa.searchParams.delete(n);aa.href!==location.href&&history.replaceState(null,"",aa);const ht=kr(window.location.hash),x={whole:ht.type==="landing"&&!Pn.autoZoom,lcd:Pn.lcd,autoZoom:Pn.autoZoom,mode:"boot",phase:"boot_static",section:ht.section||"landing",activeCartridgeId:null,insertedCartridgeId:null,hoveredCartridgeId:null,highlightedPaperIndex:ht.paperIndex,highlightedWorkId:ht.workId,pendingWorkDialogId:ht.type==="work"?ht.workId:null,experiments:{...Pn.experiments},aesthetics:{...Pn.aesthetics},screenTheme:Pn.screenTheme||"dark",audioEnabled:Pn.audioEnabled,breathVoice:Pn.breathVoice,reducedMotion:ul.matches,works:la(os).map(rs),publications:Br(zr),cartridges:[],motionSpec:Nt,stageReady:!1,stageFailed:!1,lastSelectAtMs:null,lastReadableAtMs:null,lastSelectToReadableMs:null,lastScreenRectPx:null,browseCooldownUntilMs:0,lastSectionBeforeBrowse:ht.section||"landing"};let Z=null,fi=0,us=0,Qa=!1,Vn,Wn={left:NaN,top:NaN,width:NaN,height:NaN};const Ke=new Pm(x.motionSpec,x.breathVoice,Tt);Ke.setEnabled(x.audioEnabled);function vi(n,e=Tt){le.announcer&&(le.announcer.textContent="",requestAnimationFrame(()=>{le.announcer.lang=Ha(e),le.announcer.textContent=n}))}let Ni=null,$i=null;function hs(){return Ni?(zt(Ni.route,{restore:Ni}),!0):!1}const Yt=new Om(le.workDialog,le.workDialogShell,{reducedMotion:x.reducedMotion,onClose:n=>{if(x.mode==="reading"&&x.section==="works"&&(x.highlightedWorkId=null,location.hash.startsWith("#work/"))){if(hs())return;ki("#works");const e=document.getElementById("work-card-"+n);e?.focus({preventScroll:!0}),e?.scrollIntoView({block:"nearest"}),le.readerBody.animate?.([{opacity:.55,translate:"-2% 0"},{opacity:1,translate:"0 0"}],x.reducedMotion?0:190)}}});function C0(n,e=!0){x.lcd=n,(x.experiments.expD!=="adaptive"||document.documentElement.dataset.mask!=="auto")&&(x.experiments.expD="adaptive",document.documentElement.dataset.mask="auto",le.readerOverlay.classList.remove("is-lcd4"),document.body.dataset.expD="adaptive",Z?.setExperiments({expD:"adaptive"})),le.readerOverlay.style.setProperty("--lcd-strength",n/70),Z?.setLCD(n),e&&ni()}function I0(n){x.autoZoom=n,ni(),Ke.play("toggle")}const kt=km({host:le.readerOverlay,control:qt,announce:vi,audio:Ke,state:x});let Jn;const ps=zm({select:hl,play:(n,e)=>Ke.play(n,e),pressButton:n=>Z?.pressLanguageButton(n),onExpand(n){Z?.setLanguageTray(n)},preview(n){Z?.previewLanguage(n);const e=le.readerBody.querySelector(".menu-page");e&&x.mode==="landing"&&!Bt.open&&Hr(e,n||Tt),Id(n||Tt,x.hoveredCartridgeId)}}),Bt=bd({state:x,control:qt,applyAesthetics:_l,applyExperiments:$a,setAudioEnabled:Ml,setLCD:C0,setAutoZoom:I0,replayBoot:xl,play:n=>Ke.play(n),setLanguage:hl,setSwapSpeed(n){Cd(n),$a({swapSpeed:n,expC:"insert_ritual"})},setVoice(n){x.breathVoice=n,Ke.setVoice(n,Tt),ni(),Ke.previewVoice()},stopPreview:()=>Ke.cancelVoicePreview()});function hl(n){const e=Tt;if(Rd(n),Tt!==e&&(Ke.setVoice(x.breathVoice,Tt),Ke.play("toggle"),Fr(),ps.sync(),Bt.refreshLanguage(),x.publications=Br(zr),x.works=x.works.map(t=>{const i=os.find(a=>a.id===t.id);return i?rs(la([i])[0]):t}),ua(),delete le.readerOverlay.dataset.prepared,x.mode!=="boot")){if(x.mode==="landing"){kt.reset(),Hr(le.readerBody.querySelector(".menu-page"),Tt);return}if(x.mode==="shelf_browse"){const t=le.readerOverlay.dataset.preview;if(delete le.readerOverlay.dataset.preview,gs(x.hoveredCartridgeId),!x.hoveredCartridgeId&&t&&_s(t),t||x.hoveredCartridgeId||le.readerOverlay.hidden)return}R0()}}function R0(){const n=le.readerBody,e=()=>[...n.querySelectorAll(".channel,.cv-page a")],t=e().findIndex(f=>f.classList.contains("picked")),i=n.querySelector(".bio-detail:not([hidden]) [aria-pressed=true]")?.dataset.leaf,a=n.querySelector(".project.picked")?.dataset.openWork,s=le.workDialog.open&&x.works.find(f=>f.id===Yt.currentWorkId),o=["#reader-surface",".leaf:not([hidden])",".catalog ol",".catalog .current article","#work-dialog"].map(f=>[f,document.querySelector(f)?.scrollTop]),r=le.workDialog.querySelector("video"),c=r?.currentTime,l=r?.paused;if(Bi({selectedWork:a,relocalizing:!0}),t>=0&&e().forEach((f,u)=>f.classList.toggle("picked",u===t)),i&&n.querySelector('[data-leaf="'+i+'"]')?.click(),s){Yt.open(s,x.publications);const f=le.workDialog.querySelector("video");f&&r&&(c&&(f.currentTime=c),l&&f.pause())}for(const[f,u]of o){const d=document.querySelector(f);d&&u!=null&&(d.scrollTop=u)}}function ni(){Dd({lcd:x.lcd,autoZoom:x.autoZoom,breathVoice:x.breathVoice,experiments:x.experiments,aesthetics:x.aesthetics,audioEnabled:x.audioEnabled,screenTheme:x.screenTheme})}function ki(n){window.location.hash!==n&&(Qa=!0,window.history.replaceState(null,"",`${window.location.pathname}${window.location.search}${n}`),queueMicrotask(()=>{Qa=!1}))}function ua(){if(x.cartridges=Rm({works:x.works,publications:x.publications}),Z&&typeof Z.updateCartridges=="function")try{Z.updateCartridges(x.cartridges)}catch(n){console.warn("[sunami-handheld] updateCartridges failed:",n)}}function ms(n){return n?typeof n=="string"?x.cartridges.find(e=>e.id===n)||{id:n,title:n}:n:null}function pl(n){const e=String(n||"").replace(/^#\/?/,"").trim();if(!e||e==="landing"||e==="home"||e==="menu")return{cartridgeId:null,section:"landing",paperIndex:null,workId:null,hash:""};if(e.startsWith("paper/")){const a=Number.parseInt(e.slice(6),10),s=Number.isFinite(a)?a:0;return{cartridgeId:`paper/${s}`,section:"research",paperIndex:s,workId:null,hash:`#paper/${s}`}}if(e.startsWith("work/")){const a=e.slice(5);return{cartridgeId:`work/${a}`,section:"works",paperIndex:null,workId:a,hash:`#work/${encodeURIComponent(a)}`}}const i=new Set(["about","research","works","cv","contact"]).has(e)?e:"about";return{cartridgeId:i,section:i,paperIndex:null,workId:null,hash:`#${i}`}}function wn(){(x.mode!=="landing"||!x.whole)&&Jn?.clear(),document.body.toggleAttribute("data-phone",It()),x.phase!=="boot_logo"&&(document.getElementById("touch-start").hidden=!0),document.body.dataset.mode=x.mode,ps.setBusy(x.mode==="transition"),document.body.dataset.phase=x.phase,document.body.dataset.expA=x.experiments.expA,document.body.dataset.expB=x.experiments.expB,document.body.dataset.expC=x.experiments.expC,le.readerOverlay.style.setProperty("--lcd-strength",x.lcd/70),document.body.dataset.expD=x.experiments.expD,document.body.dataset.form=x.aesthetics.form,document.body.dataset.shell=x.aesthetics.shell,le.readerOverlay.dataset.screenTheme=x.screenTheme,le.workDialog.dataset.screenTheme=x.screenTheme;const n=x.mode==="shelf_browse";document.body.dataset.whole=String(x.whole||n),le.readerOverlay.inert=n,document.body.dataset.webgl=x.stageFailed?"fallback":"on",n||(delete le.readerOverlay.dataset.preview,le.readerOverlay.dataset.section=x.section)}function gs(n){const e=ms(n);x.hoveredCartridgeId=e?.id||null,x.mode==="shelf_browse"&&e&&_s(e.id);const t=document.getElementById("touch-insert");t.hidden=!e,e&&(t.querySelector("span").textContent=pt("Insert {0}",Rr(e.id)))}function An(){const n=le.readerOverlay,e=x.mode==="shelf_browse",t=Z?.batteries?.screenRect;if(!e&&x.experiments.expA!=="framed_zoom"||x.stageFailed){n.style.transform="",Vn=null,Number.isNaN(Wn.left)||(n.style.left="",n.style.top="",n.style.width="",n.style.height="",Wn={left:NaN,top:NaN,width:NaN,height:NaN});return}const i=window.innerWidth,a=window.innerHeight;let s=null;if(Z&&typeof Z.getScreenRectPx=="function")try{s=t||Z.getScreenRectPx(),x.lastScreenRectPx=s}catch{s=null}let o,r,c,l;const f=s&&s.visible!==!1&&s.width>=72&&s.height>=44,u=ta(i,a);if(e)o=0,r=0,c=600,l=400;else if(u&&!x.whole&&x.stageReady&&!Z?.viewTween&&!Z?.peek)o=0,r=u,c=i,l=a-u;else if(f)o=Math.max(4,Math.min(i-72,s.left)),r=Math.max(4,Math.min(a-44,s.top)),c=Math.min(i-o-4,s.width),l=Math.min(a-r-(It()&&!x.whole?0:4),s.height);else{const p=Math.round(a*.175),g=Math.max(260,a-p-20);c=Math.max(360,Math.min(Math.round(i*.72),Math.round(g*1.5))),l=Math.max(240,Math.min(g,Math.round(c/1.5))),o=(i-c)/2,r=p+(g-l)/2}if(s?.quad&&(t||e||f&&Z.tracking&&s.width<=i-4&&(x.whole||!It()))){const p=[i,a,x.mode,x.whole,x.aesthetics.form,x.section].join("/");if(!Vn||Vn.key!==p||Vn.zoom&&!Z.viewTween){const w=Z.consoleRig.getScreenMetricsLocal();Vn={key:p,zoom:!!Z.viewTween,left:o,top:r,width:c,height:c*w.h/w.w}}({left:o,top:r,width:c,height:l}=Vn);const[g,S,h,m]=s.quad.map(w=>({x:w.x-o,y:w.y-r})),E=g.x-S.x+h.x-m.x,A=g.y-S.y+h.y-m.y,C=(S.x-h.x)*(m.y-h.y)-(m.x-h.x)*(S.y-h.y),N=(E*(m.y-h.y)-A*(m.x-h.x))/C,y=(A*(S.x-h.x)-E*(S.y-h.y))/C,R=c,M=l;n.style.transformOrigin="0 0",n.style.transform="matrix3d("+[(S.x*(1+N)-g.x)/R,(S.y*(1+N)-g.y)/R,0,N/R,(m.x*(1+y)-g.x)/M,(m.y*(1+y)-g.y)/M,0,y/M,0,0,1,0,g.x,g.y,0,1].join(",")+")"}else n.style.transform="",Vn=null;const d=Z?.viewTween?.5:.01;Math.abs(o-Wn.left)<d&&Math.abs(r-Wn.top)<d&&Math.abs(c-Wn.width)<d&&Math.abs(l-Wn.height)<d||(Wn={left:o,top:r,width:c,height:l},n.style.left=`${o.toFixed(1)}px`,n.style.top=`${r.toFixed(1)}px`,n.style.width=`${c.toFixed(1)}px`,n.style.height=`${l.toFixed(1)}px`,It()&&n.style.setProperty("--glass-gap",Math.max(0,a-r-l).toFixed(1)+"px"))}function ha(){ii();const n=()=>!le.readerOverlay.hidden&&(x.mode==="shelf_browse"||(x.mode==="reading"||x.mode==="landing")&&x.experiments.expA==="framed_zoom");if(!n())return;const e=()=>{if(!n())return;const t=!!(Z?.viewTween||Z?.batteries?.screenRect);(x.mode==="shelf_browse"||t||x.viewJustChanged||Z?.tracking&&performance.now()<Z.awakeUntil+160)&&An(),x.viewJustChanged=t,fi=requestAnimationFrame(e)};An(),fi=requestAnimationFrame(e)}function ii(){fi&&(cancelAnimationFrame(fi),fi=0)}let ei;function Bi({selectedWork:n=x.highlightedWorkId,relocalizing:e=!1}={}){kt.reset();const t=x.experiments.expA==="framed_zoom"&&!x.stageFailed;le.readerOverlay.classList.toggle("is-framed",t),le.readerOverlay.classList.toggle("is-breakout",!t),le.readerOverlay.classList.toggle("is-lcd4",x.experiments.expD==="lcd4"),le.readerOverlay.dataset.screenTheme=x.screenTheme,!e&&x.highlightedWorkId&&(x.pendingWorkDialogId=x.highlightedWorkId),ei?.dispose?.();const i=le.readerOverlay.dataset.prepared===x.section;delete le.readerOverlay.dataset.prepared,ei=Vr({prepared:i,onInput:a=>qt(a),container:le.readerBody,...vs(x.section),highlightedPaperIndex:x.highlightedPaperIndex,highlightedWorkId:n,onJumpRoute:a=>zt(a),onPaperChange:a=>{x.highlightedPaperIndex=a},onPaperRead:a=>ki(a===null?"#research":"#paper/"+a),onBrowseShelf:()=>ti(),onOpenWork:a=>vl(a),onWorkChange:(a,s)=>Z?.setWorkLandscape(a,s),onAnnounce:vi}),t&&An()}function D0(){document.body.offsetHeight,requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.body.classList.remove("no-ui-transition")})})}function Bn({mode:n="reading",phase:e=null,animate:t=!0}={}){clearTimeout(us),t||document.body.classList.add("no-ui-transition"),x.mode=n,x.phase=e||(n==="landing"?"landing_zoom":"reading_zoom"),x.lastSectionBeforeBrowse=x.section,x.browseCooldownUntilMs=performance.now()+360,wn(),le.readerOverlay.hidden=!1,le.readerOverlay.classList.toggle("is-entering",t&&!x.reducedMotion),Bi(),n==="landing"&&Jn?.play("d",650),t||D0(),x.experiments.expA==="framed_zoom"?ha():(ii(),An());const i=performance.now();if(x.lastReadableAtMs=i,x.lastSelectAtMs!==null&&n==="reading"&&(x.lastSelectToReadableMs=Math.round((i-x.lastSelectAtMs)*100)/100),x.pendingWorkDialogId){const r=x.works.find(c=>c.id===x.pendingWorkDialogId);x.pendingWorkDialogId=null,r&&Yt.open(r,x.publications)}const a=le.workDialog.open?le.workDialog:le.readerBody;(a.querySelector(".picked")||a.querySelector("button:not([type=submit],[data-key]),a[href]"))?.classList.add("picked");const o=document.getElementById("reader-heading");if($i){const{leaf:r,href:c,scroll:l}=$i;$i=null,r!=null&&a.querySelector(`[data-leaf="${r}"]`)?.click();const f=[...a.querySelectorAll("a[data-related]")].find(d=>d.hash===c);f?.focus({preventScroll:!0});const u=f?.closest(".leaf,article,dialog");u&&(u.scrollTop=l)}else o&&!le.workDialog.open&&!a.querySelector(".catalog.reading")&&o.focus({preventScroll:!0});vi(pt("Opened {0} in handheld archive OS.",yd(x.section)))}function vs(n){return{section:n,publications:x.publications,works:x.works}}function _s(n){const e=le.readerOverlay;if(e.dataset.preview===n)return;ei?.dispose?.(),e.dataset.preview=n;const t=pl(n).section;e.dataset.section=t,e.hidden=!1,ei=Vr({container:le.readerBody,...vs(t),previewOnly:!0}),fi||ha()}function ml(){clearTimeout(us),ii(),Yt.close(),x.mode="shelf_browse",x.phase="shelf_browse",wn(),le.readerOverlay.classList.remove("is-entering","is-breakout"),le.readerOverlay.classList.add("is-framed"),x.hoveredCartridgeId?_s(x.hoveredCartridgeId):le.readerOverlay.hidden||ha(),vi(pt("Shelf browse mode active. Move across the top cartridge rack and click to insert."))}function gl(n="boot_static"){clearTimeout(us),ii(),Yt.close(),x.mode="boot",x.phase=n,wn(),ei?.dispose?.(),le.readerOverlay.hidden=!0}function ti(){if(kt.reset(),Bt.setOpen(!1),!(x.mode==="shelf_browse"||x.mode==="transition")&&!x.stageFailed)if(x.experiments.expA==="breakout"&&x.mode==="reading"&&(x.lastSectionBeforeBrowse=x.section),Z&&!x.stageFailed&&typeof Z.enterShelfBrowse=="function")try{Z.enterShelfBrowse()}catch(n){console.warn("[sunami-handheld] enterShelfBrowse failed:",n)}else ml(),Ke.play("browse")}function Ms(){if(x.mode!=="shelf_browse")return;if(x.section=x.lastSectionBeforeBrowse||"landing",x.browseCooldownUntilMs=performance.now()+450,Z&&!x.stageFailed&&typeof Z.exitShelfBrowse=="function")try{Z.exitShelfBrowse();return}catch(e){console.warn("[sunami-handheld] exitShelfBrowse failed:",e)}const n=x.section==="landing"?"landing":"reading";Bn({mode:n,phase:n==="landing"?"landing_zoom":"reading_zoom",animate:!x.reducedMotion})}function vl(n){if(!x.works.some(e=>e.id===n))return!1;if(x.section==="works"&&x.mode==="reading"){const e=x.works.find(t=>t.id===n);return e?(ki("#work/"+n),x.highlightedWorkId=n,Yt.open(e,x.publications),!0):!1}return zt("work/"+n),!0}function _i(){if(x.mode==="boot"){if(Ke.play("toggle"),Z&&!x.stageFailed&&typeof Z.skipBoot=="function")try{Z.skipBoot();return}catch(n){console.warn("[sunami-handheld] skipBoot failed:",n)}x.section="landing",Bn({mode:"landing",phase:"landing_zoom",animate:!1})}}function zt(n,{instant:e=!1,skipStageCall:t=!1,from:i=null,restore:a=null}={}){Ni=i,$i=a,kt.reset(),Bt.setOpen(!1);const s=pl(n),o=!!(e||x.reducedMotion);x.lastSelectAtMs=performance.now();const r=x.cartridges.find(c=>c.id===s.cartridgeId);if(x.activeCartridgeId=r?.id??(s.cartridgeId?s.section:null),x.section=s.section,x.highlightedPaperIndex=s.paperIndex,x.highlightedWorkId=s.workId,x.pendingWorkDialogId=s.workId,x.browseCooldownUntilMs=performance.now()+550,ki(s.hash),Yt.close(),x.pendingWorkDialogId=s.workId,s.section==="landing"){x.insertedCartridgeId="menu",x.stageReady?(x.whole=!x.autoZoom,Z.handoff.whole=x.whole,Z.home()):Bn({mode:"landing",animate:!1});return}It()&&x.autoZoom&&x.whole&&x.stageReady&&(x.whole=!1,Z.handoff.whole=!1),!t&&(x.stageReady?Z.openSection(x.activeCartridgeId,{instant:o}):Bn({mode:"reading",animate:!1}))}function N0(){ti()}function $a(n={}){n.expA==="breakout"&&Ja(!1);const e={...n};if(delete e.expB,e.expA==="inframe"&&(e.expA="framed_zoom"),e.expC==="eject850"&&(e.expC="insert_ritual"),x.experiments={...x.experiments,...e},wn(),ni(),Z&&!x.stageFailed&&typeof Z.setExperiments=="function")try{Z.setExperiments(e)}catch(t){console.warn("[sunami-handheld] setExperiments failed:",t)}e.expA&&(x.mode==="reading"||x.mode==="landing")&&(Bi(),x.experiments.expA==="framed_zoom"?ha():(ii(),An())),Ke.play("toggle")}function _l(n={}){if(n={...n},delete n.form,x.aesthetics={...x.aesthetics,...n},wn(),ni(),Z&&!x.stageFailed&&typeof Z.setAesthetics=="function")try{Z.setAesthetics(n)}catch(e){console.warn("[sunami-handheld] setAesthetics failed:",e)}Object.keys(n).length===1&&n.wear||((x.mode==="reading"||x.mode==="landing")&&x.experiments.expA==="framed_zoom"&&An(),Ke.play("toggle"))}function P0(n){x.screenTheme=n==="light"?"light":"dark",wn(),ni(),Ke.play("toggle")}function Ml(n){x.audioEnabled=!!n,Ke.setEnabled(x.audioEnabled),ni(),x.audioEnabled&&Ke.play("toggle")}function xl(){kt.reset(),Bt.setOpen(!1),Yt.close(),ki(""),Z&&!x.stageFailed&&typeof Z.replayBoot=="function"?(gl("boot_static"),x.whole=!x.autoZoom,Z.handoff.whole=x.whole,x.section="landing",x.highlightedWorkId=null,x.highlightedPaperIndex=null,x.pendingWorkDialogId=null,Z.replayBoot()):(window.location.hash="",window.location.reload())}function L0(n=1){Z&&!x.stageFailed&&typeof Z.scrollShelf=="function"&&Z.scrollShelf(n),Ke.play("hover")}function sa(n){const e=ms(n);gs(e),Z&&!x.stageFailed&&(typeof Z.hoverCartridgeById=="function"?Z.hoverCartridgeById(n||null):typeof Z.focusCartridge=="function"&&Z.focusCartridge(n||null))}function U0(n={}){const e=String(n.id||`custom-work-${x.works.length+1}`).toLowerCase().replace(/[^a-z0-9-_]/g,"-"),t={id:e,title:n.title||`New Prototype ${x.works.length+1}`,subtitle:n.subtitle||`${n.category||"Prototype"} · ${n.year||"2026"}`,category:n.category||"Prototype",year:String(n.year||"2026"),accentColor:n.accentColor||"#7C3AED",summary:n.summary||"Dynamically added WORKS[] entry for zero-modeling cartridge shelf verification.",detail:n.detail||n.summary||"",tags:Array.isArray(n.tags)?n.tags:["Prototype","Dynamic"],image:n.image||"",imageAlt:n.imageAlt||n.title||e,links:Array.isArray(n.links)?n.links:[],gallery:Array.isArray(n.gallery)?n.gallery:[]},i=x.works.findIndex(a=>a.id===e);return i>=0?x.works[i]=t:x.works.push(t),ua(),(x.mode==="reading"&&x.section==="works"||x.mode==="landing")&&Bi(),{workId:e,cartridgeId:`work/${e}`,worksCount:x.works.length,cartridgeCount:x.cartridges.length}}function O0(){return Yt.close(),x.works=la(os).map(rs),x.highlightedWorkId&&!x.works.some(n=>n.id===x.highlightedWorkId)&&(x.highlightedWorkId=null),ua(),(x.mode==="reading"&&x.section==="works"||x.mode==="landing")&&Bi(),{worksCount:x.works.length,cartridgeCount:x.cartridges.length}}function Ja(n){!x.stageReady||x.experiments.expA==="breakout"||(n!==x.whole&&(x.mode==="landing"||x.mode==="reading")&&Jn?.remember(),x.whole=n,Z.setWhole(n),Gr(n?-1:1,"zoom"),x.viewJustChanged=!0,wn())}function qt(n,e=!1,t=null,i=!1){if(!x.stageReady&&!x.stageFailed)return;if(n==="settings"&&(n="BtnSelect"),!i&&n!=="zoom"&&Z?.consoleRig&&(Z.consoleRig.pressButton(n,t),Z.wake()),x.mode==="transition"){if(n==="BtnB"||n==="BtnSelect")return zt("landing");if(n==="BtnL"||n==="BtnR"){const d=x.cartridges.map(g=>g.id),p=d.indexOf(x.section);return zt(d[(p+(n==="BtnL"?-1:1)+d.length)%d.length])}else(n==="BtnStart"||n==="BtnA")&&Z.completeCut();return}const a=["Up","Left","BtnL"].includes(n)?-1:1,s=["Up","Down","Left","Right"].includes(n),o=n==="BtnR"||n==="BtnL";if(n==="zoom"){["landing","reading"].includes(x.mode)&&Ja(!x.whole);return}if(s&&x.mode==="boot"&&Z?.startAt!=null&&Z.skipBoot(),Bt.open)return Bt.handle(n);if(x.mode==="landing"&&kt.press(n,i)){kt.active&&Jn?.clear();return}if(n==="BtnSelect"&&x.mode==="landing"){Jn?.clear(),Bt.setOpen(!0),Ke.play("toggle");return}if(x.mode==="boot"){if(e&&s&&!It())return Ja(!0),_i();n==="BtnSelect"||s||o?(ti(),sa(x.cartridges[0].id)):n==="BtnB"?_i():Z?.startTitle(!1);return}if(x.mode==="shelf_browse"){const d=Z?.shelf?.rackCards??x.cartridges,p=d.findIndex(g=>g.id===x.hoveredCartridgeId);if(n==="BtnB"||n==="BtnSelect"||n==="BtnStart")return Ms();if(n==="BtnA"&&p>=0)return zt(d[p].id);sa(d[p<0?0:(p+a+d.length)%d.length].id);return}if(le.workDialog.open&&Yt.viewer?.(n)||n==="BtnB"&&!le.workDialog.open&&x.section==="research"&&hs())return;if(!le.workDialog.open&&ei?.(n)){s&&Ke.play("hover");return}if(n==="BtnSelect")return ti();if(n==="BtnStart")return zt("landing");if(n==="BtnB")return le.workDialog.open?Yt.close():x.section==="landing"?void 0:zt("landing");if(o){const d=x.cartridges.map(p=>p.id);return x.section==="landing"?qt(a<0?"Up":"Down",!1,null,!0):zt(d[(d.indexOf(x.section)+a+d.length)%d.length])}const r=le.workDialog.open?le.workDialog:le.readerBody,c=le.readerBody.querySelector(".resume"),l=le.workDialog.open?le.workDialog:c?.scrollHeight>c?.clientHeight?c:le.readerBody.parentElement,f=[...r.querySelectorAll("button:not([type=submit],[data-key]),a[href],video")].filter(d=>d.getClientRects().length),u=f.findIndex(d=>d.classList.contains("picked"));if(n==="BtnA"){const d=f[Math.max(0,u)];d?.tagName==="VIDEO"?d.paused?d.play():d.pause():d?.click();return}if(s){if((!f.length||["about","cv"].includes(x.section)||le.workDialog.open)&&["Up","Down"].includes(n)){l.scrollBy({top:a*l.clientHeight*.62,behavior:x.reducedMotion?"instant":"smooth"});return}if(!f.length)return;const d=f[(u+a+f.length)%f.length];for(const p of f)p.classList.toggle("picked",p===d);d.focus({preventScroll:!0}),d.matches(".doi-link")&&!d.parentElement.matches(".current")&&d.dispatchEvent(new Event("padmove")),d.scrollIntoView({block:d.matches(".doi-link")?"start":"nearest"}),Ke.play("hover")}}function F0(){document.getElementById("touch-start").onclick=()=>qt("BtnStart");const n=document.getElementById("touch-zoom");n.insertAdjacentHTML("afterbegin",Ed),n.onclick=()=>qt("zoom"),document.getElementById("touch-skip").onclick=()=>Z?.completeCut(!0),document.getElementById("touch-cancel").onclick=Ms,document.getElementById("touch-insert").onclick=()=>qt("BtnA"),le.readerOverlay.addEventListener("click",i=>{!It()||!x.whole||kt.active||!i.detail||x.stageFailed||(i.preventDefault(),i.stopImmediatePropagation(),qt("zoom"))},!0);for(const i of["pointerdown","pointerup","keydown"])window.addEventListener(i,a=>{a.isTrusted&&(a.type!=="pointerdown"||a.pointerType==="mouse")&&Ke.unlock()},{capture:!0});le.workDialog.addEventListener("click",i=>{i.target.closest("[data-key=zoom]")&&qt("zoom")}),le.readerOverlay.addEventListener("click",i=>{const a=i.target.closest("a[data-related]");if(!a||i.defaultPrevented||i.ctrlKey||i.metaKey||i.altKey||i.shiftKey)return;i.preventDefault();const s=a.hash.slice(1);if(Ni?.route===s)return hs();zt(s,{from:{route:location.hash.slice(1)||x.section,leaf:a.closest(".leaf")?le.readerBody.querySelector("[data-leaf][aria-pressed=true]")?.dataset.leaf:null,href:a.hash,scroll:a.closest(".leaf,article,dialog")?.scrollTop||0}})}),le.readerOverlay.addEventListener("dblclick",i=>{!kt.active&&!i.target.closest("a,button,video,dialog,input,label,#device-settings")&&!window.getSelection()?.toString()&&qt("zoom")});let e=null;window.addEventListener("pointerdown",i=>{if(le.workDialog.open&&le.workDialog.setAttribute("closedby",i.target.closest("#language-rack")||ps.open&&i.target===le.canvas?"closerequest":"any"),i.pointerType==="mouse"||!i.isPrimary||e)return;const a=i.target.closest(`#touch-dock button,.commands :is(a,button),.work-dialog-header button,
      .viewer-controls button,.options button,.bio-detail nav button,.identity [data-bio],
      .projects .selector button,.see-more,.copy,.channel`);!a||It()&&x.whole&&le.readerOverlay.contains(a)&&!kt.active||(e={id:i.pointerId,key:a},a.classList.add("touch-held"))},!0);const t=i=>{e&&(i===void 0||i===e.id)&&(e.key.classList.remove("touch-held"),e=null);const a=Z?.consoleRig?.feedback;a&&(i===void 0?a.reset():a.release(i),a.moving&&Z.wake())};window.addEventListener("keyup",i=>t(i.code||i.key),!0);for(const i of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(i,a=>t(a.pointerId),!0);window.addEventListener("blur",()=>t()),window.addEventListener("keydown",i=>{if(Z?.batteries?.active)return;if(le.workDialog.open&&i.target.closest?.("video")&&!i.ctrlKey&&!i.altKey&&!i.metaKey&&!i.defaultPrevented){const o={escape:"BtnB",backspace:"BtnB",b:"BtnB",z:"zoom",a:"BtnA"}[i.key.toLowerCase()];if(o&&!document.fullscreenElement){i.preventDefault(),i.repeat||qt(o);return}}if(i.defaultPrevented||i.ctrlKey||i.altKey||i.metaKey||!Bt.open&&i.target.closest?.("input,textarea,select,video")||i.target.isContentEditable||["Enter"," "].includes(i.key)&&!kt.expectsA&&(!Bt.open||!i.target.closest(".settings-list"))&&i.target.closest?.("button,a")&&!i.target.matches(".doi-link")&&i.target.matches(":focus-visible"))return;const a=i.key==="Process"&&x.mode==="landing"&&!Bt.open&&({KeyA:"a",KeyB:"b",KeyS:"s"}[i.code]||i.code)||i.key,s={ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right",Enter:"BtnA"," ":"BtnA",Escape:"BtnB",Backspace:"BtnB",a:"BtnA",b:"BtnB",s:"BtnSelect",l:"BtnL",r:"BtnR",z:"zoom",",":"settings"}[a.length===1?a.toLowerCase():a];s&&(i.preventDefault(),(!i.repeat||["Up","Down","Left","Right"].includes(s))&&qt(s,!1,i.code||i.key,i.repeat))}),window.addEventListener("hashchange",()=>{if(Qa)return;const i=kr(window.location.hash);i.type==="shelf"?ti():i.type==="landing"?zt("landing",{instant:!0}):zt(i.raw,{instant:!0})}),window.addEventListener("resize",()=>{document.body.toggleAttribute("data-phone",It()),requestAnimationFrame(()=>{le.readerOverlay.hidden||An()}),(x.mode==="reading"||x.mode==="landing")&&x.experiments.expA==="framed_zoom"&&An()}),ul.addEventListener("change",i=>{x.reducedMotion=i.matches,Z&&(Z.reducedMotion=i.matches,Z.shelf&&(Z.shelf.reducedMotion=i.matches)),i.matches&&Z?.initialized&&(Z.consoleRig.feedback?.settle(),Z.effects.cancel(),Z.state==="transition"&&Z.completeCut(!0),Z.viewTween&&Z.setWhole(Z.handoff.whole),Z.wake()),Yt.setReducedMotion(i.matches),i.matches&&x.mode==="boot"&&_i()})}function k0(){window.__SUNAMI_DEBUG__={getState(){const n=Z&&typeof Z.getDiagnostics=="function"?Z.getDiagnostics():{},e=le.readerOverlay.hidden?null:le.readerOverlay.getBoundingClientRect();return{mode:x.mode,phase:n.phase||x.phase,section:x.section,insertedCartridgeId:Z?n.insertedCartridgeId:x.insertedCartridgeId,activeCartridgeId:x.activeCartridgeId,hoveredCartridgeId:x.hoveredCartridgeId,consolePitchDeg:n.consolePitchDeg??null,bootElapsedMs:n.bootElapsedMs??null,highlightedPaperIndex:x.highlightedPaperIndex,highlightedWorkId:x.highlightedWorkId,openDialogWorkId:Yt.currentWorkId,experiments:{...x.experiments},aesthetics:{...x.aesthetics},screenTheme:x.screenTheme,audioEnabled:x.audioEnabled,breathVoice:x.breathVoice,locale:Tt,autoZoom:x.autoZoom,lcd:x.lcd,settingsOpen:Bt.open,whole:x.whole,reducedMotion:x.reducedMotion,stageReady:x.stageReady,stageFailed:x.stageFailed,worksCount:x.works.length,publicationsCount:x.publications.length,cartridgeCount:x.cartridges.length,cartridgeIds:x.cartridges.map(t=>t.id),lastSelectToReadableMs:x.lastSelectToReadableMs,readerVisible:!le.readerOverlay.hidden,readerRectPx:e?{left:Math.round(e.left),top:Math.round(e.top),width:Math.round(e.width),height:Math.round(e.height)}:null,screenRectPx:n.screenRectPx||(Z&&typeof Z.getScreenRectPx=="function"?Z.getScreenRectPx():x.lastScreenRectPx),motionSpecSource:x.motionSpec?.source||"fallback-default"}},getDiagnostics(){const n=Z&&typeof Z.getDiagnostics=="function"?Z.getDiagnostics():{};return{...n,state:n.state||x.mode,phase:n.phase||x.phase,padRotation:Z?.consoleRig?.activeEntry?.pad?.pivot.rotation.toArray().slice(0,2),insertedCartridgeId:n.insertedCartridgeId??x.insertedCartridgeId,activeForm:n.activeForm||x.aesthetics.form,activeShell:n.activeShell||x.aesthetics.shell,experiments:n.experiments||{...x.experiments},screenTheme:x.screenTheme,cartridgeCount:x.cartridges.length,lastSelectToReadableMs:x.lastSelectToReadableMs,motionSpecSource:x.motionSpec?.source||"fallback-default"}},setExperiments:n=>$a(n),setAesthetics:n=>_l(n),setScreenTheme:n=>P0(n),skipBoot:()=>_i(),replayBoot:()=>xl(),enterShelfBrowse:()=>ti(),exitShelfBrowse:()=>Ms(),hoverCartridge:n=>sa(n),focusCartridge:n=>sa(n),scrollShelf:n=>L0(n),inspectCartridge(n,e=!1,t=!1,i=0){const{shelf:a,shelfScene:s}=Z;if(s.getObjectByName("Cutaway")?.removeFromParent(),Z.consoleRig.root.visible=!n,Z.wake(),!n)return;const o=a.findById(n),r=o.pivot.clone();r.name="Cutaway",r.position.set(0,-.062,1.52),r.rotation.set(i?.28:.095,e?Math.PI+.16+i:-.16+i,i?-.14:0),r.scale.setScalar(3.18),r.visible=!0,r.traverse(f=>{f.isMesh&&(f.raycast=()=>{},f.visible=!t||f.material.name==="Mat_CartCircuit"||f.material===a.goldPinsMat)}),s.add(r);const c=[...a.slots.map(f=>f.pivot.children.find(u=>u.material===f.shellMat)),a.flyingShellMesh,a.seatedShellMesh];return{shared:!a.isFallback&&c.every(f=>f?.geometry===a.sharedShellGeo&&f.material.normalMap===a.sharedLettering&&f.material.aoMap===a.sharedShellAoMap),resin:o.shellMat.userData.resin.value,atlas:a.finish.circuit.value?.name}},inspectSlot(n=0,e=0,t=0){const i=Z.consoleRig.root;n||e?le.readerOverlay.style.setProperty("display","none","important"):le.readerOverlay.style.removeProperty("display"),i.rotation.set(e,n,0,"XYZ"),Z.wake();const a=Z.consoleRig.getSlotMount(),s=Z.shelf.seatedGroup;return s.position.y=a.userData.seatedOffsetY+t,{lip:a.position.toArray(),seat:s.position.toArray(),yaw:s.rotation.y}},openSection:(n,e)=>zt(n,e),selectCartridge:(n,e)=>zt(n,e),returnToShelf:()=>N0(),openWorkDetail:n=>vl(n),closeWorkDetail:()=>Yt.close(),addWorkItem:n=>U0(n),resetWorks:()=>O0(),setSettingsOpen:n=>{kt.reset(),Bt.setOpen(n)},setAudioEnabled:n=>Ml(n),getCartridges:()=>x.cartridges.map(n=>({...n})),getWorks:()=>la(x.works)}}function B0(n){const e=x.mode==="transition"||x.mode==="boot",t=typeof n=="string"?n:n?.state,i=typeof n=="object"?n?.phase:null;t&&t!=="boot"&&window.skipPrimer?.(),t!=="reading"&&t!=="landing"&&delete le.readerOverlay.dataset.prepared,t&&t!=="landing"&&(kt.reset(),Bt.setOpen(!1)),i==="cart_flip_insert"&&n?.cartridge?.id==="contact"&&!Z?.contactClean&&Ke.prepareRepair(),x.phase==="contact_fail"&&i!=="contact_fail"&&Ke.stopSample(Ke.lineSample),x.phase==="contact_blow"&&i!=="contact_blow"&&Ke.stopSample(Ke.breathSample),i&&(x.phase=i,document.body.dataset.phase=i),(t==="boot"||t==="landing")&&(x.insertedCartridgeId="menu"),typeof n=="object"&&n?.cartridge?.id&&(t==="reading"||i==="cart_seated")&&(x.insertedCartridgeId=n.cartridge.id),t==="reading"?Bn({mode:"reading",phase:i||"reading_zoom",animate:x.stageReady&&!x.reducedMotion}):t==="landing"||i==="landing_zoom"?(x.section="landing",Bn({mode:"landing",phase:"landing_zoom",animate:!1})):t==="shelf"||t==="shelf_browse"||i==="shelf_browse"?ml():t==="boot"?gl(i||"boot_static"):t==="transition"&&(ii(),ei?.dispose?.(),le.readerOverlay.hidden=!0,x.mode="transition",i==="cart_title"&&(le.readerOverlay.dataset.prepared=x.section,Ad(le.readerBody,vs(x.section))),i==="contact_fail"&&vi(pt("The cartridge did not start. Retrying automatically. B returns to the menu.")),i==="contact_pins"&&vi(pt("Breathing on the cartridge contacts.")),i&&(x.phase=i),wn()),t==="reading"||t==="landing"?e&&!x.reducedMotion&&Gr(1,"power"):wd()}async function z0(){const n=new URLSearchParams(location.search);wn(),F0(),k0(),n.has("inspect")&&(window.__SUNAMI_DEBUG__.inspection=()=>Z,window.__SUNAMI_DEBUG__.setLook=t=>{nl(t),Z?.wake()}),x.motionSpec=await Dm(),Ke.setMotionSpec(x.motionSpec),ua();const e=ht.type!=="landing";(ht.type==="section"||ht.type==="paper"||ht.type==="work")&&(x.section=ht.section,x.highlightedPaperIndex=ht.paperIndex,x.highlightedWorkId=ht.workId,x.pendingWorkDialogId=ht.type==="work"?ht.workId:null,x.insertedCartridgeId=ht.type==="paper"?`paper/${ht.paperIndex}`:ht.type==="work"?`work/${ht.workId}`:ht.section);try{Z=new A0(le.canvas,{motionSpec:x.motionSpec,cartridges:x.cartridges,experiments:{...x.experiments},aesthetics:{...x.aesthetics},reducedMotion:x.reducedMotion,initialRoute:e?ht.raw:null,whole:x.whole,lcd:x.lcd,onFirstFrame:()=>window.showStage(e||Z.state!=="boot"),onGeometryChange:()=>{x.viewJustChanged=!0},onControl:qt,canUseDesk:()=>!kt.active&&!Bt.open&&!le.workDialog.open,onTitleReady:()=>{document.getElementById("touch-start").hidden=!1},onStateChange:B0,onCartridgeHover:i=>gs(i),onCartridgeSelect:i=>{const a=ms(i);a?.id&&zt(a.id,{skipStageCall:!0})},onBootComplete:()=>{!e&&x.mode==="boot"&&(x.section="landing",Bn({mode:"landing",phase:"landing_zoom",animate:!1}))},onAudioCue:(i,a)=>Ke.play(i,a)}),await Z.init(),x.stageReady=!0,It()||(Jn=Hm({state:x,settings:Bt,secret:kt}),x.mode==="landing"&&Jn.play("d",650));const t=window.consumeIntent?.();t&&!e&&!x.reducedMotion&&requestAnimationFrame(()=>{Z.state==="boot"&&(t!=="start"&&t.clientY<innerHeight*.18&&Z._handlePointerDown(t),Z.state==="boot"&&_i())}),ht.type==="shelf"?ti():(e||x.reducedMotion)&&(x.mode==="boot"&&!e&&_i(),An())}catch(t){window.consumeIntent?.(),x.stageFailed=!0,window.showStage(!0),console.warn("[sunami-handheld] HandheldStage initialization fallback:",t),le.webglFallback.hidden=!1;const i=e?"reading":"landing";Bn({mode:i,phase:i==="reading"?"reading_zoom":"landing_zoom",animate:!1})}}window.addEventListener("beforeunload",()=>{ii(),kt.reset(),Ke.dispose(),Z&&typeof Z.dispose=="function"&&Z.dispose()});z0();export{Ya as P,yn as l};
