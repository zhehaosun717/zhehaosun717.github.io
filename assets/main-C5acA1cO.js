const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./starFerry-Kmqv8A21.js","./urlState-CH92HPIW.js","./urlState-Bg1Rxm3v.css","./lake-CxvLT5tk.js","./starFerry-FHy1TJ3t.css","./OpticsStudy-Bq-dLL1G.js","./preload-helper-B5U0W3t5.js"])))=>i.map(i=>d[i]);
import{_ as Ws}from"./preload-helper-B5U0W3t5.js";import{U as pn,c as ol,N as mn,S as tn,C as Ee,R as ll,e as ot,w as Ze,V as Et,l as mr,M as Bt,F as Xs,W as gr,a as sn,b as dt,L as an,H as On,D as Kt,B as Yt,d as Qt,f as J,p as cl,g as si,h as fi,i as vr,j as dl,k as je,O as Zi,m as st,E as ul,P as ii,A as fl,n as aa,o as Qe,q as xn,r as ni,s as oi,t as wi,u as Yn,v as hl,x as Ys,y as li,z as Rt,G as Vi,I as Ii,J as ci,K as Tn,Q as $t,T as pl,X as Hn,Y as _r,Z as ml,_ as gl,$ as mi,a0 as vl,a1 as _l,a2 as Ml,a3 as xl,a4 as Sl,a5 as Tl,a6 as El,a7 as bl,a8 as Al,a9 as yl,aa as wl,ab as Il,ac as Cl,ad as Dl,ae as Rl,af as js,ag as jn,ah as Fi,ai as Mi,aj as qs,ak as Sn,al as Nl,am as Pl,an as za,ao as Ll,ap as Ga,aq as Ul,ar as Ol,as as Fl,at as Xe,au as Bl,av as kl,aw as zl,ax as wt,ay as rn,az as Bi,aA as Gl,aB as En,aC as xi,aD as Ln,aE as Hl,aF as Zs,aG as Ks,aH as Qs,aI as Wi,aJ as $s,aK as Js,aL as eo,aM as en,aN as Ki,aO as on,aP as Vl,aQ as Wl,aR as Xl,aS as Yl,aT as to,aU as jl,aV as ql,aW as Zl,aX as ra,aY as sa,aZ as oa,a_ as la,a$ as Mr,b0 as xr,b1 as Sr,b2 as Tr,b3 as Er,b4 as br,b5 as Ar,b6 as yr,b7 as wr,b8 as ba,b9 as Ir,ba as Cr,bb as Dr,bc as Rr,bd as Nr,be as Pr,bf as Lr,bg as Ur,bh as Or,bi as Fr,bj as Br,bk as kr,bl as zr,bm as Gr,bn as Hr,bo as Vr,bp as Wr,bq as Xr,br as Yr,bs as jr,bt as Aa,bu as qr,bv as Kl,bw as Ql,bx as $l,by as Jl,bz as ec,bA as tc,bB as nc,bC as ic,bD as Zr,bE as ac,bF as ki,bG as rc,bH as Kr,bI as Qr,bJ as ya,bK as no,bL as sc,bM as $r,bN as oc,bO as io,bP as wa,bQ as ao,bR as lc,bS as ro,bT as so,bU as oo,bV as Ha,bW as lo,bX as co,bY as uo,bZ as Jr,b_ as fo,b$ as ca,c0 as da,c1 as cc,c2 as dc,c3 as es,c4 as kt,c5 as uc,c6 as fc,c7 as hc,c8 as pc,c9 as mc,ca as gc,cb as Ia,cc as vc,cd as _c,ce as Mc,cf as Mt,cg as Ti,ch as ho,ci as Ot,cj as Ei,ck as xt,cl as xc,cm as Sc,cn as ts,co as Ca,cp as Da,cq as Tc,cr as We,cs as we,ct as Ec,cu as Ra,cv as po,cw as bc,cx as bi,cy as mo,cz as ln,cA as Ac,cB as yc,cC as Nn,cD as wc,cE as Va,cF as Ic,cG as go,cH as Wa,cI as Cc,cJ as Dc,cK as Rc,cL as ua,cM as Nc,cN as yt,cO as Pc,cP as Lc,cQ as Uc,cR as Oc,cS as Fc,cT as vo,cU as Pt,cV as gn,cW as Bc,cX as kc,cY as zc,cZ as Gc,c_ as _o,c$ as Hc,d0 as ns,d1 as is,d2 as as,d3 as Vc,d4 as nn,d5 as Wc,d6 as hi,d7 as Ci,d8 as Xi,d9 as Lt,da as Pn,db as Xc,dc as Ai,dd as Xa,de as Jt,df as Yc,dg as jc,dh as rs,di as Li,dj as Mo,dk as Yi,dl as Nt,dm as ss,dn as os,dp as qc,dq as ls,dr as Zc,ds as Kc,dt as Qc,du as $c,dv as xo,dw as Jc,dx as So,dy as To,dz as Qi,dA as ed,dB as Ya,dC as ja,dD as td,dE as nd,dF as id,dG as ad,dH as rd,dI as Eo,dJ as sd,dK as bo,dL as Ao,dM as od,dN as ld}from"./urlState-CH92HPIW.js";import{l as cd}from"./lake-CxvLT5tk.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yo(){let n=null,e=!1,t=null,i=null;function a(r,s){t(r,s),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function dd(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<f.length;p++){const _=f[d],E=f[p];E.start<=_.start+_.count+1?_.count=Math.max(_.count,E.start+E.count-_.start):(++d,f[d]=E)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){const E=f[p];n.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:r,update:s}}var ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fd=`#ifdef USE_ALPHAHASH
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
#endif`,hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,_d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ld=`#define PI 3.141592653589793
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
} // validated`,Ud=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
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
}`,Jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iu=`#ifdef USE_ENVMAP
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
#endif`,au=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,su=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lu=`PhysicalMaterial material;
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
#endif`,cu=`uniform sampler2D dfgLUT;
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
}`,du=`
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
#endif`,uu=`#if defined( RE_IndirectDiffuse )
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
#endif`,fu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hu=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,pu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_u=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Su=`#if defined( USE_POINTS_UV )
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
#endif`,Tu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Au=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wu=`#ifdef USE_MORPHTARGETS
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
#endif`,Iu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Du=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ru=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lu=`#ifdef USE_NORMALMAP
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
#endif`,Uu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ou=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ku=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ju=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ku=`float getShadowMask() {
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
}`,Qu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$u=`#ifdef USE_SKINNING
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
#endif`,Ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ef=`#ifdef USE_SKINNING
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
#endif`,tf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sf=`#ifdef USE_TRANSMISSION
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
#endif`,of=`#ifdef USE_TRANSMISSION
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
#endif`,lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ff=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hf=`uniform sampler2D t2D;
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
}`,pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`#include <common>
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
}`,Mf=`#if DEPTH_PACKING == 3200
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
}`,xf=`#define DISTANCE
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
}`,Sf=`#define DISTANCE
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ef=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bf=`uniform float scale;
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
}`,Af=`uniform vec3 diffuse;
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
}`,yf=`#include <common>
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
}`,wf=`uniform vec3 diffuse;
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
}`,If=`#define LAMBERT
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
}`,Cf=`#define LAMBERT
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
}`,Df=`#define MATCAP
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
}`,Rf=`#define MATCAP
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
}`,Nf=`#define NORMAL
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
}`,Pf=`#define NORMAL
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
}`,Lf=`#define PHONG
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
}`,Uf=`#define PHONG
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
}`,Of=`#define STANDARD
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
}`,Ff=`#define STANDARD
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
}`,Bf=`#define TOON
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
}`,kf=`#define TOON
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
}`,zf=`uniform float size;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Vf=`uniform vec3 color;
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
}`,Wf=`uniform float rotation;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:ud,alphahash_pars_fragment:fd,alphamap_fragment:hd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:vd,aomap_pars_fragment:_d,batching_pars_vertex:Md,batching_vertex:xd,begin_vertex:Sd,beginnormal_vertex:Td,bsdfs:Ed,iridescence_fragment:bd,bumpmap_pars_fragment:Ad,clipping_planes_fragment:yd,clipping_planes_pars_fragment:wd,clipping_planes_pars_vertex:Id,clipping_planes_vertex:Cd,color_fragment:Dd,color_pars_fragment:Rd,color_pars_vertex:Nd,color_vertex:Pd,common:Ld,cube_uv_reflection_fragment:Ud,defaultnormal_vertex:Od,displacementmap_pars_vertex:Fd,displacementmap_vertex:Bd,emissivemap_fragment:kd,emissivemap_pars_fragment:zd,colorspace_fragment:Gd,colorspace_pars_fragment:Hd,envmap_fragment:Vd,envmap_common_pars_fragment:Wd,envmap_pars_fragment:Xd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:iu,envmap_vertex:jd,fog_vertex:qd,fog_pars_vertex:Zd,fog_fragment:Kd,fog_pars_fragment:Qd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:Jd,lights_lambert_fragment:eu,lights_lambert_pars_fragment:tu,lights_pars_begin:nu,lights_toon_fragment:au,lights_toon_pars_fragment:ru,lights_phong_fragment:su,lights_phong_pars_fragment:ou,lights_physical_fragment:lu,lights_physical_pars_fragment:cu,lights_fragment_begin:du,lights_fragment_maps:uu,lights_fragment_end:fu,lightprobes_pars_fragment:hu,logdepthbuf_fragment:pu,logdepthbuf_pars_fragment:mu,logdepthbuf_pars_vertex:gu,logdepthbuf_vertex:vu,map_fragment:_u,map_pars_fragment:Mu,map_particle_fragment:xu,map_particle_pars_fragment:Su,metalnessmap_fragment:Tu,metalnessmap_pars_fragment:Eu,morphinstance_vertex:bu,morphcolor_vertex:Au,morphnormal_vertex:yu,morphtarget_pars_vertex:wu,morphtarget_vertex:Iu,normal_fragment_begin:Cu,normal_fragment_maps:Du,normal_pars_fragment:Ru,normal_pars_vertex:Nu,normal_vertex:Pu,normalmap_pars_fragment:Lu,clearcoat_normal_fragment_begin:Uu,clearcoat_normal_fragment_maps:Ou,clearcoat_pars_fragment:Fu,iridescence_pars_fragment:Bu,opaque_fragment:ku,packing:zu,premultiplied_alpha_fragment:Gu,project_vertex:Hu,dithering_fragment:Vu,dithering_pars_fragment:Wu,roughnessmap_fragment:Xu,roughnessmap_pars_fragment:Yu,shadowmap_pars_fragment:ju,shadowmap_pars_vertex:qu,shadowmap_vertex:Zu,shadowmask_pars_fragment:Ku,skinbase_vertex:Qu,skinning_pars_vertex:$u,skinning_vertex:Ju,skinnormal_vertex:ef,specularmap_fragment:tf,specularmap_pars_fragment:nf,tonemapping_fragment:af,tonemapping_pars_fragment:rf,transmission_fragment:sf,transmission_pars_fragment:of,uv_pars_fragment:lf,uv_pars_vertex:cf,uv_vertex:df,worldpos_vertex:uf,background_vert:ff,background_frag:hf,backgroundCube_vert:pf,backgroundCube_frag:mf,cube_vert:gf,cube_frag:vf,depth_vert:_f,depth_frag:Mf,distance_vert:xf,distance_frag:Sf,equirect_vert:Tf,equirect_frag:Ef,linedashed_vert:bf,linedashed_frag:Af,meshbasic_vert:yf,meshbasic_frag:wf,meshlambert_vert:If,meshlambert_frag:Cf,meshmatcap_vert:Df,meshmatcap_frag:Rf,meshnormal_vert:Nf,meshnormal_frag:Pf,meshphong_vert:Lf,meshphong_frag:Uf,meshphysical_vert:Of,meshphysical_frag:Ff,meshtoon_vert:Bf,meshtoon_frag:kf,points_vert:zf,points_frag:Gf,shadow_vert:Hf,shadow_frag:Vf,sprite_vert:Wf,sprite_frag:Xf},ue={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},hn={basic:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:kt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:kt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:kt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:kt([ue.points,ue.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:kt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:kt([ue.common,ue.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:kt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:kt([ue.sprite,ue.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:kt([ue.common,ue.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:kt([ue.lights,ue.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};hn.physical={uniforms:kt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Ui={r:0,b:0,g:0},Yf=new Bt,wo=new Xe;wo.set(-1,0,0,0,1,0,0,0,1);function jf(n,e,t,i,a,r){const s=new Ee(0);let o=a===!0?0:1,l,c,h=null,f=0,d=null;function p(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){const I=T.backgroundBlurriness>0;w=e.get(w,I)}return w}function _(T){let w=!1;const I=p(T);I===null?u(s,o):I&&I.isColor&&(u(I,1),w=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(T,w){const I=p(w);I&&(I.isCubeTexture||I.mapping===Ki)?(c===void 0&&(c=new je(new Tn(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:wa(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,A,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=I,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yf.makeRotationFromEuler(w.backgroundRotation)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wo),c.material.toneMapped=dt.getTransfer(I.colorSpace)!==st,(h!==I||f!==I.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=I,f=I.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new je(new en(2,2),new wt({name:"BackgroundMaterial",uniforms:wa(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=dt.getTransfer(I.colorSpace)!==st,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||f!==I.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=I,f=I.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function u(T,w){T.getRGB(Ui,io(n)),t.buffers.color.setClear(Ui.r,Ui.g,Ui.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(T,w=1){s.set(T),o=w,u(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,u(s,o)},render:_,addToRenderList:E,dispose:m}}function qf(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=d(null);let r=a,s=!1;function o(y,O,V,W,U){let F=!1;const G=f(y,W,V,O);r!==G&&(r=G,c(r.object)),F=p(y,W,V,U),F&&_(y,W,V,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(F||s)&&(s=!1,I(y,O,V,W),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function f(y,O,V,W){const U=W.wireframe===!0;let F=i[O.id];F===void 0&&(F={},i[O.id]=F);const G=y.isInstancedMesh===!0?y.id:0;let K=F[G];K===void 0&&(K={},F[G]=K);let ce=K[V.id];ce===void 0&&(ce={},K[V.id]=ce);let xe=ce[U];return xe===void 0&&(xe=d(l()),ce[U]=xe),xe}function d(y){const O=[],V=[],W=[];for(let U=0;U<t;U++)O[U]=0,V[U]=0,W[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:W,object:y,attributes:{},index:null}}function p(y,O,V,W){const U=r.attributes,F=O.attributes;let G=0;const K=V.getAttributes();for(const ce in K)if(K[ce].location>=0){const Ie=U[ce];let Se=F[ce];if(Se===void 0&&(ce==="instanceMatrix"&&y.instanceMatrix&&(Se=y.instanceMatrix),ce==="instanceColor"&&y.instanceColor&&(Se=y.instanceColor)),Ie===void 0||Ie.attribute!==Se||Se&&Ie.data!==Se.data)return!0;G++}return r.attributesNum!==G||r.index!==W}function _(y,O,V,W){const U={},F=O.attributes;let G=0;const K=V.getAttributes();for(const ce in K)if(K[ce].location>=0){let Ie=F[ce];Ie===void 0&&(ce==="instanceMatrix"&&y.instanceMatrix&&(Ie=y.instanceMatrix),ce==="instanceColor"&&y.instanceColor&&(Ie=y.instanceColor));const Se={};Se.attribute=Ie,Ie&&Ie.data&&(Se.data=Ie.data),U[ce]=Se,G++}r.attributes=U,r.attributesNum=G,r.index=W}function E(){const y=r.newAttributes;for(let O=0,V=y.length;O<V;O++)y[O]=0}function u(y){m(y,0)}function m(y,O){const V=r.newAttributes,W=r.enabledAttributes,U=r.attributeDivisors;V[y]=1,W[y]===0&&(n.enableVertexAttribArray(y),W[y]=1),U[y]!==O&&(n.vertexAttribDivisor(y,O),U[y]=O)}function T(){const y=r.newAttributes,O=r.enabledAttributes;for(let V=0,W=O.length;V<W;V++)O[V]!==y[V]&&(n.disableVertexAttribArray(V),O[V]=0)}function w(y,O,V,W,U,F,G){G===!0?n.vertexAttribIPointer(y,O,V,U,F):n.vertexAttribPointer(y,O,V,W,U,F)}function I(y,O,V,W){E();const U=W.attributes,F=V.getAttributes(),G=O.defaultAttributeValues;for(const K in F){const ce=F[K];if(ce.location>=0){let xe=U[K];if(xe===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor)),xe!==void 0){const Ie=xe.normalized,Se=xe.itemSize,Re=e.get(xe);if(Re===void 0)continue;const $e=Re.buffer,ke=Re.type,Z=Re.bytesPerElement,pe=ke===n.INT||ke===n.UNSIGNED_INT||xe.gpuType===to;if(xe.isInterleavedBufferAttribute){const ae=xe.data,Ce=ae.stride,Pe=xe.offset;if(ae.isInstancedInterleavedBuffer){for(let De=0;De<ce.locationSize;De++)m(ce.location+De,ae.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let De=0;De<ce.locationSize;De++)u(ce.location+De);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let De=0;De<ce.locationSize;De++)w(ce.location+De,Se/ce.locationSize,ke,Ie,Ce*Z,(Pe+Se/ce.locationSize*De)*Z,pe)}else{if(xe.isInstancedBufferAttribute){for(let ae=0;ae<ce.locationSize;ae++)m(ce.location+ae,xe.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let ae=0;ae<ce.locationSize;ae++)u(ce.location+ae);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let ae=0;ae<ce.locationSize;ae++)w(ce.location+ae,Se/ce.locationSize,ke,Ie,Se*Z,Se/ce.locationSize*ae*Z,pe)}}else if(G!==void 0){const Ie=G[K];if(Ie!==void 0)switch(Ie.length){case 2:n.vertexAttrib2fv(ce.location,Ie);break;case 3:n.vertexAttrib3fv(ce.location,Ie);break;case 4:n.vertexAttrib4fv(ce.location,Ie);break;default:n.vertexAttrib1fv(ce.location,Ie)}}}}T()}function D(){C();for(const y in i){const O=i[y];for(const V in O){const W=O[V];for(const U in W){const F=W[U];for(const G in F)h(F[G].object),delete F[G];delete W[U]}}delete i[y]}}function A(y){if(i[y.id]===void 0)return;const O=i[y.id];for(const V in O){const W=O[V];for(const U in W){const F=W[U];for(const G in F)h(F[G].object),delete F[G];delete W[U]}}delete i[y.id]}function N(y){for(const O in i){const V=i[O];for(const W in V){const U=V[W];if(U[y.id]===void 0)continue;const F=U[y.id];for(const G in F)h(F[G].object),delete F[G];delete U[y.id]}}}function M(y){for(const O in i){const V=i[O],W=y.isInstancedMesh===!0?y.id:0,U=V[W];if(U!==void 0){for(const F in U){const G=U[F];for(const K in G)h(G[K].object),delete G[K];delete U[F]}delete V[W],Object.keys(V).length===0&&delete i[O]}}}function C(){b(),s=!0,r!==a&&(r=a,c(r.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:N,initAttributes:E,enableAttribute:u,disableUnusedAttributes:T}}function Zf(n,e,t){let i;function a(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o}function Kf(n,e,t,i){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(N){return!(N!==xn&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){const M=N===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==pn&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Ln&&!M)}function l(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),I=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:E,maxCubemapSize:u,maxAttributes:m,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:I,maxSamples:D,samples:A}}function Qf(n){const e=this;let t=null,i=0,a=!1,r=!1;const s=new Bl,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||a;return a=d,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){const _=f.clippingPlanes,E=f.clipIntersection,u=f.clipShadows,m=n.get(f);if(!a||_===null||_.length===0||r&&!u)r?h(null):c();else{const T=r?0:i,w=T*4;let I=m.clippingState||null;l.value=I,I=h(_,d,w,p);for(let D=0;D!==w;++D)I[D]=t[D];m.clippingState=I,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,_){const E=f!==null?f.length:0;let u=null;if(E!==0){if(u=l.value,_!==!0||u===null){const m=p+E*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(u===null||u.length<m)&&(u=new Float32Array(m));for(let w=0,I=p;w!==E;++w,I+=4)s.copy(f[w]).applyMatrix4(T,o),s.normal.toArray(u,I),u[I+3]=s.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,u}}const Un=4,cs=[.125,.215,.35,.446,.526,.582],Vn=20,$f=256,gi=new Zi,ds=new Ee;let fa=null,ha=0,pa=0,ma=!1;const Jf=new J;class Na{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,a=100,r={}){const{size:s=256,position:o=Jf}=r;fa=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,a,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(fa,ha,pa),this._renderer.xr.enabled=ma,e.scissorTest=!1,ei(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ii||e.mapping===ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fa=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:On,format:xn,colorSpace:on,depthBuffer:!1},a=us(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=us(e,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=eh(r)),this._blurMaterial=nh(r,e,t),this._ggxMaterial=th(r,e,t)}return a}_compileMaterial(e){const t=new je(new fi,e);this._renderer.compile(t,gi)}_sceneToCubeUV(e,t,i,a,r){const l=new ii(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(ds),f.toneMapping=mn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(a),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new je(new Tn,new $t({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1})));const E=this._backgroundBox,u=E.material;let m=!1;const T=e.background;T?T.isColor&&(u.color.copy(T),e.background=null,m=!0):(u.color.copy(ds),m=!0);for(let w=0;w<6;w++){const I=w%3;I===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):I===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));const D=this._cubeSize;ei(a,I*D,w>2?D:0,D,D),f.setRenderTarget(a),m&&f.render(E,l),f.render(e,l)}f.toneMapping=p,f.autoClear=d,e.background=T}_textureToCubeUV(e,t){const i=this._renderer,a=e.mapping===Ii||e.mapping===ci;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=hs()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fs());const r=a?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;ei(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,gi)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){const a=this._renderer,r=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[i];o.material=s;const l=s.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),d=0+c*1.25,p=f*d,{_lodMax:_}=this,E=this._sizeLods[i],u=3*E*(i>_-Un?i-_+Un:0),m=4*(this._cubeSize-E);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=_-t,ei(r,u,m,3*E,2*E),a.setRenderTarget(r),a.render(o,gi),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-i,ei(e,u,m,3*E,2*E),a.setRenderTarget(e),a.render(o,gi)}_blur(e,t,i,a,r){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,a,"latitudinal",r),this._halfBlur(s,e,i,i,a,"longitudinal",r)}_halfBlur(e,t,i,a,r,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&ot("blur direction must be either latitudinal or longitudinal!");const h=3,f=this._lodMeshes[a];f.material=c;const d=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Vn-1),E=r/_,u=isFinite(r)?1+Math.floor(h*E):Vn;u>Vn&&Ze(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${Vn}`);const m=[];let T=0;for(let N=0;N<Vn;++N){const M=N/E,C=Math.exp(-M*M/2);m.push(C),N===0?T+=C:N<u&&(T+=2*C)}for(let N=0;N<m.length;N++)m[N]=m[N]/T;d.envMap.value=e.texture,d.samples.value=u,d.weights.value=m,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:w}=this;d.dTheta.value=_,d.mipInt.value=w-i;const I=this._sizeLods[a],D=3*I*(a>w-Un?a-w+Un:0),A=4*(this._cubeSize-I);ei(t,D,A,3*I,2*I),l.setRenderTarget(t),l.render(f,gi)}}function eh(n){const e=[],t=[],i=[];let a=n;const r=n-Un+1+cs.length;for(let s=0;s<r;s++){const o=Math.pow(2,a);e.push(o);let l=1/o;s>n-Un?l=cs[s-n+Un-1]:s===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,_=6,E=3,u=2,m=1,T=new Float32Array(E*_*p),w=new Float32Array(u*_*p),I=new Float32Array(m*_*p);for(let A=0;A<p;A++){const N=A%3*2/3-1,M=A>2?0:-1,C=[N,M,0,N+2/3,M,0,N+2/3,M+1,0,N,M,0,N+2/3,M+1,0,N,M+1,0];T.set(C,E*_*A),w.set(d,u*_*A);const b=[A,A,A,A,A,A];I.set(b,m*_*A)}const D=new fi;D.setAttribute("position",new rn(T,E)),D.setAttribute("uv",new rn(w,u)),D.setAttribute("faceIndex",new rn(I,m)),i.push(new je(D,null)),a>Un&&a--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function us(n,e,t){const i=new sn(n,e,t);return i.texture.mapping=Ki,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ei(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function th(n,e,t){return new wt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:$f,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$i(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function nh(n,e,t){const i=new Float32Array(Vn),a=new J(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Vn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:$i(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function fs(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$i(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function hs(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$i(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function $i(){return`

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
	`}class Io extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new ao(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Tn(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:En});r.uniforms.tEquirect.value=t;const s=new je(a,r),o=t.minFilter;return t.minFilter===an&&(t.minFilter=Rt),new lc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,a);e.setRenderTarget(r)}}function ih(n){let e=new WeakMap,t=new WeakMap,i=null;function a(d,p=!1){return d==null?null:p?s(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===ca||p===da)if(e.has(d)){const _=e.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const E=new Io(_.height);return E.fromEquirectangularTexture(n,d),e.set(d,E),d.addEventListener("dispose",c),o(E.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture){const p=d.mapping,_=p===ca||p===da,E=p===Ii||p===ci;if(_||E){let u=t.get(d);const m=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Na(n)),u=_?i.fromEquirectangular(d,u):i.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),u.texture;if(u!==void 0)return u.texture;{const T=d.image;return _&&T&&T.height>0||E&&T&&l(T)?(i===null&&(i=new Na(n)),u=_?i.fromEquirectangular(d):i.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,t.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function o(d,p){return p===ca?d.mapping=Ii:p===da&&(d.mapping=ci),d}function l(d){let p=0;const _=6;for(let E=0;E<_;E++)d[E]!==void 0&&p++;return p===_}function c(d){const p=d.target;p.removeEventListener("dispose",c);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(d){const p=d.target;p.removeEventListener("dispose",h);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function ah(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&pl("WebGLRenderer: "+i+" extension not supported."),a}}}function rh(n,e,t,i){const a={},r=new WeakMap;function s(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",s),delete a[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(f){const d=[],p=f.index,_=f.attributes.position;let E=0;if(_===void 0)return;if(p!==null){const T=p.array;E=p.version;for(let w=0,I=T.length;w<I;w+=3){const D=T[w+0],A=T[w+1],N=T[w+2];d.push(D,A,A,N,N,D)}}else{const T=_.array;E=_.version;for(let w=0,I=T.length/3-1;w<I;w+=3){const D=w+0,A=w+1,N=w+2;d.push(D,A,A,N,N,D)}}const u=new(_.count>=65535?cc:dc)(d,1);u.version=E;const m=r.get(f);m&&e.remove(m),r.set(f,u)}function h(f){const d=r.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function sh(n,e,t){let i;function a(f){i=f}let r,s;function o(f){r=f.type,s=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*s),t.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*s,p),t.update(d,i,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let E=0;for(let u=0;u<p;u++)E+=d[u];t.update(E,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function oh(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function lh(n,e,t){const i=new WeakMap,a=new Et;function r(s,o,l){const c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let C=function(){N.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let w=0;p===!0&&(w=1),_===!0&&(w=2),E===!0&&(w=3);let I=o.attributes.position.count*w,D=1;I>e.maxTextureSize&&(D=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const A=new Float32Array(I*D*4*f),N=new no(A,I,D,f);N.type=Ln,N.needsUpdate=!0;const M=w*4;for(let b=0;b<f;b++){const y=u[b],O=m[b],V=T[b],W=I*D*4*b;for(let U=0;U<y.count;U++){const F=U*M;p===!0&&(a.fromBufferAttribute(y,U),A[W+F+0]=a.x,A[W+F+1]=a.y,A[W+F+2]=a.z,A[W+F+3]=0),_===!0&&(a.fromBufferAttribute(O,U),A[W+F+4]=a.x,A[W+F+5]=a.y,A[W+F+6]=a.z,A[W+F+7]=0),E===!0&&(a.fromBufferAttribute(V,U),A[W+F+8]=a.x,A[W+F+9]=a.y,A[W+F+10]=a.z,A[W+F+11]=V.itemSize===4?a.w:1)}}d={count:f,texture:N,size:new Qe(I,D)},i.set(o,d),o.addEventListener("dispose",C)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let E=0;E<c.length;E++)p+=c[E];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ch(n,e,t,i,a){let r=new WeakMap;function s(c){const h=a.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}const dh={[uo]:"LINEAR_TONE_MAPPING",[co]:"REINHARD_TONE_MAPPING",[lo]:"CINEON_TONE_MAPPING",[Ha]:"ACES_FILMIC_TONE_MAPPING",[oo]:"AGX_TONE_MAPPING",[so]:"NEUTRAL_TONE_MAPPING",[ro]:"CUSTOM_TONE_MAPPING"};function uh(n,e,t,i,a){const r=new sn(e,t,{type:n,depthBuffer:i,stencilBuffer:a,depthTexture:i?new si(e,t):void 0}),s=new sn(e,t,{type:On,depthBuffer:!1,stencilBuffer:!1}),o=new fi;o.setAttribute("position",new vr([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new vr([0,2,0,0,2,0],2));const l=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new je(o,l),h=new Zi(-1,1,1,-1,0,1);let f=null,d=null,p=!1,_,E=null,u=[],m=!1;this.setSize=function(T,w){r.setSize(T,w),s.setSize(T,w);for(let I=0;I<u.length;I++){const D=u[I];D.setSize&&D.setSize(T,w)}},this.setEffects=function(T){u=T,m=u.length>0&&u[0].isRenderPass===!0;const w=r.width,I=r.height;for(let D=0;D<u.length;D++){const A=u[D];A.setSize&&A.setSize(w,I)}},this.begin=function(T,w){if(p||T.toneMapping===mn&&u.length===0)return!1;if(E=w,w!==null){const I=w.width,D=w.height;(r.width!==I||r.height!==D)&&this.setSize(I,D)}return m===!1&&T.setRenderTarget(r),_=T.toneMapping,T.toneMapping=mn,!0},this.hasRenderPass=function(){return m},this.end=function(T,w){T.toneMapping=_,p=!0;let I=r,D=s;for(let A=0;A<u.length;A++){const N=u[A];if(N.enabled!==!1&&(N.render(T,D,I,w),N.needsSwap!==!1)){const M=I;I=D,D=M}}if(f!==T.outputColorSpace||d!==T.toneMapping){f=T.outputColorSpace,d=T.toneMapping,l.defines={},dt.getTransfer(f)===st&&(l.defines.SRGB_TRANSFER="");const A=dh[d];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(E),T.render(c,h),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),s.dispose(),o.dispose(),l.dispose()}}const Co=new Ia,Pa=new si(1,1),Do=new no,Ro=new fc,No=new ao,ps=[],ms=[],gs=new Float32Array(16),vs=new Float32Array(9),_s=new Float32Array(4);function pi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let r=ps[a];if(r===void 0&&(r=new Float32Array(a),ps[a]=r),e!==0){i.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(r,o)}return r}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ct(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ji(n,e){let t=ms[e];t===void 0&&(t=new Int32Array(e),ms[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function fh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Ct(t,e)}}function ph(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Ct(t,e)}}function mh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Ct(t,e)}}function gh(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(It(t,i))return;_s.set(i),n.uniformMatrix2fv(this.addr,!1,_s),Ct(t,i)}}function vh(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(It(t,i))return;vs.set(i),n.uniformMatrix3fv(this.addr,!1,vs),Ct(t,i)}}function _h(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(It(t,i))return;gs.set(i),n.uniformMatrix4fv(this.addr,!1,gs),Ct(t,i)}}function Mh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Ct(t,e)}}function Sh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Ct(t,e)}}function Th(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Ct(t,e)}}function Eh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Ct(t,e)}}function Ah(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Ct(t,e)}}function yh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Ct(t,e)}}function wh(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_2D_SHADOW?(Pa.compareFunction=t.isReversedDepthBuffer()?za:Ga,r=Pa):r=Co,t.setTexture2D(e||r,a)}function Ih(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Ro,a)}function Ch(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||No,a)}function Dh(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Do,a)}function Rh(n){switch(n){case 5126:return fh;case 35664:return hh;case 35665:return ph;case 35666:return mh;case 35674:return gh;case 35675:return vh;case 35676:return _h;case 5124:case 35670:return Mh;case 35667:case 35671:return xh;case 35668:case 35672:return Sh;case 35669:case 35673:return Th;case 5125:return Eh;case 36294:return bh;case 36295:return Ah;case 36296:return yh;case 35678:case 36198:case 36298:case 36306:case 35682:return wh;case 35679:case 36299:case 36307:return Ih;case 35680:case 36300:case 36308:case 36293:return Ch;case 36289:case 36303:case 36311:case 36292:return Dh}}function Nh(n,e){n.uniform1fv(this.addr,e)}function Ph(n,e){const t=pi(e,this.size,2);n.uniform2fv(this.addr,t)}function Lh(n,e){const t=pi(e,this.size,3);n.uniform3fv(this.addr,t)}function Uh(n,e){const t=pi(e,this.size,4);n.uniform4fv(this.addr,t)}function Oh(n,e){const t=pi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fh(n,e){const t=pi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Bh(n,e){const t=pi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kh(n,e){n.uniform1iv(this.addr,e)}function zh(n,e){n.uniform2iv(this.addr,e)}function Gh(n,e){n.uniform3iv(this.addr,e)}function Hh(n,e){n.uniform4iv(this.addr,e)}function Vh(n,e){n.uniform1uiv(this.addr,e)}function Wh(n,e){n.uniform2uiv(this.addr,e)}function Xh(n,e){n.uniform3uiv(this.addr,e)}function Yh(n,e){n.uniform4uiv(this.addr,e)}function jh(n,e,t){const i=this.cache,a=e.length,r=Ji(t,a);It(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));let s;this.type===n.SAMPLER_2D_SHADOW?s=Pa:s=Co;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||s,r[o])}function qh(n,e,t){const i=this.cache,a=e.length,r=Ji(t,a);It(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||Ro,r[s])}function Zh(n,e,t){const i=this.cache,a=e.length,r=Ji(t,a);It(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||No,r[s])}function Kh(n,e,t){const i=this.cache,a=e.length,r=Ji(t,a);It(i,r)||(n.uniform1iv(this.addr,r),Ct(i,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||Do,r[s])}function Qh(n){switch(n){case 5126:return Nh;case 35664:return Ph;case 35665:return Lh;case 35666:return Uh;case 35674:return Oh;case 35675:return Fh;case 35676:return Bh;case 5124:case 35670:return kh;case 35667:case 35671:return zh;case 35668:case 35672:return Gh;case 35669:case 35673:return Hh;case 5125:return Vh;case 36294:return Wh;case 36295:return Xh;case 36296:return Yh;case 35678:case 36198:case 36298:case 36306:case 35682:return jh;case 35679:case 36299:case 36307:return qh;case 35680:case 36300:case 36308:case 36293:return Zh;case 36289:case 36303:case 36311:case 36292:return Kh}}class $h{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rh(t.type)}}class Jh{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qh(t.type)}}class ep{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let r=0,s=a.length;r!==s;++r){const o=a[r];o.setValue(e,t[o.id],i)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function Ms(n,e){n.seq.push(e),n.map[e.id]=e}function tp(n,e,t){const i=n.name,a=i.length;for(ga.lastIndex=0;;){const r=ga.exec(i),s=ga.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){Ms(t,c===void 0?new $h(o,n,e):new Jh(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new ep(o),Ms(t,f)),t=f}}}class zi{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);tp(o,l,this)}const a=[],r=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(s):r.push(s);a.length>0&&(this.seq=a.concat(r))}setValue(e,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,s=t.length;r!==s;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,r=e.length;a!==r;++a){const s=e[a];s.id in t&&i.push(s)}return i}}function xs(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const np=37297;let ip=0;function ap(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const Ss=new Xe;function rp(n){dt._getMatrix(Ss,dt.workingColorSpace,n);const e=`mat3( ${Ss.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case fo:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ts(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ap(n.getShaderSource(e),o)}else return r}function sp(n,e){const t=rp(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const op={[uo]:"Linear",[co]:"Reinhard",[lo]:"Cineon",[Ha]:"ACESFilmic",[oo]:"AgX",[so]:"Neutral",[ro]:"Custom"};function lp(n,e){const t=op[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oi=new J;function cp(){dt.getLuminanceCoefficients(Oi);const n=Oi.x.toFixed(4),e=Oi.y.toFixed(4),t=Oi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Si).join(`
`)}function up(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fp(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=n.getActiveAttrib(e,a),s=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Si(n){return n!==""}function Es(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bs(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hp=/^[ \t]*#include +<([\w\d./]+)>/gm;function La(n){return n.replace(hp,mp)}const pp=new Map;function mp(n,e){let t=Fe[e];if(t===void 0){const i=pp.get(e);if(i!==void 0)t=Fe[i],Ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return La(t)}const gp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function As(n){return n.replace(gp,vp)}function vp(n,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function ys(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const _p={[Bi]:"SHADOWMAP_TYPE_PCF",[xi]:"SHADOWMAP_TYPE_VSM"};function Mp(n){return _p[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xp={[Ii]:"ENVMAP_TYPE_CUBE",[ci]:"ENVMAP_TYPE_CUBE",[Ki]:"ENVMAP_TYPE_CUBE_UV"};function Sp(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":xp[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Tp={[ci]:"ENVMAP_MODE_REFRACTION"};function Ep(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tp[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bp={[gc]:"ENVMAP_BLENDING_MULTIPLY",[mc]:"ENVMAP_BLENDING_MIX",[pc]:"ENVMAP_BLENDING_ADD"};function Ap(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":bp[n.combine]||"ENVMAP_BLENDING_NONE"}function yp(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function wp(n,e,t,i){const a=n.getContext(),r=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=Mp(t),c=Sp(t),h=Ep(t),f=Ap(t),d=yp(t),p=dp(t),_=up(r),E=a.createProgram();let u,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Si).join(`
`),u.length>0&&(u+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Si).join(`
`),m.length>0&&(m+=`
`)):(u=[ys(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Si).join(`
`),m=[ys(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==mn?lp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,sp("linearToOutputTexel",t.outputColorSpace),cp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Si).join(`
`)),s=La(s),s=Es(s,t),s=bs(s,t),o=La(o),o=Es(o,t),o=bs(o,t),s=As(s),o=As(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,u=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,m=["#define varying in",t.glslVersion===es?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===es?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=T+u+s,I=T+m+o,D=xs(a,a.VERTEX_SHADER,w),A=xs(a,a.FRAGMENT_SHADER,I);a.attachShader(E,D),a.attachShader(E,A),t.index0AttributeName!==void 0?a.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(E,0,"position"),a.linkProgram(E);function N(y){if(n.debug.checkShaderErrors){const O=a.getProgramInfoLog(E)||"",V=a.getShaderInfoLog(D)||"",W=a.getShaderInfoLog(A)||"",U=O.trim(),F=V.trim(),G=W.trim();let K=!0,ce=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,E,D,A);else{const xe=Ts(a,D,"vertex"),Ie=Ts(a,A,"fragment");ot("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+U+`
`+xe+`
`+Ie)}else U!==""?Ze("WebGLProgram: Program Info Log:",U):(F===""||G==="")&&(ce=!1);ce&&(y.diagnostics={runnable:K,programLog:U,vertexShader:{log:F,prefix:u},fragmentShader:{log:G,prefix:m}})}a.deleteShader(D),a.deleteShader(A),M=new zi(a,E),C=fp(a,E)}let M;this.getUniforms=function(){return M===void 0&&N(this),M};let C;this.getAttributes=function(){return C===void 0&&N(this),C};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=a.getProgramParameter(E,np)),b},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ip++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=D,this.fragmentShader=A,this}let Ip=0;class Cp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Dp(e),t.set(e,i)),i}}class Dp{constructor(e){this.id=Ip++,this.code=e,this.usedTimes=0}}function Rp(n){return n===li||n===ba||n===Aa}function Np(n,e,t,i,a,r){const s=new uc,o=new Cp,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function E(M,C,b,y,O,V){const W=y.fog,U=O.geometry,F=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?y.environment:null,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,K=e.get(M.envMap||F,G),ce=K&&K.mapping===Ki?K.image.height:null,xe=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&Ze("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const Ie=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Se=Ie!==void 0?Ie.length:0;let Re=0;U.morphAttributes.position!==void 0&&(Re=1),U.morphAttributes.normal!==void 0&&(Re=2),U.morphAttributes.color!==void 0&&(Re=3);let $e,ke,Z,pe;if(xe){const Le=hn[xe];$e=Le.vertexShader,ke=Le.fragmentShader}else $e=M.vertexShader,ke=M.fragmentShader,o.update(M),Z=o.getVertexShaderID(M),pe=o.getFragmentShaderID(M);const ae=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Pe=O.isInstancedMesh===!0,De=O.isBatchedMesh===!0,ut=!!M.map,He=!!M.matcap,Je=!!K,lt=!!M.aoMap,Ge=!!M.lightMap,bt=!!M.bumpMap,ft=!!M.normalMap,Ht=!!M.displacementMap,P=!!M.emissiveMap,At=!!M.metalnessMap,Ve=!!M.roughnessMap,at=M.anisotropy>0,de=M.clearcoat>0,pt=M.dispersion>0,S=M.iridescence>0,g=M.sheen>0,B=M.transmission>0,j=at&&!!M.anisotropyMap,$=de&&!!M.clearcoatMap,te=de&&!!M.clearcoatNormalMap,oe=de&&!!M.clearcoatRoughnessMap,X=S&&!!M.iridescenceMap,q=S&&!!M.iridescenceThicknessMap,me=g&&!!M.sheenColorMap,_e=g&&!!M.sheenRoughnessMap,re=!!M.specularMap,ne=!!M.specularColorMap,Ne=!!M.specularIntensityMap,Oe=B&&!!M.transmissionMap,qe=B&&!!M.thicknessMap,R=!!M.gradientMap,ie=!!M.alphaMap,Y=M.alphaTest>0,ge=!!M.alphaHash,se=!!M.extensions;let Q=mn;M.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Q=n.toneMapping);const be={shaderID:xe,shaderType:M.type,shaderName:M.name,vertexShader:$e,fragmentShader:ke,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:De,batchingColor:De&&O._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&O.instanceColor!==null,instancingMorph:Pe&&O.morphTexture!==null,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ut,matcap:He,envMap:Je,envMapMode:Je&&K.mapping,envMapCubeUVHeight:ce,aoMap:lt,lightMap:Ge,bumpMap:bt,normalMap:ft,displacementMap:Ht,emissiveMap:P,normalMapObjectSpace:ft&&M.normalMapType===oc,normalMapTangentSpace:ft&&M.normalMapType===$r,packedNormalMap:ft&&M.normalMapType===$r&&Rp(M.normalMap.format),metalnessMap:At,roughnessMap:Ve,anisotropy:at,anisotropyMap:j,clearcoat:de,clearcoatMap:$,clearcoatNormalMap:te,clearcoatRoughnessMap:oe,dispersion:pt,iridescence:S,iridescenceMap:X,iridescenceThicknessMap:q,sheen:g,sheenColorMap:me,sheenRoughnessMap:_e,specularMap:re,specularColorMap:ne,specularIntensityMap:Ne,transmission:B,transmissionMap:Oe,thicknessMap:qe,gradientMap:R,opaque:M.transparent===!1&&M.blending===ki&&M.alphaToCoverage===!1,alphaMap:ie,alphaTest:Y,alphaHash:ge,combine:M.combine,mapUv:ut&&_(M.map.channel),aoMapUv:lt&&_(M.aoMap.channel),lightMapUv:Ge&&_(M.lightMap.channel),bumpMapUv:bt&&_(M.bumpMap.channel),normalMapUv:ft&&_(M.normalMap.channel),displacementMapUv:Ht&&_(M.displacementMap.channel),emissiveMapUv:P&&_(M.emissiveMap.channel),metalnessMapUv:At&&_(M.metalnessMap.channel),roughnessMapUv:Ve&&_(M.roughnessMap.channel),anisotropyMapUv:j&&_(M.anisotropyMap.channel),clearcoatMapUv:$&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:te&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:q&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:me&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(M.sheenRoughnessMap.channel),specularMapUv:re&&_(M.specularMap.channel),specularColorMapUv:ne&&_(M.specularColorMap.channel),specularIntensityMapUv:Ne&&_(M.specularIntensityMap.channel),transmissionMapUv:Oe&&_(M.transmissionMap.channel),thicknessMapUv:qe&&_(M.thicknessMap.channel),alphaMapUv:ie&&_(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ft||at),vertexNormals:!!U.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(ut||ie),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||U.attributes.normal===void 0&&ft===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ce,skinning:O.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Re,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Q,decodeVideoTexture:ut&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:P&&M.emissiveMap.isVideoTexture===!0&&dt.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Kt,flipSided:M.side===Yt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:se&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&M.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function u(M){const C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(const b in M.defines)C.push(b),C.push(M.defines[b]);return M.isRawShaderMaterial===!1&&(m(C,M),T(C,M),C.push(n.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function m(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapCubeUVHeight),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.morphAttributeCount),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function T(M,C){s.disableAll(),C.instancing&&s.enable(0),C.instancingColor&&s.enable(1),C.instancingMorph&&s.enable(2),C.matcap&&s.enable(3),C.envMap&&s.enable(4),C.normalMapObjectSpace&&s.enable(5),C.normalMapTangentSpace&&s.enable(6),C.clearcoat&&s.enable(7),C.iridescence&&s.enable(8),C.alphaTest&&s.enable(9),C.vertexColors&&s.enable(10),C.vertexAlphas&&s.enable(11),C.vertexUv1s&&s.enable(12),C.vertexUv2s&&s.enable(13),C.vertexUv3s&&s.enable(14),C.vertexTangents&&s.enable(15),C.anisotropy&&s.enable(16),C.alphaHash&&s.enable(17),C.batching&&s.enable(18),C.dispersion&&s.enable(19),C.batchingColor&&s.enable(20),C.gradientMap&&s.enable(21),C.packedNormalMap&&s.enable(22),C.vertexNormals&&s.enable(23),M.push(s.mask),s.disableAll(),C.fog&&s.enable(0),C.useFog&&s.enable(1),C.flatShading&&s.enable(2),C.logarithmicDepthBuffer&&s.enable(3),C.reversedDepthBuffer&&s.enable(4),C.skinning&&s.enable(5),C.morphTargets&&s.enable(6),C.morphNormals&&s.enable(7),C.morphColors&&s.enable(8),C.premultipliedAlpha&&s.enable(9),C.shadowMapEnabled&&s.enable(10),C.doubleSided&&s.enable(11),C.flipSided&&s.enable(12),C.useDepthPacking&&s.enable(13),C.dithering&&s.enable(14),C.transmission&&s.enable(15),C.sheen&&s.enable(16),C.opaque&&s.enable(17),C.pointsUvs&&s.enable(18),C.decodeVideoTexture&&s.enable(19),C.decodeVideoTextureEmissive&&s.enable(20),C.alphaToCoverage&&s.enable(21),C.numLightProbeGrids>0&&s.enable(22),M.push(s.mask)}function w(M){const C=p[M.type];let b;if(C){const y=hn[C];b=sc.clone(y.uniforms)}else b=M.uniforms;return b}function I(M,C){let b=h.get(C);return b!==void 0?++b.usedTimes:(b=new wp(n,C,M,a),c.push(b),h.set(C,b)),b}function D(M){if(--M.usedTimes===0){const C=c.indexOf(M);c[C]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function A(M){o.remove(M)}function N(){o.dispose()}return{getParameters:E,getProgramCacheKey:u,getUniforms:w,acquireProgram:I,releaseProgram:D,releaseShaderCache:A,programs:c,dispose:N}}function Pp(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function a(s,o,l){n.get(s)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:r}}function Lp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ws(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Is(){const n=[];let e=0;const t=[],i=[],a=[];function r(){e=0,t.length=0,i.length=0,a.length=0}function s(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,_,E,u,m){let T=n[e];return T===void 0?(T={id:d.id,object:d,geometry:p,material:_,materialVariant:s(d),groupOrder:E,renderOrder:d.renderOrder,z:u,group:m},n[e]=T):(T.id=d.id,T.object=d,T.geometry=p,T.material=_,T.materialVariant=s(d),T.groupOrder=E,T.renderOrder=d.renderOrder,T.z=u,T.group=m),e++,T}function l(d,p,_,E,u,m){const T=o(d,p,_,E,u,m);_.transmission>0?i.push(T):_.transparent===!0?a.push(T):t.push(T)}function c(d,p,_,E,u,m){const T=o(d,p,_,E,u,m);_.transmission>0?i.unshift(T):_.transparent===!0?a.unshift(T):t.unshift(T)}function h(d,p){t.length>1&&t.sort(d||Lp),i.length>1&&i.sort(p||ws),a.length>1&&a.sort(p||ws)}function f(){for(let d=e,p=n.length;d<p;d++){const _=n[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:l,unshift:c,finish:f,sort:h}}function Up(){let n=new WeakMap;function e(i,a){const r=n.get(i);let s;return r===void 0?(s=new Is,n.set(i,[s])):a>=r.length?(s=new Is,r.push(s)):s=r[a],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function Op(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new Ee};break;case"SpotLight":t={position:new J,direction:new J,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function Fp(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Bp=0;function kp(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zp(n){const e=new Op,t=Fp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);const a=new J,r=new Bt,s=new Bt;function o(c){let h=0,f=0,d=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let p=0,_=0,E=0,u=0,m=0,T=0,w=0,I=0,D=0,A=0,N=0;c.sort(kp);for(let C=0,b=c.length;C<b;C++){const y=c[C],O=y.color,V=y.intensity,W=y.distance;let U=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===li?U=y.shadow.map.texture:U=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)h+=O.r*V,f+=O.g*V,d+=O.b*V;else if(y.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(y.sh.coefficients[F],V);N++}else if(y.isDirectionalLight){const F=e.get(y);if(F.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const G=y.shadow,K=t.get(y);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=y.shadow.matrix,T++}i.directional[p]=F,p++}else if(y.isSpotLight){const F=e.get(y);F.position.setFromMatrixPosition(y.matrixWorld),F.color.copy(O).multiplyScalar(V),F.distance=W,F.coneCos=Math.cos(y.angle),F.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),F.decay=y.decay,i.spot[E]=F;const G=y.shadow;if(y.map&&(i.spotLightMap[D]=y.map,D++,G.updateMatrices(y),y.castShadow&&A++),i.spotLightMatrix[E]=G.matrix,y.castShadow){const K=t.get(y);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.spotShadow[E]=K,i.spotShadowMap[E]=U,I++}E++}else if(y.isRectAreaLight){const F=e.get(y);F.color.copy(O).multiplyScalar(V),F.halfWidth.set(y.width*.5,0,0),F.halfHeight.set(0,y.height*.5,0),i.rectArea[u]=F,u++}else if(y.isPointLight){const F=e.get(y);if(F.color.copy(y.color).multiplyScalar(y.intensity),F.distance=y.distance,F.decay=y.decay,y.castShadow){const G=y.shadow,K=t.get(y);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,i.pointShadow[_]=K,i.pointShadowMap[_]=U,i.pointShadowMatrix[_]=y.shadow.matrix,w++}i.point[_]=F,_++}else if(y.isHemisphereLight){const F=e.get(y);F.skyColor.copy(y.color).multiplyScalar(V),F.groundColor.copy(y.groundColor).multiplyScalar(V),i.hemi[m]=F,m++}}u>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const M=i.hash;(M.directionalLength!==p||M.pointLength!==_||M.spotLength!==E||M.rectAreaLength!==u||M.hemiLength!==m||M.numDirectionalShadows!==T||M.numPointShadows!==w||M.numSpotShadows!==I||M.numSpotMaps!==D||M.numLightProbes!==N)&&(i.directional.length=p,i.spot.length=E,i.rectArea.length=u,i.point.length=_,i.hemi.length=m,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=I,i.spotShadowMap.length=I,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=I+D-A,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=N,M.directionalLength=p,M.pointLength=_,M.spotLength=E,M.rectAreaLength=u,M.hemiLength=m,M.numDirectionalShadows=T,M.numPointShadows=w,M.numSpotShadows=I,M.numSpotMaps=D,M.numLightProbes=N,i.version=Bp++)}function l(c,h){let f=0,d=0,p=0,_=0,E=0;const u=h.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){const w=c[m];if(w.isDirectionalLight){const I=i.directional[f];I.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(a),I.direction.transformDirection(u),f++}else if(w.isSpotLight){const I=i.spot[p];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(u),I.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(a),I.direction.transformDirection(u),p++}else if(w.isRectAreaLight){const I=i.rectArea[_];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(u),s.identity(),r.copy(w.matrixWorld),r.premultiply(u),s.extractRotation(r),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(s),I.halfHeight.applyMatrix4(s),_++}else if(w.isPointLight){const I=i.point[d];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(u),d++}else if(w.isHemisphereLight){const I=i.hemi[E];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(u),E++}}}return{setup:o,setupView:l,state:i}}function Cs(n){const e=new zp(n),t=[],i=[],a=[];function r(d){f.camera=d,t.length=0,i.length=0,a.length=0}function s(d){t.push(d)}function o(d){i.push(d)}function l(d){a.push(d)}function c(){e.setup(t)}function h(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function Gp(n){let e=new WeakMap;function t(a,r=0){const s=e.get(a);let o;return s===void 0?(o=new Cs(n),e.set(a,[o])):r>=s.length?(o=new Cs(n),s.push(o)):o=s[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Hp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vp=`uniform sampler2D shadow_pass;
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
}`,Wp=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Xp=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Ds=new Bt,vi=new J,va=new J;function Yp(n,e,t){let i=new Xs;const a=new Qe,r=new Qe,s=new Et,o=new kl,l=new zl,c={},h=t.maxTextureSize,f={[Qt]:Yt,[Yt]:Qt,[Kt]:Kt},d=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:Hp,fragmentShader:Vp}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new fi;_.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new je(_,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bi;let m=this.type;this.render=function(A,N,M){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||A.length===0)return;this.type===Gl&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Bi);const C=n.getRenderTarget(),b=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),O=n.state;O.setBlending(En),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=m!==this.type;V&&N.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(U=>U.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,U=A.length;W<U;W++){const F=A[W],G=F.shadow;if(G===void 0){Ze("WebGLShadowMap:",F,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const K=G.getFrameExtents();a.multiply(K),r.copy(G.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/K.x),a.x=r.x*K.x,G.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/K.y),a.y=r.y*K.y,G.mapSize.y=r.y));const ce=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=ce,G.map===null||V===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===xi){if(F.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new sn(a.x,a.y,{format:li,type:On,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),G.map.texture.name=F.name+".shadowMap",G.map.depthTexture=new si(a.x,a.y,Ln),G.map.depthTexture.name=F.name+".shadowMapDepth",G.map.depthTexture.format=oi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Sn,G.map.depthTexture.magFilter=Sn}else F.isPointLight?(G.map=new Io(a.x),G.map.depthTexture=new Hl(a.x,Yn)):(G.map=new sn(a.x,a.y),G.map.depthTexture=new si(a.x,a.y,Yn)),G.map.depthTexture.name=F.name+".shadowMap",G.map.depthTexture.format=oi,this.type===Bi?(G.map.depthTexture.compareFunction=ce?za:Ga,G.map.depthTexture.minFilter=Rt,G.map.depthTexture.magFilter=Rt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Sn,G.map.depthTexture.magFilter=Sn);G.camera.updateProjectionMatrix()}const xe=G.map.isWebGLCubeRenderTarget?6:1;for(let Ie=0;Ie<xe;Ie++){if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Ie),n.clear();else{Ie===0&&(n.setRenderTarget(G.map),n.clear());const Se=G.getViewport(Ie);s.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),O.viewport(s)}if(F.isPointLight){const Se=G.camera,Re=G.matrix,$e=F.distance||Se.far;$e!==Se.far&&(Se.far=$e,Se.updateProjectionMatrix()),vi.setFromMatrixPosition(F.matrixWorld),Se.position.copy(vi),va.copy(Se.position),va.add(Wp[Ie]),Se.up.copy(Xp[Ie]),Se.lookAt(va),Se.updateMatrixWorld(),Re.makeTranslation(-vi.x,-vi.y,-vi.z),Ds.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ds,Se.coordinateSystem,Se.reversedDepth)}else G.updateMatrices(F);i=G.getFrustum(),I(N,M,G.camera,F,this.type)}G.isPointLightShadow!==!0&&this.type===xi&&T(G,M),G.needsUpdate=!1}m=this.type,u.needsUpdate=!1,n.setRenderTarget(C,b,y)};function T(A,N){const M=e.update(E);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new sn(a.x,a.y,{format:li,type:On})),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(N,null,M,d,E,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(N,null,M,p,E,null)}function w(A,N,M,C){let b=null;const y=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(y!==void 0)b=y;else if(b=M.isPointLight===!0?l:o,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const O=b.uuid,V=N.uuid;let W=c[O];W===void 0&&(W={},c[O]=W);let U=W[V];U===void 0&&(U=b.clone(),W[V]=U,N.addEventListener("dispose",D)),b=U}if(b.visible=N.visible,b.wireframe=N.wireframe,C===xi?b.side=N.shadowSide!==null?N.shadowSide:N.side:b.side=N.shadowSide!==null?N.shadowSide:f[N.side],b.alphaMap=N.alphaMap,b.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,b.map=N.map,b.clipShadows=N.clipShadows,b.clippingPlanes=N.clippingPlanes,b.clipIntersection=N.clipIntersection,b.displacementMap=N.displacementMap,b.displacementScale=N.displacementScale,b.displacementBias=N.displacementBias,b.wireframeLinewidth=N.wireframeLinewidth,b.linewidth=N.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=n.properties.get(b);O.light=M}return b}function I(A,N,M,C,b){if(A.visible===!1)return;if(A.layers.test(N.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===xi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);const V=e.update(A),W=A.material;if(Array.isArray(W)){const U=V.groups;for(let F=0,G=U.length;F<G;F++){const K=U[F],ce=W[K.materialIndex];if(ce&&ce.visible){const xe=w(A,ce,C,b);A.onBeforeShadow(n,A,N,M,V,xe,K),n.renderBufferDirect(M,null,V,xe,A,K),A.onAfterShadow(n,A,N,M,V,xe,K)}}}else if(W.visible){const U=w(A,W,C,b);A.onBeforeShadow(n,A,N,M,V,U,null),n.renderBufferDirect(M,null,V,U,A,null),A.onAfterShadow(n,A,N,M,V,U,null)}}const O=A.children;for(let V=0,W=O.length;V<W;V++)I(O[V],N,M,C,b)}function D(A){A.target.removeEventListener("dispose",D);for(const M in c){const C=c[M],b=A.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function jp(n,e){function t(){let R=!1;const ie=new Et;let Y=null;const ge=new Et(0,0,0,0);return{setMask:function(se){Y!==se&&!R&&(n.colorMask(se,se,se,se),Y=se)},setLocked:function(se){R=se},setClear:function(se,Q,be,Le,gt){gt===!0&&(se*=Le,Q*=Le,be*=Le),ie.set(se,Q,be,Le),ge.equals(ie)===!1&&(n.clearColor(se,Q,be,Le),ge.copy(ie))},reset:function(){R=!1,Y=null,ge.set(-1,0,0,0)}}}function i(){let R=!1,ie=!1,Y=null,ge=null,se=null;return{setReversed:function(Q){if(ie!==Q){const be=e.get("EXT_clip_control");Q?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ie=Q;const Le=se;se=null,this.setClear(Le)}},getReversed:function(){return ie},setTest:function(Q){Q?ae(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(Q){Y!==Q&&!R&&(n.depthMask(Q),Y=Q)},setFunc:function(Q){if(ie&&(Q=vc[Q]),ge!==Q){switch(Q){case nc:n.depthFunc(n.NEVER);break;case tc:n.depthFunc(n.ALWAYS);break;case ec:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case Jl:n.depthFunc(n.EQUAL);break;case $l:n.depthFunc(n.GEQUAL);break;case Ql:n.depthFunc(n.GREATER);break;case Kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Q}},setLocked:function(Q){R=Q},setClear:function(Q){se!==Q&&(se=Q,ie&&(Q=1-Q),n.clearDepth(Q))},reset:function(){R=!1,Y=null,ge=null,se=null,ie=!1}}}function a(){let R=!1,ie=null,Y=null,ge=null,se=null,Q=null,be=null,Le=null,gt=null;return{setTest:function(et){R||(et?ae(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(et){ie!==et&&!R&&(n.stencilMask(et),ie=et)},setFunc:function(et,_n,cn){(Y!==et||ge!==_n||se!==cn)&&(n.stencilFunc(et,_n,cn),Y=et,ge=_n,se=cn)},setOp:function(et,_n,cn){(Q!==et||be!==_n||Le!==cn)&&(n.stencilOp(et,_n,cn),Q=et,be=_n,Le=cn)},setLocked:function(et){R=et},setClear:function(et){gt!==et&&(n.clearStencil(et),gt=et)},reset:function(){R=!1,ie=null,Y=null,ge=null,se=null,Q=null,be=null,Le=null,gt=null}}}const r=new t,s=new i,o=new a,l=new WeakMap,c=new WeakMap;let h={},f={},d={},p=new WeakMap,_=[],E=null,u=!1,m=null,T=null,w=null,I=null,D=null,A=null,N=null,M=new Ee(0,0,0),C=0,b=!1,y=null,O=null,V=null,W=null,U=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const ce=n.getParameter(n.VERSION);ce.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(ce)[1]),G=K>=1):ce.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),G=K>=2);let xe=null,Ie={};const Se=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),$e=new Et().fromArray(Se),ke=new Et().fromArray(Re);function Z(R,ie,Y,ge){const se=new Uint8Array(4),Q=n.createTexture();n.bindTexture(R,Q),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<Y;be++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(ie+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return Q}const pe={};pe[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),s.setFunc(_r),bt(!1),ft(Zr),ae(n.CULL_FACE),lt(En);function ae(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function Ce(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function Pe(R,ie){return d[R]!==ie?(n.bindFramebuffer(R,ie),d[R]=ie,R===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ie),R===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function De(R,ie){let Y=_,ge=!1;if(R){Y=p.get(ie),Y===void 0&&(Y=[],p.set(ie,Y));const se=R.textures;if(Y.length!==se.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,be=se.length;Q<be;Q++)Y[Q]=n.COLOR_ATTACHMENT0+Q;Y.length=se.length,ge=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,ge=!0);ge&&n.drawBuffers(Y)}function ut(R){return E!==R?(n.useProgram(R),E=R,!0):!1}const He={[mi]:n.FUNC_ADD,[gl]:n.FUNC_SUBTRACT,[ml]:n.FUNC_REVERSE_SUBTRACT};He[_c]=n.MIN,He[Mc]=n.MAX;const Je={[Rl]:n.ZERO,[Dl]:n.ONE,[Cl]:n.SRC_COLOR,[Il]:n.SRC_ALPHA,[wl]:n.SRC_ALPHA_SATURATE,[yl]:n.DST_COLOR,[Al]:n.DST_ALPHA,[bl]:n.ONE_MINUS_SRC_COLOR,[El]:n.ONE_MINUS_SRC_ALPHA,[Tl]:n.ONE_MINUS_DST_COLOR,[Sl]:n.ONE_MINUS_DST_ALPHA,[xl]:n.CONSTANT_COLOR,[Ml]:n.ONE_MINUS_CONSTANT_COLOR,[_l]:n.CONSTANT_ALPHA,[vl]:n.ONE_MINUS_CONSTANT_ALPHA};function lt(R,ie,Y,ge,se,Q,be,Le,gt,et){if(R===En){u===!0&&(Ce(n.BLEND),u=!1);return}if(u===!1&&(ae(n.BLEND),u=!0),R!==rc){if(R!==m||et!==b){if((T!==mi||D!==mi)&&(n.blendEquation(n.FUNC_ADD),T=mi,D=mi),et)switch(R){case ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ya:n.blendFunc(n.ONE,n.ONE);break;case Qr:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kr:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ot("WebGLState: Invalid blending: ",R);break}else switch(R){case ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qr:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kr:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",R);break}w=null,I=null,A=null,N=null,M.set(0,0,0),C=0,m=R,b=et}return}se=se||ie,Q=Q||Y,be=be||ge,(ie!==T||se!==D)&&(n.blendEquationSeparate(He[ie],He[se]),T=ie,D=se),(Y!==w||ge!==I||Q!==A||be!==N)&&(n.blendFuncSeparate(Je[Y],Je[ge],Je[Q],Je[be]),w=Y,I=ge,A=Q,N=be),(Le.equals(M)===!1||gt!==C)&&(n.blendColor(Le.r,Le.g,Le.b,gt),M.copy(Le),C=gt),m=R,b=!1}function Ge(R,ie){R.side===Kt?Ce(n.CULL_FACE):ae(n.CULL_FACE);let Y=R.side===Yt;ie&&(Y=!Y),bt(Y),R.blending===ki&&R.transparent===!1?lt(En):lt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),s.setFunc(R.depthFunc),s.setTest(R.depthTest),s.setMask(R.depthWrite),r.setMask(R.colorWrite);const ge=R.stencilWrite;o.setTest(ge),ge&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),P(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(R){y!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),y=R)}function ft(R){R!==ic?(ae(n.CULL_FACE),R!==O&&(R===Zr?n.cullFace(n.BACK):R===ac?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),O=R}function Ht(R){R!==V&&(G&&n.lineWidth(R),V=R)}function P(R,ie,Y){R?(ae(n.POLYGON_OFFSET_FILL),(W!==ie||U!==Y)&&(W=ie,U=Y,s.getReversed()&&(ie=-ie),n.polygonOffset(ie,Y))):Ce(n.POLYGON_OFFSET_FILL)}function At(R){R?ae(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function Ve(R){R===void 0&&(R=n.TEXTURE0+F-1),xe!==R&&(n.activeTexture(R),xe=R)}function at(R,ie,Y){Y===void 0&&(xe===null?Y=n.TEXTURE0+F-1:Y=xe);let ge=Ie[Y];ge===void 0&&(ge={type:void 0,texture:void 0},Ie[Y]=ge),(ge.type!==R||ge.texture!==ie)&&(xe!==Y&&(n.activeTexture(Y),xe=Y),n.bindTexture(R,ie||pe[R]),ge.type=R,ge.texture=ie)}function de(){const R=Ie[xe];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function pt(){try{n.compressedTexImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function S(){try{n.compressedTexImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function g(){try{n.texSubImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function B(){try{n.texSubImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function te(){try{n.texStorage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function oe(){try{n.texStorage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function X(){try{n.texImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function q(){try{n.texImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function me(R){return f[R]!==void 0?f[R]:n.getParameter(R)}function _e(R,ie){f[R]!==ie&&(n.pixelStorei(R,ie),f[R]=ie)}function re(R){$e.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),$e.copy(R))}function ne(R){ke.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),ke.copy(R))}function Ne(R,ie){let Y=c.get(ie);Y===void 0&&(Y=new WeakMap,c.set(ie,Y));let ge=Y.get(R);ge===void 0&&(ge=n.getUniformBlockIndex(ie,R.name),Y.set(R,ge))}function Oe(R,ie){const ge=c.get(ie).get(R);l.get(ie)!==ge&&(n.uniformBlockBinding(ie,ge,R.__bindingPointIndex),l.set(ie,ge))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},xe=null,Ie={},d={},p=new WeakMap,_=[],E=null,u=!1,m=null,T=null,w=null,I=null,D=null,A=null,N=null,M=new Ee(0,0,0),C=0,b=!1,y=null,O=null,V=null,W=null,U=null,$e.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ae,disable:Ce,bindFramebuffer:Pe,drawBuffers:De,useProgram:ut,setBlending:lt,setMaterial:Ge,setFlipSided:bt,setCullFace:ft,setLineWidth:Ht,setPolygonOffset:P,setScissorTest:At,activeTexture:Ve,bindTexture:at,unbindTexture:de,compressedTexImage2D:pt,compressedTexImage3D:S,texImage2D:X,texImage3D:q,pixelStorei:_e,getParameter:me,updateUBOMapping:Ne,uniformBlockBinding:Oe,texStorage2D:te,texStorage3D:oe,texSubImage2D:g,texSubImage3D:B,compressedTexSubImage2D:j,compressedTexSubImage3D:$,scissor:re,viewport:ne,reset:qe}}function qp(n,e,t,i,a,r,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,h=new WeakMap,f=new Set;let d;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(S,g){return _?new OffscreenCanvas(S,g):hc("canvas")}function u(S,g,B){let j=1;const $=pt(S);if(($.width>B||$.height>B)&&(j=B/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const te=Math.floor(j*$.width),oe=Math.floor(j*$.height);d===void 0&&(d=E(te,oe));const X=g?E(te,oe):d;return X.width=te,X.height=oe,X.getContext("2d").drawImage(S,0,0,te,oe),Ze("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+te+"x"+oe+")."),X}else return"data"in S&&Ze("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),S;return S}function m(S){return S.generateMipmaps}function T(S){n.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(S,g,B,j,$,te=!1){if(S!==null){if(n[S]!==void 0)return n[S];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let oe;j&&(oe=e.get("EXT_texture_norm16"),oe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=g;if(g===n.RED&&(B===n.FLOAT&&(X=n.R32F),B===n.HALF_FLOAT&&(X=n.R16F),B===n.UNSIGNED_BYTE&&(X=n.R8),B===n.UNSIGNED_SHORT&&oe&&(X=oe.R16_EXT),B===n.SHORT&&oe&&(X=oe.R16_SNORM_EXT)),g===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.R8UI),B===n.UNSIGNED_SHORT&&(X=n.R16UI),B===n.UNSIGNED_INT&&(X=n.R32UI),B===n.BYTE&&(X=n.R8I),B===n.SHORT&&(X=n.R16I),B===n.INT&&(X=n.R32I)),g===n.RG&&(B===n.FLOAT&&(X=n.RG32F),B===n.HALF_FLOAT&&(X=n.RG16F),B===n.UNSIGNED_BYTE&&(X=n.RG8),B===n.UNSIGNED_SHORT&&oe&&(X=oe.RG16_EXT),B===n.SHORT&&oe&&(X=oe.RG16_SNORM_EXT)),g===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RG8UI),B===n.UNSIGNED_SHORT&&(X=n.RG16UI),B===n.UNSIGNED_INT&&(X=n.RG32UI),B===n.BYTE&&(X=n.RG8I),B===n.SHORT&&(X=n.RG16I),B===n.INT&&(X=n.RG32I)),g===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RGB8UI),B===n.UNSIGNED_SHORT&&(X=n.RGB16UI),B===n.UNSIGNED_INT&&(X=n.RGB32UI),B===n.BYTE&&(X=n.RGB8I),B===n.SHORT&&(X=n.RGB16I),B===n.INT&&(X=n.RGB32I)),g===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),B===n.UNSIGNED_INT&&(X=n.RGBA32UI),B===n.BYTE&&(X=n.RGBA8I),B===n.SHORT&&(X=n.RGBA16I),B===n.INT&&(X=n.RGBA32I)),g===n.RGB&&(B===n.UNSIGNED_SHORT&&oe&&(X=oe.RGB16_EXT),B===n.SHORT&&oe&&(X=oe.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),g===n.RGBA){const q=te?fo:dt.getTransfer($);B===n.FLOAT&&(X=n.RGBA32F),B===n.HALF_FLOAT&&(X=n.RGBA16F),B===n.UNSIGNED_BYTE&&(X=q===st?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&oe&&(X=oe.RGBA16_EXT),B===n.SHORT&&oe&&(X=oe.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function D(S,g){let B;return S?g===null||g===Yn||g===wi?B=n.DEPTH24_STENCIL8:g===Ln?B=n.DEPTH32F_STENCIL8:g===Wi&&(B=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Yn||g===wi?B=n.DEPTH_COMPONENT24:g===Ln?B=n.DEPTH_COMPONENT32F:g===Wi&&(B=n.DEPTH_COMPONENT16),B}function A(S,g){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Sn&&S.minFilter!==Rt?Math.log2(Math.max(g.width,g.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?g.mipmaps.length:1}function N(S){const g=S.target;g.removeEventListener("dispose",N),C(g),g.isVideoTexture&&h.delete(g),g.isHTMLTexture&&f.delete(g)}function M(S){const g=S.target;g.removeEventListener("dispose",M),y(g)}function C(S){const g=i.get(S);if(g.__webglInit===void 0)return;const B=S.source,j=p.get(B);if(j){const $=j[g.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(S),Object.keys(j).length===0&&p.delete(B)}i.remove(S)}function b(S){const g=i.get(S);n.deleteTexture(g.__webglTexture);const B=S.source,j=p.get(B);delete j[g.__cacheKey],s.memory.textures--}function y(S){const g=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(g.__webglFramebuffer[j]))for(let $=0;$<g.__webglFramebuffer[j].length;$++)n.deleteFramebuffer(g.__webglFramebuffer[j][$]);else n.deleteFramebuffer(g.__webglFramebuffer[j]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[j])}else{if(Array.isArray(g.__webglFramebuffer))for(let j=0;j<g.__webglFramebuffer.length;j++)n.deleteFramebuffer(g.__webglFramebuffer[j]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let j=0;j<g.__webglColorRenderbuffer.length;j++)g.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[j]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const B=S.textures;for(let j=0,$=B.length;j<$;j++){const te=i.get(B[j]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),s.memory.textures--),i.remove(B[j])}i.remove(S)}let O=0;function V(){O=0}function W(){return O}function U(S){O=S}function F(){const S=O;return S>=a.maxTextures&&Ze("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+a.maxTextures),O+=1,S}function G(S){const g=[];return g.push(S.wrapS),g.push(S.wrapT),g.push(S.wrapR||0),g.push(S.magFilter),g.push(S.minFilter),g.push(S.anisotropy),g.push(S.internalFormat),g.push(S.format),g.push(S.type),g.push(S.generateMipmaps),g.push(S.premultiplyAlpha),g.push(S.flipY),g.push(S.unpackAlignment),g.push(S.colorSpace),g.join()}function K(S,g){const B=i.get(S);if(S.isVideoTexture&&at(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&B.__version!==S.version){const j=S.image;if(j===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(B,S,g);return}}else S.isExternalTexture&&(B.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+g)}function ce(S,g){const B=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){Ce(B,S,g);return}else S.isExternalTexture&&(B.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+g)}function xe(S,g){const B=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){Ce(B,S,g);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+g)}function Ie(S,g){const B=i.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&B.__version!==S.version){Pe(B,S,g);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+g)}const Se={[jn]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[js]:n.MIRRORED_REPEAT},Re={[Sn]:n.NEAREST,[qs]:n.NEAREST_MIPMAP_NEAREST,[Mi]:n.NEAREST_MIPMAP_LINEAR,[Rt]:n.LINEAR,[Fi]:n.LINEAR_MIPMAP_NEAREST,[an]:n.LINEAR_MIPMAP_LINEAR},$e={[Fl]:n.NEVER,[Ol]:n.ALWAYS,[Ul]:n.LESS,[Ga]:n.LEQUAL,[Ll]:n.EQUAL,[za]:n.GEQUAL,[Pl]:n.GREATER,[Nl]:n.NOTEQUAL};function ke(S,g){if(g.type===Ln&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===Rt||g.magFilter===Fi||g.magFilter===Mi||g.magFilter===an||g.minFilter===Rt||g.minFilter===Fi||g.minFilter===Mi||g.minFilter===an)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,Se[g.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,Se[g.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,Se[g.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,Re[g.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,Re[g.minFilter]),g.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,$e[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Sn||g.minFilter!==Mi&&g.minFilter!==an||g.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,a.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Z(S,g){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,g.addEventListener("dispose",N));const j=g.source;let $=p.get(j);$===void 0&&($={},p.set(j,$));const te=G(g);if(te!==S.__cacheKey){$[te]===void 0&&($[te]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,B=!0),$[te].usedTimes++;const oe=$[S.__cacheKey];oe!==void 0&&($[S.__cacheKey].usedTimes--,oe.usedTimes===0&&b(g)),S.__cacheKey=te,S.__webglTexture=$[te].texture}return B}function pe(S,g,B){return Math.floor(Math.floor(S/B)/g)}function ae(S,g,B,j){const te=S.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,g.width,g.height,B,j,g.data);else{te.sort((_e,re)=>_e.start-re.start);let oe=0;for(let _e=1;_e<te.length;_e++){const re=te[oe],ne=te[_e],Ne=re.start+re.count,Oe=pe(ne.start,g.width,4),qe=pe(re.start,g.width,4);ne.start<=Ne+1&&Oe===qe&&pe(ne.start+ne.count-1,g.width,4)===Oe?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++oe,te[oe]=ne)}te.length=oe+1;const X=t.getParameter(n.UNPACK_ROW_LENGTH),q=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,g.width);for(let _e=0,re=te.length;_e<re;_e++){const ne=te[_e],Ne=Math.floor(ne.start/4),Oe=Math.ceil(ne.count/4),qe=Ne%g.width,R=Math.floor(Ne/g.width),ie=Oe,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(n.UNPACK_SKIP_ROWS,R),t.texSubImage2D(n.TEXTURE_2D,0,qe,R,ie,Y,B,j,g.data)}S.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,X),t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Ce(S,g,B){let j=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(j=n.TEXTURE_3D);const $=Z(S,g),te=g.source;t.bindTexture(j,S.__webglTexture,n.TEXTURE0+B);const oe=i.get(te);if(te.version!==oe.__version||$===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const Y=dt.getPrimaries(dt.workingColorSpace),ge=g.colorSpace===Hn?null:dt.getPrimaries(g.colorSpace),se=g.colorSpace===Hn||Y===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}t.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment);let q=u(g.image,!1,a.maxTextureSize);q=de(g,q);const me=r.convert(g.format,g.colorSpace),_e=r.convert(g.type);let re=I(g.internalFormat,me,_e,g.normalized,g.colorSpace,g.isVideoTexture);ke(j,g);let ne;const Ne=g.mipmaps,Oe=g.isVideoTexture!==!0,qe=oe.__version===void 0||$===!0,R=te.dataReady,ie=A(g,q);if(g.isDepthTexture)re=D(g.format===ni,g.type),qe&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,re,q.width,q.height):t.texImage2D(n.TEXTURE_2D,0,re,q.width,q.height,0,me,_e,null));else if(g.isDataTexture)if(Ne.length>0){Oe&&qe&&t.texStorage2D(n.TEXTURE_2D,ie,re,Ne[0].width,Ne[0].height);for(let Y=0,ge=Ne.length;Y<ge;Y++)ne=Ne[Y],Oe?R&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ne.width,ne.height,me,_e,ne.data):t.texImage2D(n.TEXTURE_2D,Y,re,ne.width,ne.height,0,me,_e,ne.data);g.generateMipmaps=!1}else Oe?(qe&&t.texStorage2D(n.TEXTURE_2D,ie,re,q.width,q.height),R&&ae(g,q,me,_e)):t.texImage2D(n.TEXTURE_2D,0,re,q.width,q.height,0,me,_e,q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Oe&&qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ie,re,Ne[0].width,Ne[0].height,q.depth);for(let Y=0,ge=Ne.length;Y<ge;Y++)if(ne=Ne[Y],g.format!==xn)if(me!==null)if(Oe){if(R)if(g.layerUpdates.size>0){const se=Jr(ne.width,ne.height,g.format,g.type);for(const Q of g.layerUpdates){const be=ne.data.subarray(Q*se/ne.data.BYTES_PER_ELEMENT,(Q+1)*se/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,Q,ne.width,ne.height,1,me,be)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ne.width,ne.height,q.depth,me,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,re,ne.width,ne.height,q.depth,0,ne.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?R&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ne.width,ne.height,q.depth,me,_e,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,re,ne.width,ne.height,q.depth,0,me,_e,ne.data)}else{Oe&&qe&&t.texStorage2D(n.TEXTURE_2D,ie,re,Ne[0].width,Ne[0].height);for(let Y=0,ge=Ne.length;Y<ge;Y++)ne=Ne[Y],g.format!==xn?me!==null?Oe?R&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ne.width,ne.height,me,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,re,ne.width,ne.height,0,ne.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?R&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ne.width,ne.height,me,_e,ne.data):t.texImage2D(n.TEXTURE_2D,Y,re,ne.width,ne.height,0,me,_e,ne.data)}else if(g.isDataArrayTexture)if(Oe){if(qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ie,re,q.width,q.height,q.depth),R)if(g.layerUpdates.size>0){const Y=Jr(q.width,q.height,g.format,g.type);for(const ge of g.layerUpdates){const se=q.data.subarray(ge*Y/q.data.BYTES_PER_ELEMENT,(ge+1)*Y/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,q.width,q.height,1,me,_e,se)}g.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,me,_e,q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,q.width,q.height,q.depth,0,me,_e,q.data);else if(g.isData3DTexture)Oe?(qe&&t.texStorage3D(n.TEXTURE_3D,ie,re,q.width,q.height,q.depth),R&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,me,_e,q.data)):t.texImage3D(n.TEXTURE_3D,0,re,q.width,q.height,q.depth,0,me,_e,q.data);else if(g.isFramebufferTexture){if(qe)if(Oe)t.texStorage2D(n.TEXTURE_2D,ie,re,q.width,q.height);else{let Y=q.width,ge=q.height;for(let se=0;se<ie;se++)t.texImage2D(n.TEXTURE_2D,se,re,Y,ge,0,me,_e,null),Y>>=1,ge>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),q.parentNode!==Y){Y.appendChild(q),f.add(g),Y.onpaint=Le=>{const gt=Le.changedElements;for(const et of f)gt.includes(et.image)&&(et.needsUpdate=!0)},Y.requestPaint();return}const ge=0,se=n.RGBA,Q=n.RGBA,be=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,ge,se,Q,be,q),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Oe&&qe){const Y=pt(Ne[0]);t.texStorage2D(n.TEXTURE_2D,ie,re,Y.width,Y.height)}for(let Y=0,ge=Ne.length;Y<ge;Y++)ne=Ne[Y],Oe?R&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,me,_e,ne):t.texImage2D(n.TEXTURE_2D,Y,re,me,_e,ne);g.generateMipmaps=!1}else if(Oe){if(qe){const Y=pt(q);t.texStorage2D(n.TEXTURE_2D,ie,re,Y.width,Y.height)}R&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,_e,q)}else t.texImage2D(n.TEXTURE_2D,0,re,me,_e,q);m(g)&&T(j),oe.__version=te.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function Pe(S,g,B){if(g.image.length!==6)return;const j=Z(S,g),$=g.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+B);const te=i.get($);if($.version!==te.__version||j===!0){t.activeTexture(n.TEXTURE0+B);const oe=dt.getPrimaries(dt.workingColorSpace),X=g.colorSpace===Hn?null:dt.getPrimaries(g.colorSpace),q=g.colorSpace===Hn||oe===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const me=g.isCompressedTexture||g.image[0].isCompressedTexture,_e=g.image[0]&&g.image[0].isDataTexture,re=[];for(let Q=0;Q<6;Q++)!me&&!_e?re[Q]=u(g.image[Q],!0,a.maxCubemapSize):re[Q]=_e?g.image[Q].image:g.image[Q],re[Q]=de(g,re[Q]);const ne=re[0],Ne=r.convert(g.format,g.colorSpace),Oe=r.convert(g.type),qe=I(g.internalFormat,Ne,Oe,g.normalized,g.colorSpace),R=g.isVideoTexture!==!0,ie=te.__version===void 0||j===!0,Y=$.dataReady;let ge=A(g,ne);ke(n.TEXTURE_CUBE_MAP,g);let se;if(me){R&&ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,qe,ne.width,ne.height);for(let Q=0;Q<6;Q++){se=re[Q].mipmaps;for(let be=0;be<se.length;be++){const Le=se[be];g.format!==xn?Ne!==null?R?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,Le.width,Le.height,Ne,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,qe,Le.width,Le.height,0,Le.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,Le.width,Le.height,Ne,Oe,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,qe,Le.width,Le.height,0,Ne,Oe,Le.data)}}}else{if(se=g.mipmaps,R&&ie){se.length>0&&ge++;const Q=pt(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,qe,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(_e){R?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,re[Q].width,re[Q].height,Ne,Oe,re[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qe,re[Q].width,re[Q].height,0,Ne,Oe,re[Q].data);for(let be=0;be<se.length;be++){const gt=se[be].image[Q].image;R?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,gt.width,gt.height,Ne,Oe,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,qe,gt.width,gt.height,0,Ne,Oe,gt.data)}}else{R?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ne,Oe,re[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qe,Ne,Oe,re[Q]);for(let be=0;be<se.length;be++){const Le=se[be];R?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,Ne,Oe,Le.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,qe,Ne,Oe,Le.image[Q])}}}m(g)&&T(n.TEXTURE_CUBE_MAP),te.__version=$.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function De(S,g,B,j,$,te){const oe=r.convert(B.format,B.colorSpace),X=r.convert(B.type),q=I(B.internalFormat,oe,X,B.normalized,B.colorSpace),me=i.get(g),_e=i.get(B);if(_e.__renderTarget=g,!me.__hasExternalTextures){const re=Math.max(1,g.width>>te),ne=Math.max(1,g.height>>te);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,te,q,re,ne,g.depth,0,oe,X,null):t.texImage2D($,te,q,re,ne,0,oe,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),Ve(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,$,_e.__webglTexture,0,At(g)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,$,_e.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(S,g,B){if(n.bindRenderbuffer(n.RENDERBUFFER,S),g.depthBuffer){const j=g.depthTexture,$=j&&j.isDepthTexture?j.type:null,te=D(g.stencilBuffer,$),oe=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ve(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(g),te,g.width,g.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(g),te,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,te,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,S)}else{const j=g.textures;for(let $=0;$<j.length;$++){const te=j[$],oe=r.convert(te.format,te.colorSpace),X=r.convert(te.type),q=I(te.internalFormat,oe,X,te.normalized,te.colorSpace);Ve(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(g),q,g.width,g.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(g),q,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,q,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(S,g,B){const j=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(g.depthTexture);if($.__renderTarget=g,(!$.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),j){if($.__webglInit===void 0&&($.__webglInit=!0,g.depthTexture.addEventListener("dispose",N)),$.__webglTexture===void 0){$.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ke(n.TEXTURE_CUBE_MAP,g.depthTexture);const me=r.convert(g.depthTexture.format),_e=r.convert(g.depthTexture.type);let re;g.depthTexture.format===oi?re=n.DEPTH_COMPONENT24:g.depthTexture.format===ni&&(re=n.DEPTH24_STENCIL8);for(let ne=0;ne<6;ne++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,re,g.width,g.height,0,me,_e,null)}}else K(g.depthTexture,0);const te=$.__webglTexture,oe=At(g),X=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,q=g.depthTexture.format===ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(g.depthTexture.format===oi)Ve(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,X,te,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,q,X,te,0);else if(g.depthTexture.format===ni)Ve(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,X,te,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,q,X,te,0);else throw new Error("Unknown depthTexture format")}function Je(S){const g=i.get(S),B=S.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==S.depthTexture){const j=S.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),j){const $=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),g.__depthDisposeCallback=$}g.__boundDepthTexture=j}if(S.depthTexture&&!g.__autoAllocateDepthBuffer)if(B)for(let j=0;j<6;j++)He(g.__webglFramebuffer[j],S,j);else{const j=S.texture.mipmaps;j&&j.length>0?He(g.__webglFramebuffer[0],S,0):He(g.__webglFramebuffer,S,0)}else if(B){g.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[j]),g.__webglDepthbuffer[j]===void 0)g.__webglDepthbuffer[j]=n.createRenderbuffer(),ut(g.__webglDepthbuffer[j],S,!1);else{const $=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=g.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,te)}}else{const j=S.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),ut(g.__webglDepthbuffer,S,!1);else{const $=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(S,g,B){const j=i.get(S);g!==void 0&&De(j.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Je(S)}function Ge(S){const g=S.texture,B=i.get(S),j=i.get(g);S.addEventListener("dispose",M);const $=S.textures,te=S.isWebGLCubeRenderTarget===!0,oe=$.length>1;if(oe||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=g.version,s.memory.textures++),te){B.__webglFramebuffer=[];for(let X=0;X<6;X++)if(g.mipmaps&&g.mipmaps.length>0){B.__webglFramebuffer[X]=[];for(let q=0;q<g.mipmaps.length;q++)B.__webglFramebuffer[X][q]=n.createFramebuffer()}else B.__webglFramebuffer[X]=n.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){B.__webglFramebuffer=[];for(let X=0;X<g.mipmaps.length;X++)B.__webglFramebuffer[X]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(oe)for(let X=0,q=$.length;X<q;X++){const me=i.get($[X]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),s.memory.textures++)}if(S.samples>0&&Ve(S)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let X=0;X<$.length;X++){const q=$[X];B.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[X]);const me=r.convert(q.format,q.colorSpace),_e=r.convert(q.type),re=I(q.internalFormat,me,_e,q.normalized,q.colorSpace,S.isXRRenderTarget===!0),ne=At(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,re,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,B.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(B.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ke(n.TEXTURE_CUBE_MAP,g);for(let X=0;X<6;X++)if(g.mipmaps&&g.mipmaps.length>0)for(let q=0;q<g.mipmaps.length;q++)De(B.__webglFramebuffer[X][q],S,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,q);else De(B.__webglFramebuffer[X],S,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);m(g)&&T(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let X=0,q=$.length;X<q;X++){const me=$[X],_e=i.get(me);let re=n.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(re=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,_e.__webglTexture),ke(re,me),De(B.__webglFramebuffer,S,me,n.COLOR_ATTACHMENT0+X,re,0),m(me)&&T(re)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(X=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,j.__webglTexture),ke(X,g),g.mipmaps&&g.mipmaps.length>0)for(let q=0;q<g.mipmaps.length;q++)De(B.__webglFramebuffer[q],S,g,n.COLOR_ATTACHMENT0,X,q);else De(B.__webglFramebuffer,S,g,n.COLOR_ATTACHMENT0,X,0);m(g)&&T(X),t.unbindTexture()}S.depthBuffer&&Je(S)}function bt(S){const g=S.textures;for(let B=0,j=g.length;B<j;B++){const $=g[B];if(m($)){const te=w(S),oe=i.get($).__webglTexture;t.bindTexture(te,oe),T(te),t.unbindTexture()}}}const ft=[],Ht=[];function P(S){if(S.samples>0){if(Ve(S)===!1){const g=S.textures,B=S.width,j=S.height;let $=n.COLOR_BUFFER_BIT;const te=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(S),X=g.length>1;if(X)for(let me=0;me<g.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);const q=S.texture.mipmaps;q&&q.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let me=0;me<g.length;me++){if(S.resolveDepthBuffer&&(S.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[me]);const _e=i.get(g[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,B,j,0,0,B,j,$,n.NEAREST),l===!0&&(ft.length=0,Ht.length=0,ft.push(n.COLOR_ATTACHMENT0+me),S.depthBuffer&&S.resolveDepthBuffer===!1&&(ft.push(te),Ht.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ht)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let me=0;me<g.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,oe.__webglColorRenderbuffer[me]);const _e=i.get(g[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const g=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function At(S){return Math.min(a.maxSamples,S.samples)}function Ve(S){const g=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function at(S){const g=s.render.frame;h.get(S)!==g&&(h.set(S,g),S.update())}function de(S,g){const B=S.colorSpace,j=S.format,$=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||B!==on&&B!==Hn&&(dt.getTransfer(B)===st?(j!==xn||$!==pn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",B)),g}function pt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.getTextureUnits=W,this.setTextureUnits=U,this.setTexture2D=K,this.setTexture2DArray=ce,this.setTexture3D=xe,this.setTextureCube=Ie,this.rebindTextures=lt,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=P,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=De,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Zp(n,e){function t(i,a=Hn){let r;const s=dt.getTransfer(a);if(i===pn)return n.UNSIGNED_BYTE;if(i===$s)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Js)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xl)return n.BYTE;if(i===Yl)return n.SHORT;if(i===Wi)return n.UNSIGNED_SHORT;if(i===to)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===jl)return n.ALPHA;if(i===ql)return n.RGB;if(i===xn)return n.RGBA;if(i===oi)return n.DEPTH_COMPONENT;if(i===ni)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===Qs)return n.RED_INTEGER;if(i===li)return n.RG;if(i===Ks)return n.RG_INTEGER;if(i===Zs)return n.RGBA_INTEGER;if(i===ra||i===sa||i===oa||i===la)if(s===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mr||i===xr||i===Sr||i===Tr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Er||i===br||i===Ar||i===yr||i===wr||i===ba||i===Ir)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Er||i===br)return s===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ar)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yr)return r.COMPRESSED_R11_EAC;if(i===wr)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ba)return r.COMPRESSED_RG11_EAC;if(i===Ir)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cr||i===Dr||i===Rr||i===Nr||i===Pr||i===Lr||i===Ur||i===Or||i===Fr||i===Br||i===kr||i===zr||i===Gr||i===Hr)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cr)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dr)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rr)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nr)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pr)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lr)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ur)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Or)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fr)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Br)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kr)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zr)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gr)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hr)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vr||i===Wr||i===Xr)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vr)return s===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yr||i===jr||i===Aa||i===qr)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Kp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qp=`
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

}`;class $p{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new wt({vertexShader:Kp,fragmentShader:Qp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new en(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jp extends ul{constructor(e,t){super();const i=this;let a=null,r=1,s=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,_=null;const E=typeof XRWebGLBinding<"u",u=new $p,m={},T=t.getContextAttributes();let w=null,I=null;const D=[],A=[],N=new Qe;let M=null;const C=new ii;C.viewport=new Et;const b=new ii;b.viewport=new Et;const y=[C,b],O=new fl;let V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=D[Z];return pe===void 0&&(pe=new aa,D[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=D[Z];return pe===void 0&&(pe=new aa,D[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=D[Z];return pe===void 0&&(pe=new aa,D[Z]=pe),pe.getHandSpace()};function U(Z){const pe=A.indexOf(Z.inputSource);if(pe===-1)return;const ae=D[pe];ae!==void 0&&(ae.update(Z.inputSource,Z.frame,c||s),ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){a.removeEventListener("select",U),a.removeEventListener("selectstart",U),a.removeEventListener("selectend",U),a.removeEventListener("squeeze",U),a.removeEventListener("squeezestart",U),a.removeEventListener("squeezeend",U),a.removeEventListener("end",F),a.removeEventListener("inputsourceschange",G);for(let Z=0;Z<D.length;Z++){const pe=A[Z];pe!==null&&(A[Z]=null,D[Z].disconnect(pe))}V=null,W=null,u.reset();for(const Z in m)delete m[Z];e.setRenderTarget(w),p=null,d=null,f=null,a=null,I=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&E&&(f=new XRWebGLBinding(a,t)),f},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(w=e.getRenderTarget(),a.addEventListener("select",U),a.addEventListener("selectstart",U),a.addEventListener("selectend",U),a.addEventListener("squeeze",U),a.addEventListener("squeezestart",U),a.addEventListener("squeezeend",U),a.addEventListener("end",F),a.addEventListener("inputsourceschange",G),T.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(N),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ce=null,Pe=null;T.depth&&(Pe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=T.stencil?ni:oi,Ce=T.stencil?wi:Yn);const De={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(De),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),I=new sn(d.textureWidth,d.textureHeight,{format:xn,type:pn,depthTexture:new si(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(a,t,ae),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),I=new sn(p.framebufferWidth,p.framebufferHeight,{format:xn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),ke.setContext(a),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function G(Z){for(let pe=0;pe<Z.removed.length;pe++){const ae=Z.removed[pe],Ce=A.indexOf(ae);Ce>=0&&(A[Ce]=null,D[Ce].disconnect(ae))}for(let pe=0;pe<Z.added.length;pe++){const ae=Z.added[pe];let Ce=A.indexOf(ae);if(Ce===-1){for(let De=0;De<D.length;De++)if(De>=A.length){A.push(ae),Ce=De;break}else if(A[De]===null){A[De]=ae,Ce=De;break}if(Ce===-1)break}const Pe=D[Ce];Pe&&Pe.connect(ae)}}const K=new J,ce=new J;function xe(Z,pe,ae){K.setFromMatrixPosition(pe.matrixWorld),ce.setFromMatrixPosition(ae.matrixWorld);const Ce=K.distanceTo(ce),Pe=pe.projectionMatrix.elements,De=ae.projectionMatrix.elements,ut=Pe[14]/(Pe[10]-1),He=Pe[14]/(Pe[10]+1),Je=(Pe[9]+1)/Pe[5],lt=(Pe[9]-1)/Pe[5],Ge=(Pe[8]-1)/Pe[0],bt=(De[8]+1)/De[0],ft=ut*Ge,Ht=ut*bt,P=Ce/(-Ge+bt),At=P*-Ge;if(pe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(At),Z.translateZ(P),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Pe[10]===-1)Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Ve=ut+P,at=He+P,de=ft-At,pt=Ht+(Ce-At),S=Je*He/at*Ve,g=lt*He/at*Ve;Z.projectionMatrix.makePerspective(de,pt,S,g,Ve,at),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Ie(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let pe=Z.near,ae=Z.far;u.texture!==null&&(u.depthNear>0&&(pe=u.depthNear),u.depthFar>0&&(ae=u.depthFar)),O.near=b.near=C.near=pe,O.far=b.far=C.far=ae,(V!==O.near||W!==O.far)&&(a.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,W=O.far),O.layers.mask=Z.layers.mask|6,C.layers.mask=O.layers.mask&-5,b.layers.mask=O.layers.mask&-3;const Ce=Z.parent,Pe=O.cameras;Ie(O,Ce);for(let De=0;De<Pe.length;De++)Ie(Pe[De],Ce);Pe.length===2?xe(O,C,b):O.projectionMatrix.copy(C.projectionMatrix),Se(Z,O,Ce)};function Se(Z,pe,ae){ae===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(O)},this.getCameraTexture=function(Z){return m[Z]};let Re=null;function $e(Z,pe){if(h=pe.getViewerPose(c||s),_=pe,h!==null){const ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(I,p.framebuffer),e.setRenderTarget(I));let Ce=!1;ae.length!==O.cameras.length&&(O.cameras.length=0,Ce=!0);for(let He=0;He<ae.length;He++){const Je=ae[He];let lt=null;if(p!==null)lt=p.getViewport(Je);else{const bt=f.getViewSubImage(d,Je);lt=bt.viewport,He===0&&(e.setRenderTargetTextures(I,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(I))}let Ge=y[He];Ge===void 0&&(Ge=new ii,Ge.layers.enable(He),Ge.viewport=new Et,y[He]=Ge),Ge.matrix.fromArray(Je.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Je.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(lt.x,lt.y,lt.width,lt.height),He===0&&(O.matrix.copy(Ge.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ce===!0&&O.cameras.push(Ge)}const Pe=a.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&E){f=i.getBinding();const He=f.getDepthInformation(ae[0]);He&&He.isValid&&He.texture&&u.init(He,a.renderState)}if(Pe&&Pe.includes("camera-access")&&E){e.state.unbindTexture(),f=i.getBinding();for(let He=0;He<ae.length;He++){const Je=ae[He].camera;if(Je){let lt=m[Je];lt||(lt=new eo,m[Je]=lt);const Ge=f.getCameraImage(Je);lt.sourceTexture=Ge}}}}for(let ae=0;ae<D.length;ae++){const Ce=A[ae],Pe=D[ae];Ce!==null&&Pe!==void 0&&Pe.update(Ce,pe,c||s)}Re&&Re(Z,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),_=null}const ke=new yo;ke.setAnimationLoop($e),this.setAnimationLoop=function(Z){Re=Z},this.dispose=function(){}}}const em=new Bt,Po=new Xe;Po.set(-1,0,0,0,1,0,0,0,1);function tm(n,e){function t(u,m){u.matrixAutoUpdate===!0&&u.updateMatrix(),m.value.copy(u.matrix)}function i(u,m){m.color.getRGB(u.fogColor.value,io(n)),m.isFog?(u.fogNear.value=m.near,u.fogFar.value=m.far):m.isFogExp2&&(u.fogDensity.value=m.density)}function a(u,m,T,w,I){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(u,m):m.isMeshLambertMaterial?(r(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(u,m),f(u,m)):m.isMeshPhongMaterial?(r(u,m),h(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(u,m),d(u,m),m.isMeshPhysicalMaterial&&p(u,m,I)):m.isMeshMatcapMaterial?(r(u,m),_(u,m)):m.isMeshDepthMaterial?r(u,m):m.isMeshDistanceMaterial?(r(u,m),E(u,m)):m.isMeshNormalMaterial?r(u,m):m.isLineBasicMaterial?(s(u,m),m.isLineDashedMaterial&&o(u,m)):m.isPointsMaterial?l(u,m,T,w):m.isSpriteMaterial?c(u,m):m.isShadowMaterial?(u.color.value.copy(m.color),u.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(u,m){u.opacity.value=m.opacity,m.color&&u.diffuse.value.copy(m.color),m.emissive&&u.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(u.map.value=m.map,t(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.bumpMap&&(u.bumpMap.value=m.bumpMap,t(m.bumpMap,u.bumpMapTransform),u.bumpScale.value=m.bumpScale,m.side===Yt&&(u.bumpScale.value*=-1)),m.normalMap&&(u.normalMap.value=m.normalMap,t(m.normalMap,u.normalMapTransform),u.normalScale.value.copy(m.normalScale),m.side===Yt&&u.normalScale.value.negate()),m.displacementMap&&(u.displacementMap.value=m.displacementMap,t(m.displacementMap,u.displacementMapTransform),u.displacementScale.value=m.displacementScale,u.displacementBias.value=m.displacementBias),m.emissiveMap&&(u.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,u.emissiveMapTransform)),m.specularMap&&(u.specularMap.value=m.specularMap,t(m.specularMap,u.specularMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest);const T=e.get(m),w=T.envMap,I=T.envMapRotation;w&&(u.envMap.value=w,u.envMapRotation.value.setFromMatrix4(em.makeRotationFromEuler(I)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Po),u.reflectivity.value=m.reflectivity,u.ior.value=m.ior,u.refractionRatio.value=m.refractionRatio),m.lightMap&&(u.lightMap.value=m.lightMap,u.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,u.lightMapTransform)),m.aoMap&&(u.aoMap.value=m.aoMap,u.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,u.aoMapTransform))}function s(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,m.map&&(u.map.value=m.map,t(m.map,u.mapTransform))}function o(u,m){u.dashSize.value=m.dashSize,u.totalSize.value=m.dashSize+m.gapSize,u.scale.value=m.scale}function l(u,m,T,w){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.size.value=m.size*T,u.scale.value=w*.5,m.map&&(u.map.value=m.map,t(m.map,u.uvTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function c(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.rotation.value=m.rotation,m.map&&(u.map.value=m.map,t(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function h(u,m){u.specular.value.copy(m.specular),u.shininess.value=Math.max(m.shininess,1e-4)}function f(u,m){m.gradientMap&&(u.gradientMap.value=m.gradientMap)}function d(u,m){u.metalness.value=m.metalness,m.metalnessMap&&(u.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,u.metalnessMapTransform)),u.roughness.value=m.roughness,m.roughnessMap&&(u.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,u.roughnessMapTransform)),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)}function p(u,m,T){u.ior.value=m.ior,m.sheen>0&&(u.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),u.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(u.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,u.sheenColorMapTransform)),m.sheenRoughnessMap&&(u.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,u.sheenRoughnessMapTransform))),m.clearcoat>0&&(u.clearcoat.value=m.clearcoat,u.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(u.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,u.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(u.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&u.clearcoatNormalScale.value.negate())),m.dispersion>0&&(u.dispersion.value=m.dispersion),m.iridescence>0&&(u.iridescence.value=m.iridescence,u.iridescenceIOR.value=m.iridescenceIOR,u.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(u.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,u.iridescenceMapTransform)),m.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),m.transmission>0&&(u.transmission.value=m.transmission,u.transmissionSamplerMap.value=T.texture,u.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(u.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,u.transmissionMapTransform)),u.thickness.value=m.thickness,m.thicknessMap&&(u.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=m.attenuationDistance,u.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(u.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(u.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=m.specularIntensity,u.specularColor.value.copy(m.specularColor),m.specularColorMap&&(u.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,u.specularColorMapTransform)),m.specularIntensityMap&&(u.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,u.specularIntensityMapTransform))}function _(u,m){m.matcap&&(u.matcap.value=m.matcap)}function E(u,m){const T=e.get(m).light;u.referencePosition.value.setFromMatrixPosition(T.matrixWorld),u.nearDistance.value=T.shadow.camera.near,u.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function nm(n,e,t,i){let a={},r={},s=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,w){const I=w.program;i.uniformBlockBinding(T,I)}function c(T,w){let I=a[T.id];I===void 0&&(_(T),I=h(T),a[T.id]=I,T.addEventListener("dispose",u));const D=w.program;i.updateUBOMapping(T,D);const A=e.render.frame;r[T.id]!==A&&(d(T),r[T.id]=A)}function h(T){const w=f();T.__bindingPointIndex=w;const I=n.createBuffer(),D=T.__size,A=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,D,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,I),I}function f(){for(let T=0;T<o;T++)if(s.indexOf(T)===-1)return s.push(T),T;return ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const w=a[T.id],I=T.uniforms,D=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,N=I.length;A<N;A++){const M=Array.isArray(I[A])?I[A]:[I[A]];for(let C=0,b=M.length;C<b;C++){const y=M[C];if(p(y,A,C,D)===!0){const O=y.__offset,V=Array.isArray(y.value)?y.value:[y.value];let W=0;for(let U=0;U<V.length;U++){const F=V[U],G=E(F);typeof F=="number"||typeof F=="boolean"?(y.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,O+W,y.__data)):F.isMatrix3?(y.__data[0]=F.elements[0],y.__data[1]=F.elements[1],y.__data[2]=F.elements[2],y.__data[3]=0,y.__data[4]=F.elements[3],y.__data[5]=F.elements[4],y.__data[6]=F.elements[5],y.__data[7]=0,y.__data[8]=F.elements[6],y.__data[9]=F.elements[7],y.__data[10]=F.elements[8],y.__data[11]=0):ArrayBuffer.isView(F)?y.__data.set(new F.constructor(F.buffer,F.byteOffset,y.__data.length)):(F.toArray(y.__data,W),W+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,w,I,D){const A=T.value,N=w+"_"+I;if(D[N]===void 0)return typeof A=="number"||typeof A=="boolean"?D[N]=A:ArrayBuffer.isView(A)?D[N]=A.slice():D[N]=A.clone(),!0;{const M=D[N];if(typeof A=="number"||typeof A=="boolean"){if(M!==A)return D[N]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(M.equals(A)===!1)return M.copy(A),!0}}return!1}function _(T){const w=T.uniforms;let I=0;const D=16;for(let N=0,M=w.length;N<M;N++){const C=Array.isArray(w[N])?w[N]:[w[N]];for(let b=0,y=C.length;b<y;b++){const O=C[b],V=Array.isArray(O.value)?O.value:[O.value];for(let W=0,U=V.length;W<U;W++){const F=V[W],G=E(F),K=I%D,ce=K%G.boundary,xe=K+ce;I+=ce,xe!==0&&D-xe<G.storage&&(I+=D-xe),O.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=I,I+=G.storage}}}const A=I%D;return A>0&&(I+=D-A),T.__size=I,T.__cache={},this}function E(T){const w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=48,w.storage=48):T.isMatrix4?(w.boundary=64,w.storage=64):T.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(w.boundary=16,w.storage=T.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",T),w}function u(T){const w=T.target;w.removeEventListener("dispose",u);const I=s.indexOf(w.__bindingPointIndex);s.splice(I,1),n.deleteBuffer(a[w.id]),delete a[w.id],delete r[w.id]}function m(){for(const T in a)n.deleteBuffer(a[T]);s=[],a={},r={}}return{bind:l,update:c,dispose:m}}const im=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let un=null;function am(){return un===null&&(un=new Ys(im,16,16,li,On),un.name="DFG_LUT",un.minFilter=Rt,un.magFilter=Rt,un.wrapS=Vi,un.wrapT=Vi,un.generateMipmaps=!1,un.needsUpdate=!0),un}class rm{constructor(e={}){const{canvas:t=ol(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=pn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=s;const E=p,u=new Set([Zs,Ks,Qs]),m=new Set([pn,Yn,Wi,wi,$s,Js]),T=new Uint32Array(4),w=new Int32Array(4),I=new J;let D=null,A=null;const N=[],M=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let y=!1,O=null;this._outputColorSpace=tn;let V=0,W=0,U=null,F=-1,G=null;const K=new Et,ce=new Et;let xe=null;const Ie=new Ee(0);let Se=0,Re=t.width,$e=t.height,ke=1,Z=null,pe=null;const ae=new Et(0,0,Re,$e),Ce=new Et(0,0,Re,$e);let Pe=!1;const De=new Xs;let ut=!1,He=!1;const Je=new Bt,lt=new J,Ge=new Et,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function Ht(){return U===null?ke:1}let P=i;function At(v,L){return t.getContext(v,L)}try{const v={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ll}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Le,!1),P===null){const L="webgl2";if(P=At(L,v),P===null)throw At(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw ot("WebGLRenderer: "+v.message),v}let Ve,at,de,pt,S,g,B,j,$,te,oe,X,q,me,_e,re,ne,Ne,Oe,qe,R,ie,Y;function ge(){Ve=new ah(P),Ve.init(),R=new Zp(P,Ve),at=new Kf(P,Ve,e,R),de=new jp(P,Ve),at.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),pt=new oh(P),S=new Pp,g=new qp(P,Ve,de,S,at,R,pt),B=new ih(b),j=new dd(P),ie=new qf(P,j),$=new rh(P,j,pt,ie),te=new ch(P,$,j,ie,pt),Ne=new lh(P,at,g),_e=new Qf(S),oe=new Np(b,B,Ve,at,ie,_e),X=new tm(b,S),q=new Up,me=new Gp(Ve),ne=new jf(b,B,de,te,_,l),re=new Yp(b,te,at),Y=new nm(P,pt,at,de),Oe=new Zf(P,Ve,pt),qe=new sh(P,Ve,pt),pt.programs=oe.programs,b.capabilities=at,b.extensions=Ve,b.properties=S,b.renderLists=q,b.shadowMap=re,b.state=de,b.info=pt}ge(),E!==pn&&(C=new uh(E,t.width,t.height,a,r));const se=new Jp(b,P);this.xr=se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const v=Ve.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=Ve.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ke},this.setPixelRatio=function(v){v!==void 0&&(ke=v,this.setSize(Re,$e,!1))},this.getSize=function(v){return v.set(Re,$e)},this.setSize=function(v,L,H=!0){if(se.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=v,$e=L,t.width=Math.floor(v*ke),t.height=Math.floor(L*ke),H===!0&&(t.style.width=v+"px",t.style.height=L+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(Re*ke,$e*ke).floor()},this.setDrawingBufferSize=function(v,L,H){Re=v,$e=L,ke=H,t.width=Math.floor(v*H),t.height=Math.floor(L*H),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(E===pn){ot("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){Ze("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(K)},this.getViewport=function(v){return v.copy(ae)},this.setViewport=function(v,L,H,k){v.isVector4?ae.set(v.x,v.y,v.z,v.w):ae.set(v,L,H,k),de.viewport(K.copy(ae).multiplyScalar(ke).round())},this.getScissor=function(v){return v.copy(Ce)},this.setScissor=function(v,L,H,k){v.isVector4?Ce.set(v.x,v.y,v.z,v.w):Ce.set(v,L,H,k),de.scissor(ce.copy(Ce).multiplyScalar(ke).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(v){de.setScissorTest(Pe=v)},this.setOpaqueSort=function(v){Z=v},this.setTransparentSort=function(v){pe=v},this.getClearColor=function(v){return v.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,H=!0){let k=0;if(v){let z=!1;if(U!==null){const he=U.texture.format;z=u.has(he)}if(z){const he=U.texture.type,Me=m.has(he),fe=ne.getClearColor(),Te=ne.getClearAlpha(),Ae=fe.r,Ue=fe.g,Be=fe.b;Me?(T[0]=Ae,T[1]=Ue,T[2]=Be,T[3]=Te,P.clearBufferuiv(P.COLOR,0,T)):(w[0]=Ae,w[1]=Ue,w[2]=Be,w[3]=Te,P.clearBufferiv(P.COLOR,0,w))}else k|=P.COLOR_BUFFER_BIT}L&&(k|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(k|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&P.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ne.dispose(),q.dispose(),me.dispose(),S.dispose(),B.dispose(),te.dispose(),ie.dispose(),Y.dispose(),oe.dispose(),se.dispose(),se.removeEventListener("sessionstart",or),se.removeEventListener("sessionend",lr),Bn.stop()};function Q(v){v.preventDefault(),mr("WebGLRenderer: Context Lost."),y=!0}function be(){mr("WebGLRenderer: Context Restored."),y=!1;const v=pt.autoReset,L=re.enabled,H=re.autoUpdate,k=re.needsUpdate,z=re.type;ge(),pt.autoReset=v,re.enabled=L,re.autoUpdate=H,re.needsUpdate=k,re.type=z}function Le(v){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function gt(v){const L=v.target;L.removeEventListener("dispose",gt),et(L)}function et(v){_n(v),S.remove(v)}function _n(v){const L=S.get(v).programs;L!==void 0&&(L.forEach(function(H){oe.releaseProgram(H)}),v.isShaderMaterial&&oe.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,H,k,z,he){L===null&&(L=bt);const Me=z.isMesh&&z.matrixWorld.determinant()<0,fe=tl(v,L,H,k,z);de.setMaterial(k,Me);let Te=H.index,Ae=1;if(k.wireframe===!0){if(Te=$.getWireframeAttribute(H),Te===void 0)return;Ae=2}const Ue=H.drawRange,Be=H.attributes.position;let ye=Ue.start*Ae,tt=(Ue.start+Ue.count)*Ae;he!==null&&(ye=Math.max(ye,he.start*Ae),tt=Math.min(tt,(he.start+he.count)*Ae)),Te!==null?(ye=Math.max(ye,0),tt=Math.min(tt,Te.count)):Be!=null&&(ye=Math.max(ye,0),tt=Math.min(tt,Be.count));const vt=tt-ye;if(vt<0||vt===1/0)return;ie.setup(z,k,fe,H,Te);let mt,nt=Oe;if(Te!==null&&(mt=j.get(Te),nt=qe,nt.setIndex(mt)),z.isMesh)k.wireframe===!0?(de.setLineWidth(k.wireframeLinewidth*Ht()),nt.setMode(P.LINES)):nt.setMode(P.TRIANGLES);else if(z.isLine){let Ut=k.linewidth;Ut===void 0&&(Ut=1),de.setLineWidth(Ut*Ht()),z.isLineSegments?nt.setMode(P.LINES):z.isLineLoop?nt.setMode(P.LINE_LOOP):nt.setMode(P.LINE_STRIP)}else z.isPoints?nt.setMode(P.POINTS):z.isSprite&&nt.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))nt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ut=z._multiDrawStarts,ve=z._multiDrawCounts,Vt=z._multiDrawCount,Ye=Te?j.get(Te).bytesPerElement:1,jt=S.get(k).currentProgram.getUniforms();for(let dn=0;dn<Vt;dn++)jt.setValue(P,"_gl_DrawID",dn),nt.render(Ut[dn]/Ye,ve[dn])}else if(z.isInstancedMesh)nt.renderInstances(ye,vt,z.count);else if(H.isInstancedBufferGeometry){const Ut=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ve=Math.min(H.instanceCount,Ut);nt.renderInstances(ye,vt,ve)}else nt.render(ye,vt)};function cn(v,L,H){v.transparent===!0&&v.side===Kt&&v.forceSinglePass===!1?(v.side=Yt,v.needsUpdate=!0,Pi(v,L,H),v.side=Qt,v.needsUpdate=!0,Pi(v,L,H),v.side=Kt):Pi(v,L,H)}this.compile=function(v,L,H=null){H===null&&(H=v),A=me.get(H),A.init(L),M.push(A),H.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),v!==H&&v.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights();const k=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const he=z.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){const fe=he[Me];cn(fe,H,z),k.add(fe)}else cn(he,H,z),k.add(he)}),A=M.pop(),k},this.compileAsync=function(v,L,H=null){const k=this.compile(v,L,H);return new Promise(z=>{function he(){if(k.forEach(function(Me){S.get(Me).currentProgram.isReady()&&k.delete(Me)}),k.size===0){z(v);return}setTimeout(he,10)}Ve.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let na=null;function Jo(v){na&&na(v)}function or(){Bn.stop()}function lr(){Bn.start()}const Bn=new yo;Bn.setAnimationLoop(Jo),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(v){na=v,se.setAnimationLoop(v),v===null?Bn.stop():Bn.start()},se.addEventListener("sessionstart",or),se.addEventListener("sessionend",lr),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;O!==null&&O.renderStart(v,L);const H=se.enabled===!0&&se.isPresenting===!0,k=C!==null&&(U===null||H)&&C.begin(b,U);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(L),L=se.getCamera()),v.isScene===!0&&v.onBeforeRender(b,v,L,U),A=me.get(v,M.length),A.init(L),A.state.textureUnits=g.getTextureUnits(),M.push(A),Je.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),De.setFromProjectionMatrix(Je,gr,L.reversedDepth),He=this.localClippingEnabled,ut=_e.init(this.clippingPlanes,He),D=q.get(v,N.length),D.init(),N.push(D),se.enabled===!0&&se.isPresenting===!0){const Me=b.xr.getDepthSensingMesh();Me!==null&&ia(Me,L,-1/0,b.sortObjects)}ia(v,L,0,b.sortObjects),D.finish(),b.sortObjects===!0&&D.sort(Z,pe),ft=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ft&&ne.addToRenderList(D,v),this.info.render.frame++,ut===!0&&_e.beginShadows();const z=A.state.shadowsArray;if(re.render(z,v,L),ut===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(k&&C.hasRenderPass())===!1){const Me=D.opaque,fe=D.transmissive;if(A.setupLights(),L.isArrayCamera){const Te=L.cameras;if(fe.length>0)for(let Ae=0,Ue=Te.length;Ae<Ue;Ae++){const Be=Te[Ae];dr(Me,fe,v,Be)}ft&&ne.render(v);for(let Ae=0,Ue=Te.length;Ae<Ue;Ae++){const Be=Te[Ae];cr(D,v,Be,Be.viewport)}}else fe.length>0&&dr(Me,fe,v,L),ft&&ne.render(v),cr(D,v,L)}U!==null&&W===0&&(g.updateMultisampleRenderTarget(U),g.updateRenderTargetMipmap(U)),k&&C.end(b),v.isScene===!0&&v.onAfterRender(b,v,L),ie.resetDefaultState(),F=-1,G=null,M.pop(),M.length>0?(A=M[M.length-1],g.setTextureUnits(A.state.textureUnits),ut===!0&&_e.setGlobalState(b.clippingPlanes,A.state.camera)):A=null,N.pop(),N.length>0?D=N[N.length-1]:D=null,O!==null&&O.renderEnd()};function ia(v,L,H,k){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLightProbeGrid)A.pushLightProbeGrid(v);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||De.intersectsSprite(v)){k&&Ge.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Je);const Me=te.update(v),fe=v.material;fe.visible&&D.push(v,Me,fe,H,Ge.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||De.intersectsObject(v))){const Me=te.update(v),fe=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ge.copy(v.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ge.copy(Me.boundingSphere.center)),Ge.applyMatrix4(v.matrixWorld).applyMatrix4(Je)),Array.isArray(fe)){const Te=Me.groups;for(let Ae=0,Ue=Te.length;Ae<Ue;Ae++){const Be=Te[Ae],ye=fe[Be.materialIndex];ye&&ye.visible&&D.push(v,Me,ye,H,Ge.z,Be)}}else fe.visible&&D.push(v,Me,fe,H,Ge.z,null)}}const he=v.children;for(let Me=0,fe=he.length;Me<fe;Me++)ia(he[Me],L,H,k)}function cr(v,L,H,k){const{opaque:z,transmissive:he,transparent:Me}=v;A.setupLightsView(H),ut===!0&&_e.setGlobalState(b.clippingPlanes,H),k&&de.viewport(K.copy(k)),z.length>0&&Ni(z,L,H),he.length>0&&Ni(he,L,H),Me.length>0&&Ni(Me,L,H),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function dr(v,L,H,k){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){const ye=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new sn(1,1,{generateMipmaps:!0,type:ye?On:pn,minFilter:an,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const he=A.state.transmissionRenderTarget[k.id],Me=k.viewport||K;he.setSize(Me.z*b.transmissionResolutionScale,Me.w*b.transmissionResolutionScale);const fe=b.getRenderTarget(),Te=b.getActiveCubeFace(),Ae=b.getActiveMipmapLevel();b.setRenderTarget(he),b.getClearColor(Ie),Se=b.getClearAlpha(),Se<1&&b.setClearColor(16777215,.5),b.clear(),ft&&ne.render(H);const Ue=b.toneMapping;b.toneMapping=mn;const Be=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),ut===!0&&_e.setGlobalState(b.clippingPlanes,k),Ni(v,H,k),g.updateMultisampleRenderTarget(he),g.updateRenderTargetMipmap(he),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let tt=0,vt=L.length;tt<vt;tt++){const mt=L[tt],{object:nt,geometry:Ut,material:ve,group:Vt}=mt;if(ve.side===Kt&&nt.layers.test(k.layers)){const Ye=ve.side;ve.side=Yt,ve.needsUpdate=!0,ur(nt,H,k,Ut,ve,Vt),ve.side=Ye,ve.needsUpdate=!0,ye=!0}}ye===!0&&(g.updateMultisampleRenderTarget(he),g.updateRenderTargetMipmap(he))}b.setRenderTarget(fe,Te,Ae),b.setClearColor(Ie,Se),Be!==void 0&&(k.viewport=Be),b.toneMapping=Ue}function Ni(v,L,H){const k=L.isScene===!0?L.overrideMaterial:null;for(let z=0,he=v.length;z<he;z++){const Me=v[z],{object:fe,geometry:Te,group:Ae}=Me;let Ue=Me.material;Ue.allowOverride===!0&&k!==null&&(Ue=k),fe.layers.test(H.layers)&&ur(fe,L,H,Te,Ue,Ae)}}function ur(v,L,H,k,z,he){v.onBeforeRender(b,L,H,k,z,he),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(b,L,H,k,v,he),z.transparent===!0&&z.side===Kt&&z.forceSinglePass===!1?(z.side=Yt,z.needsUpdate=!0,b.renderBufferDirect(H,L,k,z,v,he),z.side=Qt,z.needsUpdate=!0,b.renderBufferDirect(H,L,k,z,v,he),z.side=Kt):b.renderBufferDirect(H,L,k,z,v,he),v.onAfterRender(b,L,H,k,z,he)}function Pi(v,L,H){L.isScene!==!0&&(L=bt);const k=S.get(v),z=A.state.lights,he=A.state.shadowsArray,Me=z.state.version,fe=oe.getParameters(v,z.state,he,L,H,A.state.lightProbeGridArray),Te=oe.getProgramCacheKey(fe);let Ae=k.programs;k.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;const Ue=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;k.envMap=B.get(v.envMap||k.environment,Ue),k.envMapRotation=k.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Ae===void 0&&(v.addEventListener("dispose",gt),Ae=new Map,k.programs=Ae);let Be=Ae.get(Te);if(Be!==void 0){if(k.currentProgram===Be&&k.lightsStateVersion===Me)return hr(v,fe),Be}else fe.uniforms=oe.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,H,fe),v.onBeforeCompile(fe,b),Be=oe.acquireProgram(fe,Te),Ae.set(Te,Be),k.uniforms=fe.uniforms;const ye=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(ye.clippingPlanes=_e.uniform),hr(v,fe),k.needsLights=il(v),k.lightsStateVersion=Me,k.needsLights&&(ye.ambientLightColor.value=z.state.ambient,ye.lightProbe.value=z.state.probe,ye.directionalLights.value=z.state.directional,ye.directionalLightShadows.value=z.state.directionalShadow,ye.spotLights.value=z.state.spot,ye.spotLightShadows.value=z.state.spotShadow,ye.rectAreaLights.value=z.state.rectArea,ye.ltc_1.value=z.state.rectAreaLTC1,ye.ltc_2.value=z.state.rectAreaLTC2,ye.pointLights.value=z.state.point,ye.pointLightShadows.value=z.state.pointShadow,ye.hemisphereLights.value=z.state.hemi,ye.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ye.spotLightMatrix.value=z.state.spotLightMatrix,ye.spotLightMap.value=z.state.spotLightMap,ye.pointShadowMatrix.value=z.state.pointShadowMatrix),k.lightProbeGrid=A.state.lightProbeGridArray.length>0,k.currentProgram=Be,k.uniformsList=null,Be}function fr(v){if(v.uniformsList===null){const L=v.currentProgram.getUniforms();v.uniformsList=zi.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function hr(v,L){const H=S.get(v);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function el(v,L){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;I.setFromMatrixPosition(L.matrixWorld);for(let H=0,k=v.length;H<k;H++){const z=v[H];if(z.texture!==null&&z.boundingBox.containsPoint(I))return z}return null}function tl(v,L,H,k,z){L.isScene!==!0&&(L=bt),g.resetTextureUnits();const he=L.fog,Me=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,fe=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:dt.workingColorSpace,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ae=B.get(k.envMap||Me,Te),Ue=k.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Be=!!H.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),ye=!!H.morphAttributes.position,tt=!!H.morphAttributes.normal,vt=!!H.morphAttributes.color;let mt=mn;k.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(mt=b.toneMapping);const nt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ut=nt!==void 0?nt.length:0,ve=S.get(k),Vt=A.state.lights;if(ut===!0&&(He===!0||v!==G)){const rt=v===G&&k.id===F;_e.setState(k,v,rt)}let Ye=!1;k.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==Vt.state.version||ve.outputColorSpace!==fe||z.isBatchedMesh&&ve.batching===!1||!z.isBatchedMesh&&ve.batching===!0||z.isBatchedMesh&&ve.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&ve.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&ve.instancing===!1||!z.isInstancedMesh&&ve.instancing===!0||z.isSkinnedMesh&&ve.skinning===!1||!z.isSkinnedMesh&&ve.skinning===!0||z.isInstancedMesh&&ve.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ve.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ve.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ve.instancingMorph===!1&&z.morphTexture!==null||ve.envMap!==Ae||k.fog===!0&&ve.fog!==he||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==_e.numPlanes||ve.numIntersection!==_e.numIntersection)||ve.vertexAlphas!==Ue||ve.vertexTangents!==Be||ve.morphTargets!==ye||ve.morphNormals!==tt||ve.morphColors!==vt||ve.toneMapping!==mt||ve.morphTargetsCount!==Ut||!!ve.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,ve.__version=k.version);let jt=ve.currentProgram;Ye===!0&&(jt=Pi(k,L,z),O&&k.isNodeMaterial&&O.onUpdateProgram(k,jt,ve));let dn=!1,yn=!1,$n=!1;const it=jt.getUniforms(),_t=ve.uniforms;if(de.useProgram(jt.program)&&(dn=!0,yn=!0,$n=!0),k.id!==F&&(F=k.id,yn=!0),ve.needsLights){const rt=el(A.state.lightProbeGridArray,z);ve.lightProbeGrid!==rt&&(ve.lightProbeGrid=rt,yn=!0)}if(dn||G!==v){de.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),it.setValue(P,"projectionMatrix",v.projectionMatrix),it.setValue(P,"viewMatrix",v.matrixWorldInverse);const In=it.map.cameraPosition;In!==void 0&&In.setValue(P,lt.setFromMatrixPosition(v.matrixWorld)),at.logarithmicDepthBuffer&&it.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&it.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),G!==v&&(G=v,yn=!0,$n=!0)}if(ve.needsLights&&(Vt.state.directionalShadowMap.length>0&&it.setValue(P,"directionalShadowMap",Vt.state.directionalShadowMap,g),Vt.state.spotShadowMap.length>0&&it.setValue(P,"spotShadowMap",Vt.state.spotShadowMap,g),Vt.state.pointShadowMap.length>0&&it.setValue(P,"pointShadowMap",Vt.state.pointShadowMap,g)),z.isSkinnedMesh){it.setOptional(P,z,"bindMatrix"),it.setOptional(P,z,"bindMatrixInverse");const rt=z.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),it.setValue(P,"boneTexture",rt.boneTexture,g))}z.isBatchedMesh&&(it.setOptional(P,z,"batchingTexture"),it.setValue(P,"batchingTexture",z._matricesTexture,g),it.setOptional(P,z,"batchingIdTexture"),it.setValue(P,"batchingIdTexture",z._indirectTexture,g),it.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&it.setValue(P,"batchingColorTexture",z._colorsTexture,g));const wn=H.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Ne.update(z,H,jt),(yn||ve.receiveShadow!==z.receiveShadow)&&(ve.receiveShadow=z.receiveShadow,it.setValue(P,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(_t.envMapIntensity.value=L.environmentIntensity),_t.dfgLUT!==void 0&&(_t.dfgLUT.value=am()),yn){if(it.setValue(P,"toneMappingExposure",b.toneMappingExposure),ve.needsLights&&nl(_t,$n),he&&k.fog===!0&&X.refreshFogUniforms(_t,he),X.refreshMaterialUniforms(_t,k,ke,$e,A.state.transmissionRenderTarget[v.id]),ve.needsLights&&ve.lightProbeGrid){const rt=ve.lightProbeGrid;_t.probesSH.value=rt.texture,_t.probesMin.value.copy(rt.boundingBox.min),_t.probesMax.value.copy(rt.boundingBox.max),_t.probesResolution.value.copy(rt.resolution)}zi.upload(P,fr(ve),_t,g)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(zi.upload(P,fr(ve),_t,g),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&it.setValue(P,"center",z.center),it.setValue(P,"modelViewMatrix",z.modelViewMatrix),it.setValue(P,"normalMatrix",z.normalMatrix),it.setValue(P,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){const rt=k.uniformsGroups;for(let In=0,Jn=rt.length;In<Jn;In++){const pr=rt[In];Y.update(pr,jt),Y.bind(pr,jt)}}return jt}function nl(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function il(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(v,L,H){const k=S.get(v);k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),S.get(v.texture).__webglTexture=L,S.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:H,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){const H=S.get(v);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0};const al=P.createFramebuffer();this.setRenderTarget=function(v,L=0,H=0){U=v,V=L,W=H;let k=null,z=!1,he=!1;if(v){const fe=S.get(v);if(fe.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(P.FRAMEBUFFER,fe.__webglFramebuffer),K.copy(v.viewport),ce.copy(v.scissor),xe=v.scissorTest,de.viewport(K),de.scissor(ce),de.setScissorTest(xe),F=-1;return}else if(fe.__webglFramebuffer===void 0)g.setupRenderTarget(v);else if(fe.__hasExternalTextures)g.rebindTextures(v,S.get(v.texture).__webglTexture,S.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Ue=v.depthTexture;if(fe.__boundDepthTexture!==Ue){if(Ue!==null&&S.has(Ue)&&(v.width!==Ue.image.width||v.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(v)}}const Te=v.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(he=!0);const Ae=S.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ae[L])?k=Ae[L][H]:k=Ae[L],z=!0):v.samples>0&&g.useMultisampledRTT(v)===!1?k=S.get(v).__webglMultisampledFramebuffer:Array.isArray(Ae)?k=Ae[H]:k=Ae,K.copy(v.viewport),ce.copy(v.scissor),xe=v.scissorTest}else K.copy(ae).multiplyScalar(ke).floor(),ce.copy(Ce).multiplyScalar(ke).floor(),xe=Pe;if(H!==0&&(k=al),de.bindFramebuffer(P.FRAMEBUFFER,k)&&de.drawBuffers(v,k),de.viewport(K),de.scissor(ce),de.setScissorTest(xe),z){const fe=S.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,fe.__webglTexture,H)}else if(he){const fe=L;for(let Te=0;Te<v.textures.length;Te++){const Ae=S.get(v.textures[Te]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Te,Ae.__webglTexture,H,fe)}}else if(v!==null&&H!==0){const fe=S.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fe.__webglTexture,H)}F=-1},this.readRenderTargetPixels=function(v,L,H,k,z,he,Me,fe=0){if(!(v&&v.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=S.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){de.bindFramebuffer(P.FRAMEBUFFER,Te);try{const Ae=v.textures[fe],Ue=Ae.format,Be=Ae.type;if(v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+fe),!at.textureFormatReadable(Ue)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Be)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-k&&H>=0&&H<=v.height-z&&P.readPixels(L,H,k,z,R.convert(Ue),R.convert(Be),he)}finally{const Ae=U!==null?S.get(U).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(v,L,H,k,z,he,Me,fe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=S.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te)if(L>=0&&L<=v.width-k&&H>=0&&H<=v.height-z){de.bindFramebuffer(P.FRAMEBUFFER,Te);const Ae=v.textures[fe],Ue=Ae.format,Be=Ae.type;if(v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+fe),!at.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ye),P.bufferData(P.PIXEL_PACK_BUFFER,he.byteLength,P.STREAM_READ),P.readPixels(L,H,k,z,R.convert(Ue),R.convert(Be),0);const tt=U!==null?S.get(U).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,tt);const vt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await cl(P,vt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ye),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,he),P.deleteBuffer(ye),P.deleteSync(vt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,H=0){const k=Math.pow(2,-H),z=Math.floor(v.image.width*k),he=Math.floor(v.image.height*k),Me=L!==null?L.x:0,fe=L!==null?L.y:0;g.setTexture2D(v,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,Me,fe,z,he),de.unbindTexture()};const rl=P.createFramebuffer(),sl=P.createFramebuffer();this.copyTextureToTexture=function(v,L,H=null,k=null,z=0,he=0){let Me,fe,Te,Ae,Ue,Be,ye,tt,vt;const mt=v.isCompressedTexture?v.mipmaps[he]:v.image;if(H!==null)Me=H.max.x-H.min.x,fe=H.max.y-H.min.y,Te=H.isBox3?H.max.z-H.min.z:1,Ae=H.min.x,Ue=H.min.y,Be=H.isBox3?H.min.z:0;else{const _t=Math.pow(2,-z);Me=Math.floor(mt.width*_t),fe=Math.floor(mt.height*_t),v.isDataArrayTexture?Te=mt.depth:v.isData3DTexture?Te=Math.floor(mt.depth*_t):Te=1,Ae=0,Ue=0,Be=0}k!==null?(ye=k.x,tt=k.y,vt=k.z):(ye=0,tt=0,vt=0);const nt=R.convert(L.format),Ut=R.convert(L.type);let ve;L.isData3DTexture?(g.setTexture3D(L,0),ve=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(g.setTexture2DArray(L,0),ve=P.TEXTURE_2D_ARRAY):(g.setTexture2D(L,0),ve=P.TEXTURE_2D),de.activeTexture(P.TEXTURE0),de.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),de.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),de.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);const Vt=de.getParameter(P.UNPACK_ROW_LENGTH),Ye=de.getParameter(P.UNPACK_IMAGE_HEIGHT),jt=de.getParameter(P.UNPACK_SKIP_PIXELS),dn=de.getParameter(P.UNPACK_SKIP_ROWS),yn=de.getParameter(P.UNPACK_SKIP_IMAGES);de.pixelStorei(P.UNPACK_ROW_LENGTH,mt.width),de.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt.height),de.pixelStorei(P.UNPACK_SKIP_PIXELS,Ae),de.pixelStorei(P.UNPACK_SKIP_ROWS,Ue),de.pixelStorei(P.UNPACK_SKIP_IMAGES,Be);const $n=v.isDataArrayTexture||v.isData3DTexture,it=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){const _t=S.get(v),wn=S.get(L),rt=S.get(_t.__renderTarget),In=S.get(wn.__renderTarget);de.bindFramebuffer(P.READ_FRAMEBUFFER,rt.__webglFramebuffer),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let Jn=0;Jn<Te;Jn++)$n&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S.get(v).__webglTexture,z,Be+Jn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S.get(L).__webglTexture,he,vt+Jn)),P.blitFramebuffer(Ae,Ue,Me,fe,ye,tt,Me,fe,P.DEPTH_BUFFER_BIT,P.NEAREST);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||S.has(v)){const _t=S.get(v),wn=S.get(L);de.bindFramebuffer(P.READ_FRAMEBUFFER,rl),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,sl);for(let rt=0;rt<Te;rt++)$n?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.__webglTexture,z,Be+rt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_t.__webglTexture,z),it?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wn.__webglTexture,he,vt+rt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wn.__webglTexture,he),z!==0?P.blitFramebuffer(Ae,Ue,Me,fe,ye,tt,Me,fe,P.COLOR_BUFFER_BIT,P.NEAREST):it?P.copyTexSubImage3D(ve,he,ye,tt,vt+rt,Ae,Ue,Me,fe):P.copyTexSubImage2D(ve,he,ye,tt,Ae,Ue,Me,fe);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else it?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(ve,he,ye,tt,vt,Me,fe,Te,nt,Ut,mt.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(ve,he,ye,tt,vt,Me,fe,Te,nt,mt.data):P.texSubImage3D(ve,he,ye,tt,vt,Me,fe,Te,nt,Ut,mt):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,he,ye,tt,Me,fe,nt,Ut,mt.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,he,ye,tt,mt.width,mt.height,nt,mt.data):P.texSubImage2D(P.TEXTURE_2D,he,ye,tt,Me,fe,nt,Ut,mt);de.pixelStorei(P.UNPACK_ROW_LENGTH,Vt),de.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ye),de.pixelStorei(P.UNPACK_SKIP_PIXELS,jt),de.pixelStorei(P.UNPACK_SKIP_ROWS,dn),de.pixelStorei(P.UNPACK_SKIP_IMAGES,yn),he===0&&L.generateMipmaps&&P.generateMipmap(ve),de.unbindTexture()},this.initRenderTarget=function(v){S.get(v).__webglFramebuffer===void 0&&g.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?g.setTextureCube(v,0):v.isData3DTexture?g.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?g.setTexture2DArray(v,0):g.setTexture2D(v,0),de.unbindTexture()},this.resetState=function(){V=0,W=0,U=null,de.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const sm={wastescape:{year:["2025 至今","2025〜現在","2025년~현재","2025 至今","Depuis 2025"],category:["硕士论文项目","修士研究","석사 논문 프로젝트","碩士論文專案","Projet de maîtrise"],caption:["用 Unity 独立开发的挖掘类 Roguelite 游戏。","Unity で個人開発中の採掘ローグライト。","Unity로 혼자 개발 중인 채굴 로그라이트 게임입니다.","用 Unity 獨立開發的挖掘冒險 Roguelite。","Un jeu de fouilles de type roguelite créé en solo avec Unity."],summary:["我正在用 Unity 6.5 独立开发一款 2D 挖掘类 Roguelite 游戏。","Unity 6.5 で 2D 採掘ローグライトを一人で開発しています。","Unity 6.5로 2D 채굴 로그라이트 게임을 혼자 개발하고 있습니다.","我正在用 Unity 6.5 獨立開發一款 2D 挖掘冒險 Roguelite 遊戲。","Je développe en solo un jeu de fouilles en 2D de type roguelite avec Unity 6.5."],detail:["我设计了可复现的地形生成器、网格移动系统和危险物之间的连锁反应，还为玩家挖出的文物做了档案库。","同じ条件で同じ地形を生成する仕組み、マス単位の移動、危険物の連鎖反応を実装しました。発掘した遺物を収める図鑑も作りました。","같은 조건에서 지형을 재현할 수 있는 생성기와 칸 단위 이동 시스템을 만들고, 위험 요소가 연쇄 반응을 일으키도록 설계했습니다. 플레이어가 발굴한 유물을 모아 볼 수 있는 도감도 만들었습니다.","我設計了能重現相同地形的生成器、格狀移動系統和危險物之間的連鎖反應，也為玩家挖出的文物製作了圖鑑。","J’ai conçu un générateur de terrains reproductibles, un système de déplacement sur grille et des réactions en chaîne entre les dangers. J’ai aussi créé un catalogue des artéfacts déterrés."],imageAlt:["挖掘界面中的状态条、工具栏、背包和回收选项","採掘画面のステータスバー、道具、リュックと回収パネル","채굴 화면의 상태 표시줄, 도구 모음, 배낭과 회수 메뉴","挖掘畫面的狀態列、工具列、背包與回收選項","Barre d’état, outils, sac et options de recyclage pendant les fouilles"],tags:[["Unity","C#","程序化生成","HUD 设计"],["Unity","C#","自動生成","HUD デザイン"],["Unity","C#","절차적 생성","HUD 디자인"],["Unity","C#","程序化生成","HUD 設計"],["Unity","C#","Génération procédurale","Interface"]],links:[["在浏览器中试玩（itch.io）","ブラウザで遊ぶ（itch.io）","브라우저에서 플레이하기 (itch.io)","在瀏覽器試玩（itch.io）","Jouer dans le navigateur (itch.io)"]],gallery:[["野外仪表 · HUD","フィールド計器・HUD","탐사 계기판 · HUD","野外探索介面 · HUD","Interface d’exploration"],["背包","リュック","배낭","背包","Sac à dos"],["机器人系统 · HUD","ロボット OS・HUD","로봇 시스템 · HUD","機器人系統 · HUD","Interface du robot"],["展览封面","展示用カバー","전시 포스터","展覽海報","Affiche de l’exposition"]]},"beaver-world":{year:["2026 至今","2026〜現在","2026년~현재","2026 至今","Depuis 2026"],category:["UBC Okanagan · 勤工助学","UBC Okanagan・学内就労","UBC Okanagan · 교내 근로","UBC Okanagan · 校內工讀","UBC Okanagan · Emploi étudiant"],caption:["一款讲述奥肯那根河狸与水资源保护的 3D 游戏。","オカナガンのビーバーと水資源保全を描く 3D ゲーム。","오카나간의 비버와 수자원 보호를 다룬 3D 교육 게임입니다.","一款探討奧肯那根地區河狸與水資源保育的 3D 遊戲。","Un jeu 3D sur les castors et la protection de l’eau dans l’Okanagan."],summary:["我在这款关注奥肯那根地区河狸与水资源保护的 3D 教育游戏中担任技术美术和开发者。","オカナガン地方のビーバーと水資源保全を扱う 3D 教育ゲームに、テクニカルアーティスト兼開発者として参加しました。","오카나간 지역의 비버와 수자원 보호를 다룬 3D 교육 게임에 테크니컬 아티스트 겸 개발자로 참여했습니다.","我在這款以奧肯那根地區河狸與水資源保育為主題的 3D 教育遊戲中，負責技術美術與程式開發。","J’ai travaillé comme artiste technique et développeur sur ce jeu éducatif en 3D consacré aux castors et à la protection de l’eau dans l’Okanagan."],detail:["我制作了一套植被生成工具，按各场景的生态规则，在五个面积各为 4 平方公里的场景中生成树木、灌木和草地。优化后，每帧的三角形数量从 2.55 亿降至约 4000 万，纹理内存从 3.5 GB 降至 1.7 GB。我还制作了山火和灾后植被恢复效果，并设计了主菜单及其实时 3D 背景。","各シーンの生態条件に合わせ、樹木や低木、草を自動配置するツールを開発しました。対象は各 4 km² の 5 シーンです。1 フレームの三角形数を 2 億 5500 万から約 4000 万に、テクスチャメモリを 3.5 GB から 1.7 GB に削減しました。山火事と植生の回復を表現し、メインメニューとリアルタイム 3D 背景も制作しました。","각각 4km²에 달하는 다섯 개의 장면에 나무와 관목, 풀을 자동으로 배치하는 도구를 만들었습니다. 장면마다 다른 생태 조건을 반영했습니다. 최적화를 통해 프레임당 삼각형 수를 2억 5,500만 개에서 약 4,000만 개로, 텍스처 메모리 사용량을 3.5GB에서 1.7GB로 줄였습니다. 산불과 그 이후 식생이 회복되는 과정도 구현했습니다. 메인 메뉴와 실시간 3D 배경을 디자인했습니다.","我製作了一套植被生成工具，依照各地的生態條件，在五個各占 4 平方公里的場景中配置樹木、灌木與草地。經過效能最佳化，每幀的三角形數量從 2.55 億降到約 4,000 萬，貼圖記憶體用量從 3.5 GB 降到 1.7 GB。我也製作了森林野火與災後植被復育的效果，並設計主選單和即時算繪的 3D 背景。","J’ai créé un outil qui répartit les arbres, les arbustes et les herbes selon les conditions écologiques de cinq scènes de 4 km² chacune. Mes optimisations ont ramené le nombre de triangles par image de 255 à environ 40 millions et la mémoire des textures de 3,5 à 1,7 Go. J’ai aussi créé les effets de feu de forêt et de repousse, puis conçu le menu principal et son décor 3D en temps réel."],tags:[["Unity HDRP","程序化生成","性能优化"],["Unity HDRP","自動生成","最適化"],["Unity HDRP","절차적 생성","성능 최적화"],["Unity HDRP","程序化生成","效能最佳化"],["Unity HDRP","Génération procédurale","Optimisation"]],imageAlt:["夕阳下的河岸和实时渲染的 Beaver World 主菜单","夕暮れの川辺をリアルタイムで描画する Beaver World のメインメニュー","해 질 무렵의 강변을 실시간으로 렌더링한 Beaver World 메인 메뉴","夕陽下的河岸與即時算繪的 Beaver World 主選單","Menu de Beaver World sur une rive au coucher du soleil, rendu en temps réel"],links:[["项目网站","プロジェクトサイト","프로젝트 웹사이트","專案網站","Site du projet"]],gallery:[["主菜单","メインメニュー","메인 메뉴","主選單","Menu principal"],["过火后的森林","焼け跡の森","산불이 지나간 숲","野火過後的森林","Forêt après le feu"],["01   烧焦的河岸","01   焼けた川岸","01   불에 탄 강변","01   焦黑的河岸","01   Rive calcinée"],["02   新芽初生","02   芽吹き","02   돋아나는 새싹","02   新芽萌發","02   Premières pousses"],["03   灌木回归","03   低木の再生","03   다시 자란 관목","03   灌木重生","03   Retour des arbustes"],["04   湿地","04   湿地","04   습지","04   濕地","04   Milieu humide"],["四个阶段对比","4 段階の比較","네 단계 비교","四個階段的比較","Comparaison des quatre étapes"]]},"destination-imagination":{caption:["VR 游乐体验，虚拟驾驶舱与实体布景一一对应。","実物のセットと仮想の操縦席を重ねた VR ライド。","실제 세트와 가상 조종석을 맞춰 만든 VR 놀이기구입니다.","虛擬駕駛艙和實體布景相互對應的 VR 乘坐體驗。","Une attraction en RV où le cockpit virtuel reproduit le décor réel."],summary:["这是学生团队为 2018 年 SCAD Day 展览用虚幻引擎开发的 VR 游乐体验。","2018 年の SCAD Day に向け、学生チームで Unreal Engine を使って制作した VR ライドです。","2018년 SCAD Day 전시를 위해 학생 팀이 Unreal Engine으로 제작한 VR 놀이기구입니다.","這是學生團隊為 2018 年 SCAD Day 展覽，以 Unreal Engine 開發的 VR 乘坐體驗。","Notre équipe étudiante a créé cette attraction en réalité virtuelle avec Unreal Engine pour le salon SCAD Day de 2018."],detail:["作为场景美术，我按照舞台美术团队搭建的实体布景，在 VR 中还原了飞船驾驶舱。","背景アーティストとして、美術チームが組んだ実物のセットに合わせ、宇宙船の操縦席を VR 空間に再現しました。","배경 아티스트로 참여해 무대 미술팀이 만든 실제 세트에 맞춰 우주선 조종석을 VR 공간에 재현했습니다.","我負責場景美術，依照舞台美術團隊搭建的實體布景，在虛擬實境中重現太空船的駕駛艙。","Comme artiste d’environnement, j’ai recréé en réalité virtuelle le cockpit du vaisseau à partir du décor construit par l’équipe de scénographie."],imageAlt:["2018 年 SCAD Day 展览现场的 VR 体验","SCAD Day 2018 での VR ライドの実演","2018년 SCAD Day에서 진행한 VR 체험","2018 年 SCAD Day 展覽現場的 VR 體驗","Démonstration en réalité virtuelle au salon SCAD Day de 2018"],tags:[["Unreal Engine","VR","场景美术"],["Unreal Engine","VR","背景美術"],["Unreal Engine","VR","배경 아트"],["Unreal Engine","VR","場景美術"],["Unreal Engine","RV","Décors"]],links:[["虚幻引擎专题报道","Unreal Engine 特集記事","Unreal Engine 특집 기사","Unreal Engine 專題報導","Article d’Unreal Engine"],["观看视频（YouTube）","動画を見る（YouTube）","영상 보기 (YouTube)","觀看影片（YouTube）","Voir la vidéo (YouTube)"]],gallery:[["舞台实景","舞台セット","무대 세트","舞台布景","Décor sur scène"],["舞台上的演员","舞台上の出演者","무대 위의 배우","舞台上的演員","Interprètes sur scène"],["舞台灯光","舞台照明","무대 조명","舞台燈光","Éclairage de scène"],["展览入口","展示入口","전시장 입구","展場入口","Entrée du salon"],["头显内画面","ヘッドセット内の映像","헤드셋 속 화면","頭戴式顯示器中的畫面","Vue dans le casque"]]},"material-transition-study":{title:["材质过渡研究","マテリアル遷移の研究","재질 전환 연구","材質轉換研究","Transition de matériaux"],caption:["实时着色器逐渐显露锈层下的金属表面。","さびの下の金属が現れるリアルタイムシェーダー。","녹 아래의 금속이 서서히 드러나는 실시간 셰이더입니다.","即時著色器逐漸顯露鏽層下的金屬表面。","Un nuanceur révèle peu à peu le métal sous la rouille."],summary:["这款实时材质能让锈蚀的金属表面逐渐恢复如新。","さびた金属が徐々に新品へ変わるリアルタイムマテリアルです。","녹슨 금속이 새것처럼 변하는 과정을 실시간으로 보여 주는 머티리얼입니다.","這款即時材質能讓鏽蝕的金屬表面逐漸恢復如新。","Ce matériau en temps réel redonne progressivement à une surface rouillée l’aspect du métal neuf."],detail:["我在虚幻引擎 4 中制作了程序化遮罩，用它控制材质变化时哪些区域先褪去铁锈，露出下方的金属。","Unreal Engine 4 でプロシージャルマスクを作り、さびが落ちて金属が現れる範囲を制御しました。","Unreal Engine 4에서 절차적 마스크를 만들고 금속 표면의 어느 부분부터 녹이 사라지는지 조절했습니다.","我在 Unreal Engine 4 裡製作了程序化遮罩，控制材質轉換時哪些區域會先褪去鐵鏽，露出底下的金屬。","Dans Unreal Engine 4, j’ai créé un masque procédural pour déterminer où la rouille disparaît en premier et laisse voir le métal pendant la transition."],imageAlt:["虚幻引擎中的材质过渡节点图","Unreal Engine のマテリアル遷移グラフ","Unreal Engine의 재질 전환 노드 그래프","Unreal Engine 中的材質轉換節點圖","Graphe de transition des matériaux dans Unreal Engine"],tags:[["材质","视觉特效"],["マテリアル","視覚効果"],["머티리얼","시각 효과"],["材質","視覺特效"],["Matériaux","Effets visuels"]],links:[["观看视频（YouTube）","動画を見る（YouTube）","영상 보기 (YouTube)","觀看影片（YouTube）","Voir la vidéo (YouTube)"]],gallery:[["模型对照图","モデル比較","모델 비교","模型對照圖","Comparaison des modèles"],["锈蚀","さび","녹슨 상태","鏽蝕","Rouillé"],["过渡中","変化の途中","전환 중","轉換中","Transition"],["崭新","新品","새것","嶄新","Neuf"],["材质节点图","マテリアルグラフ","머티리얼 노드 그래프","材質節點圖","Graphe du matériau"],["场景","シーン","장면","場景","Scène"]]}},Rs={"Design studies":["设计探索","デザインの検討","디자인 탐구","設計探索","Études de conception"],"After the wildfire":["山火过后","山火事のあと","산불이 지나간 뒤","野火過後","Après le feu de forêt"],"Vegetation and performance":["植被生成与性能优化","植生の生成と最適化","식생 생성과 성능 최적화","植被生成與效能最佳化","Végétation et performance"],"Surface study":["表面材质研究","表面の研究","표면 재질 연구","表面材質研究","Étude de surface"],"Live show":["现场演出","実演","현장 공연","現場演出","Spectacle sur scène"]},Lo=n=>Rs[n]?Ti(n,...Rs[n]):n;function qa(n){const e=sm[n.id];if(Mt==="en"||!e)return n;const t={...n};for(const[i,a]of Object.entries(e))i==="links"||i==="gallery"||(t[i]=Ti(n[i],...a));return e.year&&(t.subtitle=t.category+" · "+t.year),t.links=n.links.map((i,a)=>({...i,label:e.links[a]?Ti(i.label,...e.links[a]):i.label})),t.gallery=n.gallery.map((i,a)=>({...i,caption:e.gallery[a]?Ti(i.caption,...e.gallery[a]):i.caption})),n.video&&(t.video={...n.video,ariaLabel:t.imageAlt}),t}function Uo(n,e){return{preprinted:e!=="en"&&n!=="research",sticker:"textures/labels/"+(e==="en"?"":e+"/")+n+".svg"}}function om({works:n=[],publications:e=[]}={}){const t=[{id:"about",code:"SUN-01",title:"BIO",subtitle:"UBC Okanagan · MA IGS",category:"CORE",group:"core",year:"2026",accentColor:"#5B4FE8",shellTint:"#50525a",badge:"BIO",route:"#about",targetSection:"about",summary:"Zhehao Sun — Game Designer & HCI Researcher, supervised by Dr. Megan Smith."},{id:"research",code:"SUN-02",title:"RESEARCH",subtitle:`${e.length} Papers · 2026 DOI`,category:"CORE",group:"core",year:"2026",accentColor:"#1E6FE6",shellTint:"#184596",translucency:.77,badge:`${e.length} DOI`,route:"#research",targetSection:"research",summary:`Complete index of ${e.length} peer-reviewed 2026 publications with verified DOI links.`},{id:"cv",code:"SUN-03",title:"CV",subtitle:"CV · PDF · Contact",category:"CORE",group:"core",year:"2026",accentColor:"#0F8B78",shellTint:"#08794c",translucency:.82,badge:"PDF",route:"#cv",targetSection:"cv",summary:"Embedded CV preview, direct PDF download, and verified academic links."},{id:"works",code:"SUN-04",title:"WORKS",subtitle:`${n.length} Projects · Drawer`,category:"CORE",group:"core",year:"2018–26",accentColor:"#D96B27",shellTint:"#c53922",translucency:.45,badge:`${n.length} PRJ`,route:"#works",targetSection:"works",summary:`Extensible project shelf (${n.length} works). Projects populate the Works selector.`}],[i,a,r,s]=t,o={id:"contact",title:"CONTACT",badge:"MAIL",subtitle:"Contact & Profiles",category:"CORE",group:"core",year:"2026",accentColor:"#ffbb16",shellTint:"#50525a",route:"#contact",targetSection:"contact"};return[{...i,title:"ABOUT"},a,s,r,o].map((l,c)=>({...l,code:"SUN-0"+(c+1),title:Mt==="en"?l.title:ho(l.id),...Uo(l.id,Mt),subtitle:Ti(l.subtitle,"掌机作品集","ポートフォリオ","포트폴리오","掌機作品集","Portfolio")}))}const Dt={source:"fallback-default",boot:{staticNoiseMs:650,logoDropMs:1150,holdLogoMs:1100,zoomIntoScreenMs:750,durationMs:3650,dropDurationMs:1150,holdMs:1100,zoomDurationMs:750,wordmark:"ZhehaoSun",subtitle:"GAME DESIGN",easing:"cubic-bezier(0.22, 1, 0.36, 1)"},rackSpring:{stiffness:340,damping:22,mass:1,overshoot:.097,settleMs:364},stagger:{neighborDelayMs:33,neighborShiftX:.08,maxAffectedNeighbors:3},hover:{pullOutZ:.26,liftY:.14,tiltXDeg:-6.5,scale:1.06},shelfHover:{focusScale:1.82,pullOutZ:.62,pullOutY:-.22,consoleTiltForwardDeg:54,consoleTiltMs:420,staggerMs:33},cartridgeInsert:{detachAndFlip180Ms:340,dropIntoSlotMs:390,seatSnapMs:120,tiltUprightMs:240,screenBootFlashMs:140,zoomToReadingMs:460,totalDurationMs:1690},transitionShutter220:{durationMs:205,scanlineIntensity:.42,rgbOffsetPx:2.5,sparkCount:64},transitionEject850:{durationMs:850,pullBackMs:220,insertMs:380,flashZoomMs:250},zzzArchiveFilter:{accentYellow:"#E8F700",backgroundDim:.34,scanlinePitchPx:3,scanlineOpacity:.06,grainOpacity:.04,unselectedDim:.42},scanline:{opacity:.04,pitchPx:3},chromaticAberration:{maxOffsetPx:2.5,peakAt:.35},palette:{shellGlacier:"#9CA3C4",shellWarmGrey:"#C9C4B8",accentAmber:"#F5B82E",accentYellow:"#E8F700",accentCyan:"#38BDF8",accentLime:"#A7E82B",paperBg:"#F4F5F8",paperInk:"#111622"},audioBootNotes:[{note:"C6",freqHz:1048.58,startMs:0,durationMs:70,gain:.16,wave:"square"},{note:"C7",freqHz:2080.51,startMs:70,durationMs:703,gain:.12,wave:"square"}]};function qt(n,e){return{...n,...e&&typeof e=="object"?e:{}}}async function lm(){try{const n=await fetch("./data/motion-spec.json",{cache:"no-store"});if(!n.ok)return Dt;const e=await n.json();return!e||typeof e!="object"?Dt:{...Dt,...e,source:"data/motion-spec.json",boot:qt(Dt.boot,e.boot),rackSpring:qt(Dt.rackSpring,e.rackSpring),stagger:qt(Dt.stagger,e.stagger),hover:qt(Dt.hover,e.hover),shelfHover:qt(Dt.shelfHover,e.shelfHover),cartridgeInsert:qt(Dt.cartridgeInsert,e.cartridgeInsert),transitionShutter220:qt(Dt.transitionShutter220,e.transitionShutter220),transitionEject850:qt(Dt.transitionEject850,e.transitionEject850),zzzArchiveFilter:qt(Dt.zzzArchiveFilter,e.zzzArchiveFilter),scanline:qt(Dt.scanline,e.scanline),chromaticAberration:qt(Dt.chromaticAberration,e.chromaticAberration),palette:qt(Dt.palette,e.palette),audioBootNotes:Array.isArray(e.audioBootNotes)&&e.audioBootNotes.length?e.audioBootNotes:Dt.audioBootNotes}}catch{return Dt}}var cm={en:{male:"not-again",female:"not-again-female"},zh:{male:"not-again-zh",female:"not-again-zh-female"},ja:{male:"not-again-ja",female:"not-again-ja-female"},ko:{male:"not-again-ko",female:"not-again-ko-female"},fr:{male:"not-again-fr",female:"not-again-fr-female"},"zh-hant":{male:"not-again-zh-hant",female:"not-again-zh-hant-female"}};class dm{constructor(e=null,t="male",i="en"){this.enabled=!1,this.ctx=null,this.masterGain=null,this.motionSpec=e,this.lastHoverAt=0,this.mechanical=null,this.samples=new Map,this.loading=new Map,this.previewId=0,this.setVoice(t,i)}setMotionSpec(e){this.motionSpec=e}setEnabled(e){return this.enabled=!!e,this.enabled?(this._ensureContext(),navigator.userActivation?.hasBeenActive&&this.unlock()):(this.previewId++,this.mechanical?.stop()),this.masterGain&&this.masterGain.gain.setTargetAtTime(this.enabled?.14:0,this.ctx.currentTime,.006),this.enabled}unlock(){if(!this.enabled)return;const e=this._ensureContext();e&&(e.state==="suspended"&&e.resume().catch(()=>{}),this._loadSample("cartridge"))}setVoice(e,t){this.cancelVoicePreview();const i=e==="female";this.breathSample=i?"breath":"breath-male",this.lineSample=cm[t]?.[i?"female":"male"]}async previewVoice(){if(!this.enabled)return;const e=++this.previewId,t=()=>e===this.previewId&&this.enabled&&this.ctx?.state==="running";if(await this.prepareRepair(),!t())return;const i=()=>{t()&&this._playSample(this.breathSample)};this._playSample(this.lineSample)?this.mechanical.addEventListener("ended",i,{once:!0}):i()}cancelVoicePreview(){this.previewId++,this.stopSample(this.lineSample),this.stopSample(this.breathSample)}prepareRepair(){return Promise.all([this.lineSample&&this._loadSample(this.lineSample),this._loadSample(this.breathSample)])}_loadSample(e){const{ctx:t,samples:i,loading:a}=this;if(!this.enabled||!t||i.has(e))return;if(a.has(e))return a.get(e);const r=fetch(`./audio/${e}.wav`).then(s=>{if(!s.ok)throw new Error(`Missing ${e} sample`);return s.arrayBuffer()}).then(s=>t.decodeAudioData(s)).then(s=>i.set(e,s)).catch(()=>{}).finally(()=>a.delete(e));return a.set(e,r),r}stopSample(e){this.mechanical&&this.mechanical.buffer===this.samples.get(e)&&this.mechanical.stop()}_ensureContext(){if(this.ctx)return this.ctx;const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;try{return this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.14,this.masterGain.connect(this.ctx.destination),this.ctx}catch{return null}}_tone({freqHz:e=440,endFreqHz:t=null,startOffsetSec:i=0,durationSec:a=.08,gain:r=.14,wave:s="square"}){const o=this._ensureContext();if(!o||!this.masterGain)return;const l=o.currentTime+Math.max(0,i),c=o.createOscillator(),h=o.createGain();c.type=s,c.frequency.setValueAtTime(e,l),t&&t>0&&c.frequency.exponentialRampToValueAtTime(t,l+a),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(r,l+.006),h.gain.exponentialRampToValueAtTime(1e-4,l+a),c.connect(h),h.connect(this.masterGain),c.start(l),c.stop(l+a+.02)}_noiseBurst({startOffsetSec:e=0,durationSec:t=.09,gain:i=.05,filterFreqHz:a=1800}){const r=this._ensureContext();if(!r||!this.masterGain)return;const s=Math.max(128,Math.floor(r.sampleRate*t)),o=r.createBuffer(1,s,r.sampleRate),l=o.getChannelData(0);for(let p=0;p<s;p+=1)l[p]=(Math.random()*2-1)*(1-p/s);const c=r.createBufferSource();c.buffer=o;const h=r.createBiquadFilter();h.type="bandpass",h.frequency.value=a,h.Q.value=1.4;const f=r.createGain(),d=r.currentTime+Math.max(0,e);f.gain.setValueAtTime(i,d),f.gain.exponentialRampToValueAtTime(1e-4,d+t),c.connect(h),h.connect(f),f.connect(this.masterGain),c.start(d),c.stop(d+t+.02)}_playSample(e,t=0,i,a=1){const r=this.samples.get(e);if(!r)return!1;this.mechanical?.stop();const s=this.ctx.createBufferSource(),o=this.ctx.createGain();return this.mechanical=s,s.buffer=r,o.gain.value=a,s.connect(o),o.connect(this.masterGain),s.onended=()=>{this.mechanical===s&&(this.mechanical=null)},s.start(0,t,i??r.duration),!0}play(e,t){const i=this.ctx;if(!(!this.enabled||!i||i.state!=="running")){if(e==="secret"||e.startsWith("star-")){(e==="secret"?[392,523.25,659.25,1046.5]:e==="star-5"?[1174.66,987.77,1174.66,1567.98,2093]:[[523.25,659.25,783.99,987.77,1174.66][Number(e.slice(-1))-1]]).forEach((s,o)=>{this._tone({freqHz:s,wave:"triangle",gain:.23,durationSec:.46,startOffsetSec:o*.098}),this._tone({freqHz:s*2.002,wave:"sine",gain:.053,durationSec:.23,startOffsetSec:o*.098})});return}switch(e){case"static":{this._noiseBurst({durationSec:.14,gain:.045,filterFreqHz:2200});break}case"boot":case"logo":{const a=e==="logo"?.24*(t??825)/825:1;if(i.state==="suspended")break;[698,880,1047,698,880,1047,466].forEach((r,s)=>{const o=s*.049*a,l=(s===6?2.1:.69)*a;this._tone({freqHz:r,startOffsetSec:o,durationSec:l,gain:.27,wave:"triangle"}),this._tone({freqHz:r*2.002,startOffsetSec:o,durationSec:l*.71,gain:.062,wave:"sine"})});break}case"confirm":if(i.state==="running")for(const[a,r]of[[2093,.29],[4186,.082],[6278,.023]])this._tone({freqHz:a,gain:r,durationSec:1.45,wave:"sine"});break;case"not-again":return this._playSample(this.lineSample)?this.samples.get(this.lineSample).duration*1e3:0;case"breath":if(this._playSample(this.breathSample))break;this._noiseBurst({durationSec:.42,gain:.115,filterFreqHz:1350});break;case"hover":{const a=performance.now();if(a-this.lastHoverAt<55)return;this.lastHoverAt=a,this._noiseBurst({durationSec:.022,gain:.04,filterFreqHz:3200}),this._tone({freqHz:720,endFreqHz:980,durationSec:.03,gain:.065,wave:"triangle"});break}case"select":{this._tone({freqHz:340,endFreqHz:620,durationSec:.075,gain:.09,wave:"triangle"}),this._noiseBurst({startOffsetSec:.02,durationSec:.04,gain:.03,filterFreqHz:1500});break}case"slide":{this._playSample("cartridge",0,.25,.59)||this._noiseBurst({durationSec:.11,gain:.07,filterFreqHz:1300});break}case"insert":{if(this._playSample("cartridge",.25,.25,.98))break;this._noiseBurst({durationSec:.055,gain:.05,filterFreqHz:950}),this._tone({freqHz:220,endFreqHz:110,startOffsetSec:.04,durationSec:.05,gain:.14,wave:"square"});break}case"seat":case"latch":{this._noiseBurst({durationSec:.035,gain:.09,filterFreqHz:1400}),this._tone({freqHz:160,endFreqHz:72,durationSec:.055,gain:.19,wave:"square"}),this._tone({freqHz:1320,endFreqHz:1760,startOffsetSec:.045,durationSec:.045,gain:.07,wave:"triangle"});break}case"eject":case"browse":{if(e==="eject"&&this._playSample("cartridge",.5,.56,.93))break;this._tone({freqHz:240,endFreqHz:520,durationSec:.065,gain:.09,wave:"triangle"}),this._noiseBurst({durationSec:.03,gain:.04,filterFreqHz:2400});break}case"shutter":{this._tone({freqHz:1240,endFreqHz:310,durationSec:.048,gain:.12,wave:"sawtooth"}),this._tone({freqHz:880,endFreqHz:1320,startOffsetSec:.05,durationSec:.055,gain:.08,wave:"triangle"});break}case"page":case"open":{this._tone({freqHz:880,endFreqHz:1318.5,durationSec:.055,gain:.1,wave:"triangle"});break}case"back":case"return":{this._tone({freqHz:587.33,endFreqHz:392,durationSec:.075,gain:.1,wave:"triangle"});break}case"toggle":case"switch":{this._tone({freqHz:760,durationSec:.032,gain:.07,wave:"square"});break}}}}dispose(){this.previewId++,this.ctx&&(this.samples=new Map,this.mechanical=null,this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null)}}function ct(n,e="",t=!1,i=null){if(!n?.src)return"";const a=i?.caption||n.caption,r=Mt!=="en"&&a&&e!=="Live show"?a:Lo(e||n.caption||"Image");return`<figure class="work-figure">
    <button type="button" class="frame" ${i?.src?`data-original="${Ot(Ei(i.src))}"`:""} data-frame="${Ot(r)}" aria-label="${Ot(xt("Enlarge {0}",r))}">
      <img src="${Ot(Ei(n.src))}" alt="${Ot(n.caption||r)}" loading="${t?"eager":"lazy"}" decoding="async">
    </button>
    <figcaption>${Ot(r)}</figcaption>
  </figure>`}const ti=n=>`<h2 class="chapter">${Ot(Lo(n))}</h2>`,Mn=(n,e="")=>`<div class="work-gallery-grid ${e}">${n.join("")}</div>`;function um(n,e,t,i){const{gallery:a=[],summary:r="",detail:s=""}=n,o={src:n.image||n.landscape,caption:n.imageAlt||n.title},l=`<div class="work-copy">
    <p class="summary">${Ot(r)}</p>
    ${i?`<p class="tag-row">${i}</p>`:""}
    ${t?`<div class="cta-row">${t}</div>`:""}
  </div>`,c=s&&s!==r?`<p class="explanation">${Ot(s)}</p>`:"";switch(n.id){case"wastescape":return`<div class="work-lead">
          ${ct(o,"Field Instrument · HUD",!0,a[0])}
          <div>${l}${c}</div>
        </div>
        ${ti("Design studies")}
        ${Mn([ct(a[2],"Robot OS · HUD"),ct(a[1],"Backpack"),ct(a[3],"Exhibition cover")],"studies")}`;case"beaver-world":return`<div class="work-lead">
          <div class="work-media">${e}</div>${l}
        </div>
        ${ti("After the wildfire")}
        ${Mn([ct(a[2],"01   Burned riverbank"),ct(a[3],"02   First regrowth"),ct(a[4],"03   Shrubs return"),ct(a[5],"04   Wetland")],"cycles")}
        ${ti("Vegetation and performance")}${c}
        ${Mn([ct(a[1],"Burnt forest"),ct(a[6],"All four cycles")])}
        ${ct(a[0],"Main menu")}`;case"destination-imagination":return`${Mn([ct(a[0],"On stage",!0),ct(a[4],"In the headset",!0)],"paired")}
        <div class="work-notes">${l}${c}</div>
        ${ti("SCAD Day 2018")}
        ${Mn([ct(a[3],"Exhibition entrance"),ct(a[1],"Performer on stage")])}
        ${Mn([ct(a[2],"Stage lighting"),ct(o,"Live show")],"inventory")}`;case"material-transition-study":return`${Mn([ct(a[1],"Rusted",!0),ct(a[2],"Transition",!0),ct(a[3],"New",!0)],"states")}
        <div class="work-notes">${l}${c}</div>
        ${ti("Surface study")}${Mn([ct(a[0],"Model sheet"),ct(a[5],"Scene")])}
        ${ti("Unreal Engine 4")}${ct(a[4],"Material graph")}`;default:return`<div class="work-lead"><div>${e||ct(o,n.title,!0)}</div>
        <div>${l}${c}</div></div>${Mn(a.map(h=>ct(h)))}`}}function fm(n,e){const t=[...e.querySelectorAll("[data-frame]")];if(!t.length)return null;const i=document.createElement("div");i.className="frame-viewer",i.hidden=!0,i.innerHTML=`<div class="viewer-stage"><button type="button" class="magnify" aria-label="${xt("Zoom in")}"><img alt=""></button></div>
    <div class="viewer-controls">
      <button class="previous" type="button" aria-label="${xt("Previous image")}"></button>
      <span aria-live="polite"></span>
      <button class="next" type="button" aria-label="${xt("Next image")}"></button>
      <button class="leave" type="button"><i>B</i> <span>${xt("Back")}</span></button>
    </div>`,e.append(i);const[a,r]=e.children,s=i.querySelector(".viewer-stage"),o=i.querySelector(".magnify"),l=o.querySelector("img");let c,h,f;function d(E){s.classList.toggle("zoomed",E),o.setAttribute("aria-label",xt(E?"Zoom out":"Zoom in")),s.scrollLeft=(s.scrollWidth-s.clientWidth)/2,s.scrollTop=(s.scrollHeight-s.clientHeight)/2}function p(E){if(i.hidden)return;c=(E+t.length)%t.length;const u=t[c],m=u.querySelector("img");l.src=u.dataset.original||m.src,l.alt=m.alt,i.querySelector("span").textContent=`${c+1} / ${t.length}   ${u.dataset.frame}`,d(!1),o.focus({preventScroll:!0})}function _(){i.hidden=!0,a.hidden=r.hidden=!1,n.scrollTop=f,h.focus({preventScroll:!0})}return t.forEach((E,u)=>{E.onclick=()=>{h=E,f=n.scrollTop,r.querySelector("video")?.pause(),a.hidden=r.hidden=!0,i.hidden=!1,n.scrollTop=0,p(u)}}),i.querySelector(".previous").onclick=()=>p(c-1),i.querySelector(".next").onclick=()=>p(c+1),i.querySelector(".leave").onclick=_,o.onclick=()=>d(!s.classList.contains("zoomed")),l.onload=()=>{i.hidden||d(s.classList.contains("zoomed"))},E=>{if(i.hidden)return!1;if(E==="BtnB")_();else if(E==="BtnA")o.click();else if(E==="Right"||E==="Left")p(c+(E==="Right"?1:-1));else if(E==="Down"||E==="Up")s.scrollBy({top:(E==="Down"?1:-1)*s.clientHeight*.5});else return!1;return!0}}class hm{constructor(e,t,{reducedMotion:i=!1,onClose:a}={}){this.dialog=e,this.shell=t,this.reducedMotion=i,this.onClose=a,this.currentWorkId=null,this.dialog.addEventListener("close",()=>{if(this.dialog.open)return;this._pauseAndClearMedia(),this.dialog.returnValue="";const r=this.currentWorkId;this.currentWorkId=null,this.onClose?.(r)})}setReducedMotion(e){this.reducedMotion=!!e}_pauseAndClearMedia(){this.viewer=null;const e=this.shell.querySelector("video");e&&(e.pause(),e.removeAttribute("src"),e.replaceChildren(),e.load()),this.shell.innerHTML=""}open(e,t=[]){if(!e)return;this._pauseAndClearMedia(),this.currentWorkId=e.id,this.dialog.scrollTop=0;const i=(e.tags||[]).map(c=>`<span>${Ot(c)}</span>`).join(" · "),a=t.map((c,h)=>c.workId===e.id?`<a class="btn-primary" href="#paper/${h}" data-related title="${Ot(c.title)}">${xt("Related paper")}</a>`:"").join(""),r=(e.links||[]).map(c=>`
        <a class="btn-primary" href="${Ei(c.href)}" target="_blank" rel="noopener">
          ${Ot(c.label)}
        </a>
      `).join("")+a,s=e.video?`<div class="work-video-wrap">
      <video controls muted playsinline loop preload="metadata" class="picked"
        width="${Number(e.video.width||1280)}" height="${Number(e.video.height||720)}"
        aria-label="${Ot(e.video.ariaLabel||e.title)}"
        poster="${Ei(e.video.poster||e.image||"")}"
        src="${Ei(e.video.src)}"></video></div>`:"";this.shell.dataset.project=e.id,this.shell.style.setProperty("--work-accent",e.accentColor||"#4c3fd4"),this.shell.innerHTML=`
      <div class="work-dialog-header">
        <div>
          <p class="section-eyebrow">${Ot(e.subtitle||e.category||"Selected Work")}</p>
          <h1 id="work-dialog-title" tabindex="-1">${Ot(e.title)}</h1>
        </div>
        ${xc()}
        <form method="dialog">
          <button type="submit" value="close" class="reader-close-btn" autofocus aria-label="${Ot(xt("Close {0} details",e.title))}">
            <i>B</i> <span>${xt("Back")}</span>
          </button>
        </form>
      </div>
      <div class="work-dialog-body">
        ${um(e,s,r,i)}
      </div>
    `,this.viewer=fm(this.dialog,this.shell);const o=this.shell.querySelectorAll(".frame,video,.btn-primary");for(const c of o)c.addEventListener("focus",()=>{for(const h of o)h.classList.toggle("picked",h===c)});if(!this.dialog.open){this.dialog.show(),this.dialog.scrollTop=0;const c=this.shell.querySelector(".frame,video,.btn-primary");(c?.matches("video")?this.shell.querySelector("h1"):c)?.focus({preventScroll:!0})}const l=this.shell.querySelector("video");l&&!this.reducedMotion&&(l.muted=!0,l.play().catch(()=>{}))}close(){this.dialog.open&&this.dialog.close()}}const _a="UUDDLRLRBABA",pm={Up:"U",Down:"D",Left:"L",Right:"R",BtnB:"B",BtnA:"A"},Ns=7e3;function mm({host:n,control:e,announce:t,audio:i,state:a}){const r=n.querySelector(".reader-surface");let s="",o=0,l=null;function c(){if(s="",!l)return;const{panel:d,game:p,focus:_}=l;l=null,p?.stop(),d.remove(),r.inert=!1,_?.isConnected&&_.focus({preventScroll:!0})}async function h(){const d=document.createElement("section");d.id="star-ferry",d.setAttribute("aria-label",xt("Star Ferry")),d.tabIndex=-1;const p=l={panel:d,focus:document.activeElement};i.play("secret");try{const{startFerry:_}=await Ws(async()=>{const{startFerry:E}=await import("./starFerry-Kmqv8A21.js");return{startFerry:E}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);if(p!==l)return;r.inert=!0,n.append(d),p.game=_({panel:d,control:e,state:a,audio:i,announce:t}),d.focus({preventScroll:!0})}catch(_){if(p!==l)return;r.inert=!0,d.className="game ferry-error",d.innerHTML=`<p>${xt("Star Ferry couldn’t load.")}</p>
        <div class="commands"><button data-key="BtnA"><i>A</i><span>${xt("Reload page")}</span></button>
        <button data-key="BtnB"><i>B</i><span>${xt("Back")}</span></button></div>`,p.failed=!0;for(const E of d.querySelectorAll("button"))E.onclick=()=>e(E.dataset.key);n.append(d),d.focus({preventScroll:!0}),t(xt("Unable to load Star Ferry. A reloads the page, B returns to the menu.")),console.error(_)}}function f(d,p=!1){if(l)return d==="BtnB"||d==="BtnSelect"?(c(),i.play("return"),t(xt("Back to main menu."))):l.failed&&d==="BtnA"&&!p?location.reload():l.game?.press(d),!0;if(p)return!1;const _=performance.now();for(_-o>Ns&&(s=""),o=_,s+=pm[d]||"-";!_a.startsWith(s);)s=s.slice(1);return s===_a?(s="",h(),!0):s.length>=9?(i.play("hover"),!0):!1}return{press:f,reset:c,get active(){return!!l},get expectsA(){return _a[s.length]==="A"&&performance.now()-o<=Ns}}}function gm({select:n,play:e,onExpand:t,preview:i,pressButton:a}){const r=document.createElement("div");r.id="language-rack",r.innerHTML=`
    <button type="button" class="handle" aria-expanded="false" aria-controls="language-tray">
      ${Sc("language")}
      <svg class="engraving" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/>
        <path d="M2 12h20M4 6.4Q12 9 20 6.4M4 17.6Q12 15 20 17.6"/>
      </svg>
      <span aria-hidden="true" translate="no"></span>
    </button>
    <div id="language-tray" role="group" translate="no" inert>
      ${Object.entries(ts).map(([b,y])=>`<button type="button" data-locale="${b}" lang="${Ca(b)}">${y}</button>`).join("")}
    </div>`;const s=document.getElementById("stage-canvas");s.after(r);const o=r.querySelector(".handle"),l=r.querySelector("#language-tray"),c=o.querySelector("span"),h=[...l.children],f=()=>h.find(b=>b.dataset.locale===Mt);let d,p,_,E=!1,u=null;function m(){const b=Da(),y=b===null;if(_!==y&&(A(),_=y,r.classList.toggle("dropdown",_),_&&r.removeAttribute("style")),_)return;const{right:O,size:V,top:W,tray:U}=b;r.style.right=O+"px",r.style.top=W+"px",r.style.setProperty("--dial",V+"px"),r.style.setProperty("--tray",U+"px")}function T(b){c.lang=Ca(b),c.textContent=Tc[b]}function w(){const b=xt("Language")+" · "+ts[Mt];o.title=b,o.setAttribute("aria-label",b),T(Mt),l.setAttribute("aria-label",xt("Language"));for(const y of h)y.setAttribute("aria-pressed",String(y.dataset.locale===Mt))}function I(b){if(b===u)return;u?.classList.remove("under"),u=b,b?.classList.add("under");const y=b?.dataset.locale;T(y||Mt),i(y===Mt?null:y||null),b&&y!==Mt&&e("hover")}function D(){!l.inert||o.disabled||(o.setAttribute("aria-expanded","true"),l.inert=!1,t(!0),e("hover"))}function A(){clearTimeout(p),d&&(E=!0),d=null,r.classList.remove("sliding"),!l.inert&&(I(null),o.setAttribute("aria-expanded","false"),l.inert=!0,t(!1))}function N(b,y=!1){b&&n(b.dataset.locale),A(),y?o.focus({preventScroll:!0}):r.contains(document.activeElement)&&document.activeElement.blur()}function M(b,y){const O=h.indexOf(u||f()),V=h[(O+b+h.length)%h.length];I(V),y&&V.focus({preventScroll:!0})}o.onclick=b=>{if(!(E&&b.detail)){if(!l.inert)return A();D(),b.detail||f().focus({preventScroll:!0})}};for(const b of h)b.onclick=y=>{!l.inert&&!(E&&y.detail)&&N(b,!y.detail)},b.onfocus=()=>{!d&&!l.inert&&I(b)};function C(b){const y=l.getBoundingClientRect();if(_){if(l.inert||b.clientX<y.left||b.clientX>=y.right||b.clientY<y.top||b.clientY>=y.bottom)return null;const W=h[1].offsetTop!==h[0].offsetTop;return h.find(U=>{const F=U.getBoundingClientRect();return W?b.clientY<F.bottom+1:b.clientX<F.right+1})||h.at(-1)}if(l.inert||b.clientY<y.top-5||b.clientY>y.bottom+5||b.clientX<y.left||b.clientX>=y.right-4)return null;let O=null,V=1/0;for(const W of h){const U=W.getBoundingClientRect(),F=Math.hypot(b.clientX-U.x-U.width/2,b.clientY-U.y-U.height/2);F<V&&(V=F,O=W)}return O}return r.onpointerdown=b=>{const y=b.target.closest("button");!y||y.disabled||!b.isPrimary||b.button!==0||(E=!1,d={id:b.pointerId,x:b.clientX,y:b.clientY,button:y},y.setPointerCapture(b.pointerId),y!==o?I(y):l.inert&&(p=setTimeout(()=>{E=!0,D()},260)))},r.onpointermove=b=>{if(!d){!l.inert&&b.pointerType==="mouse"&&I(C(b));return}d.id===b.pointerId&&(!d.moved&&Math.hypot(b.clientX-d.x,b.clientY-d.y)<7||(d.moved=E=!0,clearTimeout(p),(b.clientX<d.x-6||_&&b.clientY>d.y+6)&&(r.classList.add("sliding"),D()),I(C(b))))},r.onpointerup=b=>{if(d?.id!==b.pointerId)return;clearTimeout(p);const{moved:y,button:O}=d;if(d=null,!y)return;const V=C(b);if(!V&&O===o&&document.elementFromPoint(b.clientX,b.clientY)?.closest(".handle")===o){r.classList.remove("sliding");return}N(V)},r.onpointercancel=r.onlostpointercapture=b=>{d?.id===b.pointerId&&A()},r.onpointerleave=b=>{!d&&b.pointerType==="mouse"&&I(null)},r.onfocusout=b=>{!d&&!r.contains(b.relatedTarget)&&A()},document.addEventListener("keydown",b=>{if(b.ctrlKey||b.metaKey||b.altKey||b.key==="Tab"||b.defaultPrevented)return;if(l.inert){b.target===o&&["Enter"," "].includes(b.key)&&b.stopPropagation(),_&&b.target===o&&["ArrowDown","ArrowUp"].includes(b.key)&&(b.preventDefault(),b.stopPropagation(),D(),f().focus({preventScroll:!0}));return}const y=b.key.toLowerCase(),O={arrowleft:-1,arrowup:_?-1:-3,l:-1,arrowright:1,arrowdown:_?1:3,r:1};if(b.stopPropagation(),y==="home"||y==="end"){b.preventDefault();const V=y==="home"?h[0]:h.at(-1);I(V),V.focus({preventScroll:!0})}else Object.hasOwn(O,y)?(b.preventDefault(),M(O[y],!0)):["escape","backspace","b","enter"," ","a"].includes(y)&&(b.preventDefault(),b.repeat||N(["escape","backspace","b"].includes(y)?null:u||f(),!0))}),s.addEventListener("click",b=>{if(l.inert||d)return;const y=a(b);!_&&(y==="Up"||y==="Down")?M(y==="Up"?-3:3,!1):["Left","Up","BtnL"].includes(y)?M(-1,!1):["Right","Down","BtnR"].includes(y)?M(1,!1):N(y==="BtnA"||y==="BtnStart"?u||f():null)}),document.addEventListener("pointerdown",b=>{!l.inert&&b.target!==s&&!r.contains(b.target)&&A()},!0),window.addEventListener("blur",A),window.addEventListener("resize",()=>{d&&A(),m()}),m(),w(),{sync:w,get open(){return!l.inert},setBusy(b){b&&A(),o.disabled=b}}}function Oo(n,e,t,i){const r=new Float32Array(65),s=new J,o=new Float32Array(8),l=[e.min.x,e.max.x].flatMap(d=>[e.min.y,e.max.y].map(p=>[d,p]));for(let d=0;d<=64;d++){i(d/64),n.updateMatrix();let p=0,_=0;for(const[E,u]of l){s.set(E,u,0).applyMatrix4(n.matrix).project(t);const m=s.x*t.aspect;p+=(m-o[_])**2+(s.y-o[_+1])**2,o[_++]=m,o[_++]=s.y}d&&(r[d]=r[d-1]+Math.sqrt(p)*.25)}const c=r[64],h=We(1-c/1.25,.18,.5);function f(d){return d>.5?1-f(1-d):d>=h?(d-h*.5)/(1-h):.5*(d-h/Math.PI*Math.sin(Math.PI*d/h))/(1-h)}return d=>{const p=c*f(d);let _=1;for(;_<64&&r[_]<p;)_++;const E=(p-r[_-1])/Math.max(1e-6,r[_]-r[_-1]);i((_-1+E)/64)}}function Ps(n,e){const{shelf:t,camera:i,consoleRig:a}=n,r=t.flyingGroup,s=a.getSlotMount(),{seatedScale:o,seatedOffsetZ:l}=s.userData,c=new J(0,.155*o,l);a.root.worldToLocal(s.localToWorld(c)),c.multiplyScalar(n._targetConsoleScale).applyEuler(n._targetConsoleRot).add(n._targetConsolePos);const h=s.getWorldScale(new J).x/a.root.scale.x*n._targetConsoleScale*o,{startPos:f,startRot:d,startScale:p,consolePitchRad:_}=e;return Oo(r,t.cardBounds,i,E=>{const u=Math.sin(Math.PI*E);r.position.lerpVectors(f,c,E),r.position.z+=.31*u,r.rotation.set(we(d.x,_,E),we(d.y,Math.PI,E),d.z*(1-E)),r.scale.setScalar(we(p,h,E)),t._clearRail(r,We((r.position.z-.01)/.2,0,1))})}function Ls(n,e){if(e===Ec)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ra||e===po){let t=n.getIndex();if(t===null){const s=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,a=[];if(e===Ra)for(let s=1;s<=i;s++)a.push(t.getX(0)),a.push(t.getX(s)),a.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(a.push(t.getX(s)),a.push(t.getX(s+1)),a.push(t.getX(s+2))):(a.push(t.getX(s+2)),a.push(t.getX(s+1)),a.push(t.getX(s)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=n.clone();return r.setIndex(a),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function vm(n){const e=new Map,t=new Map,i=n.clone();return Fo(n,i,function(a,r){e.set(r,a),t.set(a,r)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const r=a,s=e.get(a),o=s.skeleton.bones;r.skeleton=s.skeleton.clone(),r.bindMatrix.copy(s.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Fo(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Fo(n.children[i],e.children[i],t)}class Za extends bc{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Tm(t)}),this.register(function(t){return new Em(t)}),this.register(function(t){return new Nm(t)}),this.register(function(t){return new Pm(t)}),this.register(function(t){return new Lm(t)}),this.register(function(t){return new Am(t)}),this.register(function(t){return new ym(t)}),this.register(function(t){return new wm(t)}),this.register(function(t){return new Im(t)}),this.register(function(t){return new Sm(t)}),this.register(function(t){return new Cm(t)}),this.register(function(t){return new bm(t)}),this.register(function(t){return new Rm(t)}),this.register(function(t){return new Dm(t)}),this.register(function(t){return new Mm(t)}),this.register(function(t){return new Us(t,ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Us(t,ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Um(t)})}load(e,t,i,a){const r=this;let s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){const c=bi.extractUrlBase(e);s=bi.resolveURL(c,this.path)}else s=bi.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){a?a(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new mo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,s,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,a){let r;const s={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Bo){try{s[ze.KHR_BINARY_GLTF]=new Om(e)}catch(f){a&&a(f);return}r=JSON.parse(s[ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Zm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,s[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const f=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(f){case ze.KHR_MATERIALS_UNLIT:s[f]=new xm;break;case ze.KHR_DRACO_MESH_COMPRESSION:s[f]=new Fm(r,this.dracoLoader);break;case ze.KHR_TEXTURE_TRANSFORM:s[f]=new Bm;break;case ze.KHR_MESH_QUANTIZATION:s[f]=new km;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(i,a)}parseAsync(e,t){const i=this;return new Promise(function(a,r){i.parse(e,t,a,r)})}}function _m(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function St(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Mm{constructor(e){this.parser=e,this.name=ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let a=t.cache.get(i);if(a)return a;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],on);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Nn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new yc(h),c.distance=f;break;case"spot":c=new Ac(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),fn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),a=Promise.resolve(c),t.cache.add(i,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class xm{constructor(){this.name=ze.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,i){const a=[];e.color=new Ee(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const s=r.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],on),e.opacity=s[3]}r.baseColorTexture!==void 0&&a.push(i.assignTexture(e,"map",r.baseColorTexture,tn))}return Promise.all(a)}}class Sm{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=St(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class Tm{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return St(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=St(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(r,r)}return Promise.all(a)}}class Em{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=St(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class bm{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return St(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=St(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class Am{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return St(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=St(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],on)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,tn)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class ym{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=St(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class wm{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return St(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=St(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(r[0],r[1],r[2],on),Promise.all(a)}}class Im{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_IOR}getMaterialType(e){return St(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=St(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Cm{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return St(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=St(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(r[0],r[1],r[2],on),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,tn)),Promise.all(a)}}class Dm{constructor(e){this.parser=e,this.name=ze.EXT_MATERIALS_BUMP}getMaterialType(e){return St(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=St(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class Rm{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return St(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=St(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class Nm{constructor(e){this.parser=e,this.name=ze.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,a=i.textures[e];if(!a.extensions||!a.extensions[this.name])return null;const r=a.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,s)}}class Pm{constructor(e){this.parser=e,this.name=ze.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,a=i.json,r=a.textures[e];if(!r.extensions||!r.extensions[t])return null;const s=r.extensions[t],o=a.images[s.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,s.source,l)}}class Lm{constructor(e){this.parser=e,this.name=ze.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,a=i.json,r=a.textures[e];if(!r.extensions||!r.extensions[t])return null;const s=r.extensions[t],o=a.images[s.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,s.source,l)}}class Us{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],r=this.parser.getDependency("buffer",a.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=a.byteOffset||0,c=a.byteLength||0,h=a.count,f=a.byteStride,d=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,f,d,a.mode,a.filter).then(function(p){return p.buffer}):s.ready.then(function(){const p=new ArrayBuffer(h*f);return s.decodeGltfBuffer(new Uint8Array(p),h,f,d,a.mode,a.filter),p})})}else return null}}class Um{constructor(e){this.name=ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const c of a.primitives)if(c.mode!==Zt.TRIANGLES&&c.mode!==Zt.TRIANGLE_STRIP&&c.mode!==Zt.TRIANGLE_FAN&&c.mode!==void 0)return null;const s=i.extensions[this.name].attributes,o=[],l={};for(const c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),f=h.isGroup?h.children:[h],d=c[0].count,p=[];for(const _ of f){const E=new Bt,u=new J,m=new Va,T=new J(1,1,1),w=new wc(_.geometry,_.material,d);for(let I=0;I<d;I++)l.TRANSLATION&&u.fromBufferAttribute(l.TRANSLATION,I),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,I),l.SCALE&&T.fromBufferAttribute(l.SCALE,I),w.setMatrixAt(I,E.compose(u,m,T));for(const I in l)if(I==="_COLOR_0"){const D=l[I];w.instanceColor=new Ic(D.array,D.itemSize,D.normalized)}else I!=="TRANSLATION"&&I!=="ROTATION"&&I!=="SCALE"&&_.geometry.setAttribute(I,l[I]);go.prototype.copy.call(w,_),this.parser.assignFinalMaterial(w),p.push(w)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const Bo="glTF",_i=12,Os={JSON:1313821514,BIN:5130562};class Om{constructor(e){this.name=ze.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,_i),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bo)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-_i,r=new DataView(e,_i);let s=0;for(;s<a;){const o=r.getUint32(s,!0);s+=4;const l=r.getUint32(s,!0);if(s+=4,l===Os.JSON){const c=new Uint8Array(e,_i+s,o);this.content=i.decode(c)}else if(l===Os.BIN){const c=_i+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Fm{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,a=this.dracoLoader,r=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(const h in s){const f=Ua[h]||h.toLowerCase();o[f]=s[h]}for(const h in e.attributes){const f=Ua[h]||h.toLowerCase();if(s[h]!==void 0){const d=i.accessors[e.attributes[h]],p=ai[d.componentType];c[f]=p.name,l[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,d){a.decodeDracoFile(h,function(p){for(const _ in p.attributes){const E=p.attributes[_],u=l[_];u!==void 0&&(E.normalized=u)}f(p)},o,c,on,d)})})}}class Bm{constructor(){this.name=ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class km{constructor(){this.name=ze.KHR_MESH_QUANTIZATION}}class ko extends Vc{constructor(e,t,i,a){super(e,t,i,a)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a*3+a;for(let s=0;s!==a;s++)t[s]=i[r+s];return t}interpolate_(e,t,i,a){const r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=a-t,f=(i-t)/h,d=f*f,p=d*f,_=e*c,E=_-c,u=-2*p+3*d,m=p-d,T=1-u,w=m-d+f;for(let I=0;I!==o;I++){const D=s[E+I+o],A=s[E+I+l]*h,N=s[_+I+o],M=s[_+I]*h;r[I]=T*D+w*A+u*N+m*M}return r}}const zm=new Va;class Gm extends ko{interpolate_(e,t,i,a){const r=super.interpolate_(e,t,i,a);return zm.fromArray(r).normalize().toArray(r),r}}const Zt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ai={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fs={9728:Sn,9729:Rt,9984:qs,9985:Fi,9986:Mi,9987:an},Bs={33071:Vi,33648:js,10497:jn},Ma={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ua={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hm={CUBICSPLINE:void 0,LINEAR:_o,STEP:Gc},xa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vm(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new yt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qt})),n.DefaultMaterial}function kn(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function fn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Wm(n,e,t){let i=!1,a=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const f=e[c];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(a=!0),f.COLOR_0!==void 0&&(r=!0),i&&a&&r)break}if(!i&&!a&&!r)return Promise.resolve(n);const s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const f=e[c];if(i){const d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):n.attributes.position;s.push(d)}if(a){const d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):n.attributes.normal;o.push(d)}if(r){const d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],f=c[1],d=c[2];return i&&(n.morphAttributes.position=h),a&&(n.morphAttributes.normal=f),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Xm(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ym(n){let e;const t=n.extensions&&n.extensions[ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sa(t.attributes):e=n.indices+":"+Sa(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,a=n.targets.length;i<a;i++)e+=":"+Sa(n.targets[i]);return e}function Sa(n){let e="";const t=Object.keys(n).sort();for(let i=0,a=t.length;i<a;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Oa(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jm(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const qm=new Bt;class Zm{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _m,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,r=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);a=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,s=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||r&&s<98?this.textureLoader=new Wa(this.options.manager):this.textureLoader=new Cc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,a=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(s){const o={scene:s[0][a.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:a.asset,parser:i,userData:{}};return kn(r,o,a),fn(o,a),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,r=t.length;a<r;a++){const s=t[a].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let a=0,r=e.length;a<r;a++){const s=e[a];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(i[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const a=i.clone(),r=(s,o)=>{const l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(const[c,h]of s.children.entries())r(h,o.children[c])};return r(i,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=e(t[i]);if(a)return a}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const r=e(t[a]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let a=this.cache.get(i);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":a=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(i,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(r,s){return i.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ze.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(r,s){i.load(bi.resolveURL(t.uri,a.path),r,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+a)})}loadAccessor(e){const t=this,i=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){const s=Ma[a.type],o=ai[a.componentType],l=a.normalized===!0,c=new o(a.count*s);return Promise.resolve(new rn(c,s,l))}const r=[];return a.bufferView!==void 0?r.push(this.getDependency("bufferView",a.bufferView)):r.push(null),a.sparse!==void 0&&(r.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(r).then(function(s){const o=s[0],l=Ma[a.type],c=ai[a.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,d=a.byteOffset||0,p=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,_=a.normalized===!0;let E,u;if(p&&p!==f){const m=Math.floor(d/p),T="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+m+":"+a.count;let w=t.cache.get(T);w||(E=new c(o,m*p,a.count*p/h),w=new Dc(E,p/h),t.cache.add(T,w)),u=new Hc(w,l,d%p/h,_)}else o===null?E=new c(a.count*l):E=new c(o,d,a.count*l),u=new rn(E,l,_);if(a.sparse!==void 0){const m=Ma.SCALAR,T=ai[a.sparse.indices.componentType],w=a.sparse.indices.byteOffset||0,I=a.sparse.values.byteOffset||0,D=new T(s[1],w,a.sparse.count*m),A=new c(s[2],I,a.sparse.count*l);o!==null&&(u=new rn(u.array.slice(),u.itemSize,u.normalized)),u.normalized=!1;for(let N=0,M=D.length;N<M;N++){const C=D[N];if(u.setX(C,A[N*l]),l>=2&&u.setY(C,A[N*l+1]),l>=3&&u.setZ(C,A[N*l+2]),l>=4&&u.setW(C,A[N*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}u.normalized=_}return u})}loadTexture(e){const t=this.json,i=this.options,r=t.textures[e].source,s=t.images[r];let o=this.textureLoader;if(s.uri){const l=i.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){const a=this,r=this.json,s=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[s.sampler]||{};return h.magFilter=Fs[d.magFilter]||Rt,h.minFilter=Fs[d.minFilter]||an,h.wrapS=Bs[d.wrapS]||jn,h.wrapT=Bs[d.wrapT]||jn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Sn&&h.minFilter!==Rt,a.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,a=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const s=a.images[e],o=self.URL||self.webkitURL;let l=s.uri||"",c=!1;if(s.bufferView!==void 0)l=i.getDependency("bufferView",s.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(E){const u=new Ia(E);u.needsUpdate=!0,d(u)}),t.load(bi.resolveURL(f,r.path),_,void 0,p)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),fn(f,s),f.userData.mimeType=s.mimeType||jm(s.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,i,a){const r=this;return this.getDependency("texture",i.index).then(function(s){if(!s)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(s=s.clone(),s.channel=i.texCoord),r.extensions[ze.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(s);s=r.extensions[ze.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),r.associations.set(s,l)}}return a!==void 0&&(s.colorSpace=a),e[t]=s,s})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const a=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Rc,ua.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Nc,ua.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(a||r||s){let o="ClonedMaterial:"+i.uuid+":";a&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),s&&(l.flatShading=!0),a&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return yt}loadMaterial(e){const t=this,i=this.json,a=this.extensions,r=i.materials[e];let s;const o={},l=r.extensions||{},c=[];if(l[ze.KHR_MATERIALS_UNLIT]){const f=a[ze.KHR_MATERIALS_UNLIT];s=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{const f=r.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){const d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],on),o.opacity=d[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,tn)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Kt);const h=r.alphaMode||xa.OPAQUE;if(h===xa.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===xa.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&s!==$t&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Qe(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&s!==$t&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&s!==$t){const f=r.emissiveFactor;o.emissive=new Ee().setRGB(f[0],f[1],f[2],on)}return r.emissiveTexture!==void 0&&s!==$t&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,tn)),Promise.all(c).then(function(){const f=new s(o);return r.name&&(f.name=r.name),fn(f,r),t.associations.set(f,{materials:e}),r.extensions&&kn(a,f,r),f})}createUniqueName(e){const t=Pc.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,a=this.primitiveCache;function r(o){return i[ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ks(l,o,t)})}const s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Ym(c),f=a[h];if(f)s.push(f.promise);else{let d;c.extensions&&c.extensions[ze.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ks(new fi,c,t),a[h]={primitive:c,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){const t=this,i=this.json,a=this.extensions,r=i.meshes[e],s=r.primitives,o=[];for(let l=0,c=s.length;l<c;l++){const h=s[l].material===void 0?Vm(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let p=0,_=h.length;p<_;p++){const E=h[p],u=s[p];let m;const T=c[p];if(u.mode===Zt.TRIANGLES||u.mode===Zt.TRIANGLE_STRIP||u.mode===Zt.TRIANGLE_FAN||u.mode===void 0)m=r.isSkinnedMesh===!0?new Lc(E,T):new je(E,T),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),u.mode===Zt.TRIANGLE_STRIP?m.geometry=Ls(m.geometry,po):u.mode===Zt.TRIANGLE_FAN&&(m.geometry=Ls(m.geometry,Ra));else if(u.mode===Zt.LINES)m=new Uc(E,T);else if(u.mode===Zt.LINE_STRIP)m=new Oc(E,T);else if(u.mode===Zt.LINE_LOOP)m=new Fc(E,T);else if(u.mode===Zt.POINTS)m=new vo(E,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+u.mode);Object.keys(m.geometry.morphAttributes).length>0&&Xm(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),fn(m,r),u.extensions&&kn(a,m,u),t.assignFinalMaterial(m),f.push(m)}for(let p=0,_=f.length;p<_;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&kn(a,f[0],r),f[0];const d=new Pt;r.extensions&&kn(a,d,r),t.associations.set(d,{meshes:e});for(let p=0,_=f.length;p<_;p++)d.add(f[p]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ii(gn.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new Zi(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),fn(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let a=0,r=t.joints.length;a<r;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const r=a.pop(),s=a,o=[],l=[];for(let c=0,h=s.length;c<h;c++){const f=s[c];if(f){o.push(f);const d=new Bt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Bc(o,l)})}loadAnimation(e){const t=this.json,i=this,a=t.animations[e],r=a.name?a.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let f=0,d=a.channels.length;f<d;f++){const p=a.channels[f],_=a.samplers[p.sampler],E=p.target,u=E.node,m=a.parameters!==void 0?a.parameters[_.input]:_.input,T=a.parameters!==void 0?a.parameters[_.output]:_.output;E.node!==void 0&&(s.push(this.getDependency("node",u)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",T)),c.push(_),h.push(E))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){const d=f[0],p=f[1],_=f[2],E=f[3],u=f[4],m=[];for(let w=0,I=d.length;w<I;w++){const D=d[w],A=p[w],N=_[w],M=E[w],C=u[w];if(D===void 0)continue;D.updateMatrix&&D.updateMatrix();const b=i._createAnimationTracks(D,A,N,M,C);if(b)for(let y=0;y<b.length;y++)m.push(b[y])}const T=new kc(r,void 0,m);return fn(T,a),T})}createNodeMesh(e){const t=this.json,i=this,a=t.nodes[e];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(r){const s=i._getNodeRef(i.meshCache,a.mesh,r);return a.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=a.weights.length;l<c;l++)o.morphTargetInfluences[l]=a.weights[l]}),s})}loadNode(e){const t=this.json,i=this,a=t.nodes[e],r=i._loadNodeShallow(e),s=[],o=a.children||[];for(let c=0,h=o.length;c<h;c++)s.push(i.getDependency("node",o[c]));const l=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([r,Promise.all(s),l]).then(function(c){const h=c[0],f=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,qm)});for(let p=0,_=f.length;p<_;p++)h.add(f[p]);if(h.userData.pivot!==void 0&&f.length>0){const p=h.userData.pivot,_=f[0];h.pivot=new J().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],_.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],s=r.name?a.createUniqueName(r.name):"",o=[],l=a._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(a.getDependency("camera",r.camera).then(function(c){return a._getNodeRef(a.cameraCache,r.camera,c)})),a._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new zc:c.length>1?h=new Pt:c.length===1?h=c[0]:h=new go,h!==c[0])for(let f=0,d=c.length;f<d;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=s),fn(h,r),r.extensions&&kn(i,h,r),r.matrix!==void 0){const f=new Bt;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!a.associations.has(h))a.associations.set(h,{});else if(r.mesh!==void 0&&a.meshCache.refs[r.mesh]>1){const f=a.associations.get(h);a.associations.set(h,{...f})}return a.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],a=this,r=new Pt;i.name&&(r.name=a.createUniqueName(i.name)),fn(r,i),i.extensions&&kn(t,r,i);const s=i.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(a.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){const d=l[h];d.parent!==null?r.add(vm(d)):r.add(d)}const c=h=>{const f=new Map;for(const[d,p]of a.associations)(d instanceof ua||d instanceof Ia)&&f.set(d,p);return h.traverse(d=>{const p=a.associations.get(d);p!=null&&f.set(d,p)}),f};return a.associations=c(r),r})}_createAnimationTracks(e,t,i,a,r){const s=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Cn[r.path]===Cn.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Cn[r.path]){case Cn.weights:h=is;break;case Cn.rotation:h=as;break;case Cn.translation:case Cn.scale:h=ns;break;default:switch(i.itemSize){case 1:h=is;break;case 2:case 3:default:h=ns;break}break}const f=a.interpolation!==void 0?Hm[a.interpolation]:_o,d=this._getArrayFromAccessor(i);for(let p=0,_=l.length;p<_;p++){const E=new h(l[p]+"."+Cn[r.path],t.array,d,f);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(E),s.push(E)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Oa(t.constructor),a=new Float32Array(t.length);for(let r=0,s=t.length;r<s;r++)a[r]=t[r]*i;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const a=this instanceof as?Gm:ko;return new a(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Km(n,e,t){const i=e.attributes,a=new nn;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(a.set(new J(l[0],l[1],l[2]),new J(c[0],c[1],c[2])),o.normalized){const h=Oa(ai[o.componentType]);a.min.multiplyScalar(h),a.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new J,l=new J;for(let c=0,h=r.length;c<h;c++){const f=r[c];if(f.POSITION!==void 0){const d=t.json.accessors[f.POSITION],p=d.min,_=d.max;if(p!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),d.normalized){const E=Oa(ai[d.componentType]);l.multiplyScalar(E)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}n.boundingBox=a;const s=new Wc;a.getCenter(s.center),s.radius=a.min.distanceTo(a.max)/2,n.boundingSphere=s}function ks(n,e,t){const i=e.attributes,a=[];function r(s,o){return t.getDependency("accessor",s).then(function(l){n.setAttribute(o,l)})}for(const s in i){const o=Ua[s]||s.toLowerCase();o in n.attributes||a.push(r(i[s],o))}if(e.indices!==void 0&&!n.index){const s=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});a.push(s)}return dt.workingColorSpace!==on&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),fn(n,e),Km(n,e,t),Promise.all(a).then(function(){return e.targets!==void 0?Wm(n,e.targets,t):n})}class Qm{constructor(e){this.onLoad=e,this.cache=new Map,this.width=512,this.height=256}getTexture(e,t){const i=this._makeKey(e),a=this.cache.get(i);if(a)return a;const r=document.createElement("canvas");r.width=this.width,r.height=this.height;const s=r.getContext("2d",{alpha:!1});t&&e.sticker?s.drawImage(t.image,0,0):this._drawLabel(s,e);const o=new hi(r);if(o.flipY=!1,o.colorSpace=tn,o.anisotropy=4,o.magFilter=Rt,o.minFilter=an,o.needsUpdate=!0,e.sticker||e.image){const l=new Image;l.onload=()=>{this.cache.get(i)===o&&(this._drawLabel(s,e,l),o.needsUpdate=!0,this.onLoad?.())},l.src=e.sticker?Ci(e.sticker):e.image}return this.cache.set(i,o),o}retainOnly(e){const t=new Set(e.map(i=>this._makeKey(i)));for(const[i,a]of this.cache.entries())t.has(i)||(a.dispose(),this.cache.delete(i))}_makeKey(e){return e.sticker?[e.id,e.sticker,e.code,e.preprinted].join("|"):[e.id||"",e.image||"",e.sticker||"",e.code||"",e.title||"",e.subtitle||"",e.category||"",e.year||"",e.accentColor||"",e.doiDisplay||"",e.badge||""].join("|")}_drawLabel(e,t,i){if(t.sticker&&i){if(e.drawImage(i,0,0,512,256),t.preprinted)return;e.save();const f=t.id==="contact"||t.id==="cv";e.fillStyle=f?"#071739":"#fff5d6",e.shadowColor=f?"#fffff0":"#171125",e.shadowBlur=2,e.font="italic 900 16px Arial Black, sans-serif",e.fillText("SUNAMI",13,19),e.textAlign="right",e.font="bold 16px Consolas, monospace",e.fillText(t.code,499,19),e.font="bold 13px Arial, sans-serif",e.fillText("© Z. SUN",499,247),e.restore();return}const a={about:["#ffb5bc","#a23f76"],research:["#9be4ff","#1553c8"],cv:["#abffbd","#068577"],works:["#ffd36d","#e44920"]},[r,s]=a[t.id]||["#ffeab0",t.accentColor],o="#16142b";if(e.save(),e.fillStyle=s,e.fillRect(0,0,512,256),i){const f=Math.max(512/i.width,256/i.height);e.drawImage(i,(512-i.width*f)/2,(256-i.height*f)/2,i.width*f,i.height*f)}else if(t.id==="about")e.save(),e.scale(1.72,1.45),cd(e.canvas),e.restore();else{e.strokeStyle=r,e.lineWidth=9,e.save(),e.translate(380,120),e.rotate(-.32);for(let f=0;f<10;f++)e.beginPath(),t.id==="research"?e.ellipse(0,0,58,164,f*.32,0,Math.PI*2):t.id==="cv"?e.rect(-110+f*13,-146+f*11,166,207):e.rect(-102,-102,204,204),e.stroke(),t.id!=="research"&&t.id!=="cv"&&(e.scale(.87,.87),e.rotate(.21));e.restore()}const l=e.createLinearGradient(0,0,0,256);l.addColorStop(0,"#09081811"),l.addColorStop(1,"#090818cc"),e.fillStyle=l,e.fillRect(0,0,512,256),e.fillStyle=r,e.fillRect(0,0,152,41),e.font="900 29px Consolas",e.fillStyle=o,e.fillText(t.code,14,30),e.transform(1,0,-.12,1,22,0);const c=t.title.replace(": "," ").split(" "),h=t.title.length>10&&c.length>1?[c.shift(),c.join(" ")]:[t.title];e.font="1000 "+(h.length===2?75:110)+"px Arial Black, sans-serif",e.lineWidth=13,e.lineJoin="round",h.forEach((f,d)=>{const p=209-73*(h.length-d-1);e.strokeStyle=o,e.strokeText(f,28,p,455),e.fillStyle="#fff6df",e.fillText(f,28,p,455)}),e.fillStyle=r,e.fillRect(30,228,454,9),e.restore()}dispose(){this.retainOnly([])}}const Tt=Object.freeze({id:"menu",title:"SUNAMI.TOP",code:"SUN-00",sticker:"textures/labels/menu-top.svg",prismatic:!0,shellTint:"#407d96",translucency:.95,accentColor:"#ffd879"});class $m{constructor(e,t,i){this.finish=t,this.spec=e,this.inactiveDim=e.zzzArchiveFilter?.unselectedDimRatio??.42,this.root=new Pt,this.root.name="CartridgeShelfRoot",this.rowGroup=new Pt,this.rowGroup.name="ShelfRowGroup",this.root.add(this.rowGroup),this.loader=new Za,this.labelCache=new Qm(i),this.sharedShellGeo=null,this.sharedShellAoMap=null,this.sharedLettering=null,this.sharedExtraParts=[],this.sharedLabelGeo=null,this.goldPinsMat=new yt({color:"#dfbc74",metalness:.76,roughness:.32}),this.railMat=new yt({color:"#191E2A",roughness:.45,metalness:.55}),this.railAccentMat=new $t({color:"#e9bf83"}),this.isFallback=!1,this.loaded=!1,this.modelFile="cartridge.glb",this.shelfY=1.15,this.railY=.965,this.spacingX=.51,this.span=4.36,this.baseScale=1,this.scrollX=0,this.targetScrollX=0,this.maxScrollX=0,this.slots=[],this.hitTargets=[],this.hoveredId=null,this.focusedId=null,this.insertedId=null,this.browseActive=!1,this.titlePreview=!1,this.railsGroup=new Pt,this.root.add(this.railsGroup),this._buildStaticRail(),this._buildShelfBackdropStrip(),this.flyingGroup=new Pt,this.flyingGroup.visible=!1,this.flyingShellMesh=null,this.flyingGoldMesh=null,this.flyingLabelMesh=null,this.flyingShellMat=new yt({color:"#333",roughness:.36,metalness:.14}),this.flyingLabelMat=t.label(),this.seatedGroup=new Pt,this.seatedGroup.visible=!1,this.seatedShellMesh=null,this.seatedGoldMesh=null,this.seatedLabelMesh=null,this.seatedShellMat=new yt({color:"#333",roughness:.36,metalness:.14}),this.seatedLabelMat=t.label(),this.seatedParent=null,t.install(this.flyingShellMat,"cart"),t.install(this.seatedShellMat,"cart"),this.insertAnim=null,this._tmpVec=new J,this._tmpColor=new Ee,this._whiteColor=new Ee("#ffffff"),this._dimColor=new Ee("#6a7080")}_buildStaticRail(){const e=new Tn(14,.052,.24),t=new je(e,this.railMat);t.position.set(0,this.railY,-.02),this.railsGroup.add(t);const i=new Tn(14,.008,.02),a=new je(i,this.railAccentMat);a.position.set(0,this.railY+.014,.105),this.railsGroup.add(a),this.railBounds=new nn().setFromObject(this.railsGroup),this.movingBounds=new nn}_buildShelfBackdropStrip(){const e=new en(14,.85),t=new wt({uniforms:{uTop:{value:new Ee("#090C12")},uBot:{value:new Ee("#040508")}},vertexShader:`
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
      `}),i=new je(e,t);i.position.set(0,this.railY+.425,-.22),i.visible=!0,this.root.add(i),this.backdropStrip=i}setMotionSpec(e){this.spec=e,this.railAccentMat.color.set("#e9bf83")}attachFlyingTo(e,t){this.bodyScene=t,this.topScene=e,e.add(this.flyingGroup)}async init(){if(this.loaded)return;const e=Ci(Xc);try{const t=await new Promise((i,a)=>{this.loader.load(e,i,void 0,a)});this._extractSharedGeometries(t.scene),this.isFallback=!1}catch{this._buildFallbackGeometries(),this.isFallback=!0}this.cardBounds=new nn;for(const t of[this.sharedShellGeo,this.sharedLabelGeo,...this.sharedExtraParts.map(i=>i.geo)])t&&(t.boundingBox||t.computeBoundingBox(),this.cardBounds.union(t.boundingBox));this._buildProxyMeshes(),this.loaded=!0}_extractSharedGeometries(e){e.updateMatrixWorld(!0);let t=null,i=null;const a=[];e.traverse(f=>{if(!f.isMesh)return;const d=String(f.material?.name||""),p=String(f.parent?.name||"");f.name==="CartLabel"||p==="CartLabel"||d.includes("Label")?i=f:d==="Mat_CartShell"||f.name==="CartShell"&&!t?t=f:a.push(f)});const r=new nn().setFromObject(e),s=r.getSize(new J),o=r.getCenter(new J),c=.475/Math.max(s.x,.01);this.finish.cardSpace.value.set(o.x,o.y,o.z,c);const h=f=>{const d=f.geometry.clone();return d.applyMatrix4(f.matrixWorld),d.translate(-o.x,-o.y,-o.z),d.scale(c,c,c),d.computeBoundingBox(),d};if(t&&(this.sharedShellGeo=h(t),this.sharedLettering=t.material.normalMap,this.sharedLettering&&(this.sharedLettering.channel=1,this.sharedLettering.anisotropy=4),t.material?.aoMap&&(this.sharedShellAoMap=t.material.aoMap,this.sharedShellAoMap.channel=0,this.sharedShellAoMap.flipY=!1,this.sharedShellAoMap.needsUpdate=!0)),this.sharedExtraParts=a.map(f=>{const d=String(f.material?.name||"");let p;d.includes("Gold")?p=this.goldPinsMat:(p=f.material.clone(),d==="Mat_CartCircuit"?(this.finish.circuit.value=p.map,p.map.anisotropy=4):d==="Mat_CartScrew"&&(p.envMapIntensity=1.65));const _=d==="Mat_CartCircuit"||d==="Mat_CartScrew"||d.includes("SlotCavity")||d.includes("Gold");return{geo:h(f),mat:p,ownedMat:p!==this.goldPinsMat,hiddenAtRest:_}}),i)this.sharedLabelGeo=h(i);else{const f=new en(.35,.175);f.translate(0,-.01,.02),this.sharedLabelGeo=f}this.sharedShellGeo||(this._buildFallbackGeometries(),this.isFallback=!0)}_buildFallbackGeometries(){this.sharedShellGeo=new Tn(.54,.32,.085);const e=new en(.4,.19);e.translate(0,.01,.044),this.sharedLabelGeo=e}_buildProxyMeshes(){for(const e of[this.flyingShellMat,this.seatedShellMat])e.normalMap=this.sharedLettering,e.normalScale.setScalar(.96);this.sharedShellAoMap&&(this.flyingShellMat.aoMap=this.sharedShellAoMap,this.flyingShellMat.aoMapIntensity=.72,this.flyingShellMat.needsUpdate=!0,this.seatedShellMat.aoMap=this.sharedShellAoMap,this.seatedShellMat.aoMapIntensity=.72,this.seatedShellMat.needsUpdate=!0),this.flyingShellMesh=new je(this.sharedShellGeo,this.flyingShellMat),this.flyingLabelMesh=new je(this.sharedLabelGeo,this.flyingLabelMat),this.flyingGroup.add(this.flyingShellMesh,this.flyingLabelMesh);for(const e of this.sharedExtraParts)this.flyingGroup.add(new je(e.geo,e.mat));this.seatedShellMesh=new je(this.sharedShellGeo,this.seatedShellMat),this.seatedLabelMesh=new je(this.sharedLabelGeo,this.seatedLabelMat),this.seatedGroup.add(this.seatedShellMesh,this.seatedLabelMesh);for(const e of this.sharedExtraParts)this.seatedGroup.add(new je(e.geo,e.mat))}resize(e){this.span=2.729*e;const t=Xi();this.rackFraction=t/innerHeight;const i=(a,r)=>2.729*(.5-a/innerHeight)*(1-r/4.2);this.phoneRow=t?i((t-9)/2,0):null,this.railsGroup.scale.set(1,t?.48:1,t?.25:1),this.railsGroup.position.y=t?i(t-5,.105*.25)-.48*(this.railY+.014):0,this.backdropStrip.position.y=.425+(t?i(t-3,-.22):this.railY),this.railBounds.setFromObject(this.railsGroup),this.slots.length&&this._layout(!0)}setCartridges(e){const t=[Tt,...e.filter(i=>i.id!==Tt.id)];if(t.length===this.slots.length&&t.every((i,a)=>i.id===this.slots[a].id)&&t.some((i,a)=>i.sticker!==this.slots[a].cartridge.sticker)){this.slots.forEach((i,a)=>{i.cartridge=t[a],i.labelMat.map=this.labelCache.getTexture(t[a],i.labelMat.map),i.id===this.insertedId&&this._copyLabel(this.seatedLabelMat,i.labelMat)}),this.labelCache.retainOnly(t),this.labelSweep=this.reducedMotion?null:performance.now();return}for(const i of this.slots)this.rowGroup.remove(i.pivot),i.shellMat.dispose(),i.labelMat.dispose();this.slots=[],this.hitTargets=[],this.labelCache.retainOnly(t);for(const[i,a]of t.entries()){const r=new Pt;r.name=`CartPivot_${a.id}`,r.visible=a.id!==this.insertedId;const s=new Ee(a.shellTint||"#50525a"),o=new yt({color:s.clone(),normalMap:this.sharedLettering,normalScale:new Qe(.96,.96),aoMap:this.sharedShellAoMap,aoMapIntensity:this.sharedShellAoMap?.72:0,roughness:.36,metalness:.12,emissive:new Ee(a.accentColor||"#E8F700"),emissiveIntensity:0});this.finish.install(o,"cart"),o.userData.resin.value=this.finish.circuit.value?a.translucency??0:0,o.userData.glitter.value=a.id===Tt.id?1:0;const l=this.labelCache.getTexture(a),c=this.finish.label(a.prismatic);c.map=l;let h=1;for(const _ of a.id)h=Math.imul(16777619,h^_.charCodeAt(0));o.userData.offset.value=c.userData.offset.value=a.id===Tt.id?.798:(h>>>0)/2147483648-1;const f=new je(this.sharedShellGeo,o);f.userData.cartId=a.id,f.renderOrder=6,r.add(f);const d=[];for(const _ of this.sharedExtraParts){const E=new je(_.geo,_.mat);E.userData.cartId=a.id,E.renderOrder=6,_.hiddenAtRest&&(E.visible=!1,d.push(E)),r.add(E)}const p=new je(this.sharedLabelGeo,c);p.userData.cartId=a.id,p.renderOrder=6,r.add(p),this.rowGroup.add(r),this.hitTargets.push(f,p),this.slots.push({id:a.id,cartridge:a,colIndex:i,pivot:r,shellMat:o,labelMat:c,hiddenDetailMeshes:d,baseShellColor:s,baseX:0,goalX:0,posX:0,velX:0,posY:0,velY:0,posZ:0,velZ:0,scl:1,velScl:0,rotX:0,velRotX:0,rotY:0,velRotY:0,rotZ:0,velRotZ:0,targetPosX:0,targetPosY:0,targetPosZ:0,targetScl:1,targetRotX:0,targetRotY:0,targetRotZ:0,delayRemainingMs:0,pendingTargets:null,dimFactor:1})}this._layout(!0)}get rackCards(){return this.slots.filter(e=>e.pivot.visible).map(e=>e.cartridge)}reserveReturn(){this.reserved=!0,this._layout()}setLanguageTray(e){this.languageOpen=e,e||this.labelCache.retainOnly(this.slots.map(t=>t.cartridge)),Lt()&&this._layout()}previewLanguage(e){const t=e&&this.languageOpen&&Da()?.cover;for(const i of this.slots){if(i.id===Tt.id||!i.pivot.visible||t&&i.id!==(this.hoveredId||this.focusedId))continue;const a=e?{...i.cartridge,...Uo(i.id,e)}:i.cartridge;i.labelMat.map=this.labelCache.getTexture(a,i.labelMat.map)}}_layout(e=!1){const t=this.slots.length-(this.insertedId&&!this.reserved?1:0),i=Da(),a=i&&!i.cover&&this.languageOpen?i.tray+5:0,r=i?.5-(i.size+i.right+3+a)/innerWidth:.5,s=Math.min(.91,r+.49);this.spacingX=Math.min(.71,this.span*s/Math.max(1,t));const o=Math.min(0,this.span*r-t*this.spacingX/2);this.scaleGoal=Math.min(1.21,this.spacingX/.505),this.fanTravel=Math.max(this.spacingX*.13,this.span*r-o-(t-1)*this.spacingX/2-this.scaleGoal*.24),(e||this.reducedMotion)&&(this.baseScale=this.scaleGoal),this.shelfY=this.phoneRow??1.15-(1-this.baseScale)*.118;let l=0;for(const c of this.slots)c.pivot.visible=c.id!==this.insertedId,!(!this.reserved&&!c.pivot.visible)&&(c.colIndex=l++,c.goalX=o+(c.colIndex-(t-1)/2)*this.spacingX,(e||this.reducedMotion)&&(c.baseX=c.goalX,c.pivot.position.set(c.baseX,this.shelfY,0),c.pivot.scale.setScalar(this.baseScale),this._clearRail(c.pivot)));this.visibleHits=this.hitTargets.filter(c=>c.parent.visible),this._recomputeTargets()}getHitTargets(){return this.visibleHits}getCartridgeCount(){return this.rackCards.length}findById(e){return this.slots.find(t=>t.id===e)||null}getCanScroll(){return this.maxScrollX>.05}scrollShelf(e=1){if(this.maxScrollX<=.01)return;const t=this.spacingX;this.targetScrollX=We(this.targetScrollX-e*t,-this.maxScrollX,this.maxScrollX)}scrollToEnsureVisible(e){const t=this.findById(e);if(!t||this.maxScrollX<=.01)return;const i=t.baseX+this.targetScrollX,a=this.span*.455-this.spacingX/2;i>a?this.targetScrollX=We(this.targetScrollX-(i-a),-this.maxScrollX,this.maxScrollX):i<-a&&(this.targetScrollX=We(this.targetScrollX+(-a-i),-this.maxScrollX,this.maxScrollX))}setBrowseActive(e,{onTitle:t=!1}={}){const i=e&&t;this.browseActive===e&&this.titlePreview===i||(this.browseActive=!!e,this.titlePreview=i,e||(this.focusedId=null),this._recomputeTargets())}setHoveredId(e){const t=e||null;return this.hoveredId===t?!1:(this.hoveredId=t,this._recomputeTargets(),!0)}setFocusedId(e){const t=e||null;return this.focusedId===t?!1:(this.focusedId=t,t&&this.scrollToEnsureVisible(t),this._recomputeTargets(),!0)}getWorldCenterOf(e,t){const i=this.findById(e);return i?(i.pivot.getWorldPosition(t),t):t.set(0,this.shelfY,0)}_clearRail(e,t=0){e.updateMatrix();const i=this.movingBounds.copy(this.cardBounds).applyMatrix4(e.matrix),a=this.railBounds.max,r=a.y+.003-i.min.y,s=t*Math.max(0,a.z+.09-i.min.z);if(e.position.z+=s,r<=0||i.max.y<this.railBounds.min.y-.003)return;const o=gn.smoothstep(i.min.z+s,a.z+.004,a.z+.082);e.position.y+=r*(1-o)}_recomputeTargets(){const e=this.hoveredId||this.focusedId,t=e&&e!==this.insertedId?this.findById(e):null,i=this.spec.shelfHover||{},a=this.spec.stagger||{};for(const r of this.slots){let s=0,o=0,l=0,c=1,h=0,f=0,d=0,p=0,_=1;if(t&&this.browseActive)if(r.id===t.id){const E=r.baseX+this.targetScrollX,u=Math.max(0,this.span*.42-.47);if(s=We(E*.84,-u,u)-E,o=(this.titlePreview?-.3:-.425)-Math.max(0,this.baseScale-1)*.43,l=.45,c=Math.min(this.titlePreview?1.74:2.02,this.span*1.22),this.phoneRow!=null||Lt()&&!this.titlePreview){const T=this.phoneRow==null,w=T?.29:this.titlePreview?.225:.258;s=-E,o=2.729*(.5-w)*(1-l/4.2)-this.shelfY,c=Math.min(c,T?2.37-this.baseScale:1.9)}h=-.18,f=-.28,d=.155,p=0,_=1.1}else{const E=r.colIndex-t.colIndex,u=Math.abs(E);if(_=this.inactiveDim,c=1-.085*this.baseScale,o=-.019,f=.365*Math.sign(E),u<=(i.maxAffectedNeighbors||a.maxAffectedNeighbors||4)){const m=Math.pow(i.pushFalloff||a.pushFalloff||.58,u-1),T=(i.pushDistanceX||.16)*m;s=Math.sign(E)*Math.min(T,this.fanTravel),d=-Math.sign(E)*(i.neighborTiltZ||.05)*m,p=(i.neighborDelayMs||a.neighborDelayMs||33)*u}}else t?r.id===t.id?(o=-.06,l=.25,c=1.28,_=1.08):_=.72:this.browseActive&&(_=.88);r.targetDim=_,p>0?(r.delayRemainingMs=p,r.pendingTargets={tx:s,ty:o,tz:l,ts:c,trx:h,try_:f,trz:d}):(r.delayRemainingMs=0,r.pendingTargets=null,r.targetPosX=s,r.targetPosY=o,r.targetPosZ=l,r.targetScl=c,r.targetRotX=h,r.targetRotY=f,r.targetRotZ=d)}}startInsertRitual(e,t,i,a,r={}){const s=this.findById(e);if(!s)return null;this.releaseInsertedCartridge();const o=new J;s.pivot.getWorldPosition(o);const l=s.pivot.rotation.clone();let c=s.pivot.scale.x;return r.from&&(o.copy(r.from.pos),l.copy(r.from.rot),c=r.from.scale),this.flyingShellMat.userData.glitter.value=s.shellMat.userData.glitter.value,this.flyingShellMat.color.copy(s.baseShellColor),this.flyingShellMat.userData.resin.value=s.shellMat.userData.resin.value,this.flyingShellMat.emissive.set(s.cartridge.accentColor||"#E8F700"),this.flyingShellMat.emissiveIntensity=.01*this.flyingShellMat.userData.resin.value,this.flyingShellMat.userData.offset.value=s.shellMat.userData.offset.value,this._copyLabel(this.flyingLabelMat,s.labelMat),this.flyingGroup.position.copy(o),this.flyingGroup.rotation.copy(l),this.flyingGroup.scale.setScalar(c),this.topScene.add(this.flyingGroup),this.flyingGroup.visible=!0,this._selectPhysical(s,t),this.insertAnim={cartId:s.id,cart:s.cartridge,startPos:o,startRot:l,startScale:c,endPos:i.clone(),consolePitchRad:a,timeline:r.timeline,seatDone:!1,dropCueFired:!1},s.cartridge}_copyLabel(e,t){e.userData.offset.value=t.userData.offset.value,e.userData.prism.value=t.userData.prism.value,e.map=t.map,e.needsUpdate=!0}_selectPhysical(e,t,i=!1){this.insertedId=e.id,this.seatedParent=t,this.reserved=!1,this.seatedShellMat.color.copy(e.baseShellColor);for(const a of["resin","glitter","offset"])this.seatedShellMat.userData[a].value=e.shellMat.userData[a].value;this._copyLabel(this.seatedLabelMat,e.labelMat),this._layout(i)}seatImmediate(e,t,i=!0){const a=this.findById(e);a&&(this.releaseInsertedCartridge(),this._selectPhysical(a,t,i),t&&this._mountSeated(t))}releaseInsertedCartridge(){this.flyingGroup.visible=!1,this.seatedGroup.visible=!1,this.seatedGroup.removeFromParent(),this.insertAnim=null,this.insertedId=null}_mountSeated(e,t=null){if(!e)return;this.seatedGroup.parent!==e&&e.add(this.seatedGroup);const i=typeof e.userData?.seatedOffsetY=="number"?e.userData.seatedOffsetY:-.022,a=typeof e.userData?.seatedOffsetZ=="number"?e.userData.seatedOffsetZ:-.01,r=t??e.userData?.seatedScale??1.23;this.seatedGroup.position.set(0,i,a),this.seatedGroup.rotation.set(0,Math.PI,0),this.seatedGroup.scale.setScalar(r),this.seatedGroup.visible=!0}setShelfRenderOrder(e){for(const t of this.slots)t.pivot.traverse(i=>{i.isMesh&&(i.renderOrder=e)})}update(e,t,i,a=!1){this.finish.glintTime.value=this.reducedMotion?0:t;const r=this.reducedMotion?1:1-Math.exp(-10*e);this.scrollX=we(this.scrollX,this.targetScrollX,r),this.rowGroup.position.x=this.scrollX;const s=this.spec.shelfHover||{},o=s.stiffness||290,l=s.damping||22,c=s.mass||1,h=Math.min(e,.033),f=this.reducedMotion?1:1-Math.exp(-e*15),d=this.labelSweep==null?1/0:performance.now()-this.labelSweep,p=this.slots.length-2;(this.reducedMotion||a||d>300+p*48)&&(this.labelSweep=null);const _=(u,m)=>Math.abs(u-m)<1e-4?m:we(u,m,f);this.baseScale=_(this.baseScale,this.scaleGoal),this.shelfY=this.phoneRow??1.15-(1-this.baseScale)*.118;const E=this.hoveredId||this.focusedId;for(const u of this.slots){u.baseX=_(u.baseX,u.goalX),u.pendingTargets&&(u.delayRemainingMs-=this.reducedMotion?1/0:e*1e3,u.delayRemainingMs<=0&&(u.targetPosX=u.pendingTargets.tx,u.targetPosY=u.pendingTargets.ty,u.targetPosZ=u.pendingTargets.tz,u.targetScl=u.pendingTargets.ts,u.targetRotX=u.pendingTargets.trx,u.targetRotY=u.pendingTargets.try_,u.targetRotZ=u.pendingTargets.trz,u.pendingTargets=null)),u.velX+=((u.targetPosX-u.posX)*o-u.velX*l)/c*h,u.posX+=u.velX*h,u.velY+=((u.targetPosY-u.posY)*o-u.velY*l)/c*h,u.posY+=u.velY*h,u.velZ+=((u.targetPosZ-u.posZ)*o-u.velZ*l)/c*h,u.posZ+=u.velZ*h,u.velScl+=((u.targetScl-u.scl)*o-u.velScl*l)/c*h,u.scl+=u.velScl*h,u.velRotX+=((u.targetRotX-u.rotX)*o-u.velRotX*l)/c*h,u.rotX+=u.velRotX*h,u.velRotY+=((u.targetRotY-u.rotY)*o-u.velRotY*l)/c*h,u.rotY+=u.velRotY*h,u.velRotZ+=((u.targetRotZ-u.rotZ)*o-u.velRotZ*l)/c*h,u.rotZ+=u.velRotZ*h,this.reducedMotion&&(u.posX=u.targetPosX,u.posY=u.targetPosY,u.posZ=u.targetPosZ,u.rotX=u.targetRotX,u.rotY=u.targetRotY,u.rotZ=u.targetRotZ,u.scl=u.targetScl,u.velX=u.velY=u.velZ=u.velRotX=u.velRotY=u.velRotZ=u.velScl=0);const m=gn.smoothstep(u.posZ,0,.145),T=gn.smoothstep(u.posZ,.085,.31);u.pivot.position.set(u.baseX+u.posX,this.shelfY+Math.max(-.019,u.posY)+Math.min(0,u.posY+.019)*T,Math.max(-.03,u.posZ));const w=this.labelSweep==null||this.browseActive&&u.id===E?0:Math.sin(Math.PI*We((d-(p-u.colIndex)*48)/300,0,1));u.pivot.rotation.set(u.rotX-.14*w,u.rotY+.16*w,u.rotZ);const I=(u.scl-1)*(u.scl>1?T:1);u.pivot.scale.setScalar(Math.max(.2,this.baseScale+I)),this._clearRail(u.pivot,m);const D=a?this.inactiveDim:u.targetDim??1;u.dimFactor=we(u.dimFactor,D,this.reducedMotion?1:1-Math.exp(-e*12));const A=u.dimFactor+.19*w;this._tmpColor.copy(u.baseShellColor).multiplyScalar(Math.min(1.15,A)),u.shellMat.color.copy(this._tmpColor),u.labelMat.color.copy(this._whiteColor).multiplyScalar(A*A);const N=u.id===E&&this.browseActive;if(u.shellMat.emissiveIntensity=we(u.shellMat.emissiveIntensity,N?.01*u.shellMat.userData.resin.value:0,We(e*12,0,1)),u.hiddenDetailMeshes&&u.hiddenDetailMeshes.length){const M=N;for(let C=0;C<u.hiddenDetailMeshes.length;C++)u.hiddenDetailMeshes[C].visible=M}}if(this.insertAnim){const u=this.insertAnim,{elapsedMs:m=0,flipMs:T,dropMs:w,snapMs:I}=u.timeline,D=T,A=D+w,N=A+I;this.seatedParent&&this.seatedParent.getWorldPosition(u.endPos);let M=1.23,C=-.022,b=-.01;this.seatedParent&&(this.seatedParent.getWorldScale(this._tmpVec),M=this._tmpVec.x*(this.seatedParent.userData?.seatedScale??1.23),C=(this.seatedParent.userData?.seatedOffsetY??-.022)*this._tmpVec.y,b=(this.seatedParent.userData?.seatedOffsetZ??-.01)*this._tmpVec.z);const y=Math.cos(u.consolePitchRad),O=Math.sin(u.consolePitchRad),V=-Math.sin(u.consolePitchRad),W=Math.cos(u.consolePitchRad),U=u.endPos.x,F=u.endPos.y+y*C+V*b,G=u.endPos.z+O*C+W*b,K=U,ce=.155*M-C,xe=F+y*ce,Ie=G+O*ce;if(m<D){const Se=We(m/T,0,1);if(u.turn){u.turn(Se),i?.("cart_flip_insert",Se);return}const Re=Pn(Se),$e=Math.sin(Se*Math.PI)*.45;this.flyingGroup.position.set(we(u.startPos.x,K,Re),we(u.startPos.y,xe,Re),we(u.startPos.z,Ie,Re)+$e),this.flyingGroup.rotation.set(we(u.startRot.x,u.consolePitchRad,Re),we(u.startRot.y,Math.PI,Re),we(u.startRot.z,0,Re)),this.flyingGroup.scale.setScalar(we(u.startScale,M,Re)),this._clearRail(this.flyingGroup),i&&i("cart_flip_insert",Se)}else if(m<A){u.dropCueFired||(this.bodyScene.add(this.flyingGroup),u.dropCueFired=!0,i&&i("drop_start",0));const Se=We((m-D)/w,0,1),Re=Pn(Se);this.flyingGroup.position.set(we(K,U,Re),we(xe,F,Re),we(Ie,G,Re)),this.flyingGroup.rotation.set(u.consolePitchRad,Math.PI,0),this.flyingGroup.scale.setScalar(M),i&&i("cart_drop",Se)}else if(m<N){const Se=We((m-A)/I,0,1),Re=Math.sin(Se*Math.PI)*.008*M;this.flyingGroup.position.set(U,F+y*Re,G+O*Re),this.flyingGroup.rotation.set(u.consolePitchRad,Math.PI,0),this.flyingGroup.scale.setScalar(M),this.flyingShellMat.emissiveIntensity=(1-Se)*.018*this.flyingShellMat.userData.resin.value,i&&i("cart_seat_snap",Se)}else u.seatDone||(u.seatDone=!0,this.flyingGroup.visible=!1,this._mountSeated(this.seatedParent),this.insertAnim=null,i&&i("cart_seated_done",1))}}getLoadedInfo(){return{modelFile:this.isFallback?"fallback-cartridge":this.modelFile,isFallback:this.isFallback}}dispose(){for(const e of this.slots)e.shellMat.dispose(),e.labelMat.dispose();this.slots=[],this.hitTargets=[],this.sharedShellGeo&&this.sharedShellGeo.dispose(),this.sharedShellAoMap&&this.sharedShellAoMap.dispose(),this.sharedLettering?.dispose(),this.finish.circuit.value?.dispose(),this.finish.circuit.value=null;for(const e of this.sharedExtraParts)e.geo.dispose(),e.ownedMat&&(e.mat.map&&e.mat.map!==this.finish.circuit.value&&e.mat.map.dispose(),e.mat.dispose());this.sharedExtraParts=[],this.sharedLabelGeo&&this.sharedLabelGeo.dispose(),this.backdropStrip&&(this.backdropStrip.geometry.dispose(),this.backdropStrip.material.dispose()),this.railsGroup.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()}),this.goldPinsMat.dispose(),this.railMat.dispose(),this.railAccentMat.dispose(),this.flyingShellMat.dispose(),this.flyingLabelMat.dispose(),this.seatedShellMat.dispose(),this.seatedLabelMat.dispose(),this.labelCache.dispose()}}function Jm(n){const e=new wt({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{seconds:{value:0}},vertexShader:`
      varying vec2 p;
      void main(){
        p=(uv-.5)*vec2(1.4,.84);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform float seconds;
      float hash(vec2 a){
        vec3 h=fract(a.xyx*vec3(.1031,.11369,.13787));
        h+=dot(h,h.yzx+19.19);
        return fract((h.x+h.y)*h.z);
      }
      float noise(vec2 v){
        vec2 i=floor(v),f=fract(v);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                   mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      float cloud(vec2 q){
        mat2 r=mat2(1.56,1.21,-1.21,1.56);
        float v=.54*noise(q);
        q=r*q+8.34; v+=.27*noise(q);
        q=r*q-2.81; v+=.13*noise(q);
        return v+.06*noise(r*q);
      }
      void main(){
        float t=seconds;
        vec2 q=p-vec2(.044*sin(t*7.-1.)+.25*p.y,0.);
        float age=t-.105-.40*p.y;
        vec2 drift=vec2(q.x,q.y-.77*t);
        vec2 swirl=vec2(noise(drift*8.+t),noise(drift*6.1-4.1))-.5;
        q+=swirl*(.035+.075*t);
        float puff=smoothstep(-.08,.045,age)*(1.-smoothstep(.12,.52,age));
        float width=.091+.092*smoothstep(-.29,.02,q.y);
        float jet=exp(-pow(abs(q.x)/width,2.)-pow(abs(q.y+.10)/.18,2.))*puff;
        float x=abs(q.x);
        float travel=t-.10-.57*x;
        float lift=.014+.26*max(0.,travel-.22);
        float edge=exp(-pow(abs(q.y-lift)/(.049+.099*t),2.));
        float curl=edge*smoothstep(-.025,.135,travel)*(1.-smoothstep(.18,.67,travel));
        curl*=1.-smoothstep(.26,.58,x);
        vec2 flow=vec2(x-.54*t,q.y-.28*t);
        float vapour=cloud(mix(drift,flow,smoothstep(-.16,.045,q.y))*10.+1.48*swirl);
        float veil=smoothstep(.19,.85,vapour);
        float alpha=(jet*.65+curl*.69)*(.21+veil)*smoothstep(0.,.055,t)
          *(1.-smoothstep(.53,.88,t))*(1.-smoothstep(.30,.41,abs(p.y)));
        vec3 tint=mix(vec3(.65,.79,.93),vec3(1.,.89,.73),1.-smoothstep(-.42,.20,p.x));
        gl_FragColor=vec4(tint,min(.58,alpha));
        #include <colorspace_fragment>
      }`}),t=new je(new en(1.4,.84),e);return t.name="Contact breath",t.renderOrder=32,t.visible=!1,n.add(t),t}function eg(n,e,t,i){n.visible=!0,n.material.uniforms.seconds.value=i/1e3,n.position.set(0,t.min.y+.009,0).applyQuaternion(e.quaternion).multiply(e.scale).add(e.position),n.rotation.z=e.rotation.z,n.scale.setScalar((t.max.x-t.min.x)*e.scale.x)}function Xn(n){return{pos:n.position.clone(),rot:n.rotation.clone(),scale:n.scale.x}}const vn=n=>Pn(We(n,0,1));function Gi(n,e,t=!1){const i=n.consoleRig;t&&!n.mist&&(n.mist=Jm(n.shelfScene),n.renderer.compile(n.mist,n.camera,n.shelfScene)),n.effects.cancel(),n.viewTween=null,n.peek=null,n.returning=!1,n._setHoveredId(null),n.shelf.setBrowseActive(!1),t||n.shelf.reserveReturn();const a=n.motionSpec.shelfHover?.consolePitchDeg??54,r=new J,s=new Ai,o=n.handoff.computeBrowseConsolePose(i,n.camera,a,r,s);n.transitionState={mode:"extract",targetId:e,repair:t,startWallMs:performance.now(),duration:Xa(n.experiments.swapSpeed).extractMs,origin:Xn(i.root),pos:r,rot:s,scale:o,seatY:n.shelf.seatedGroup.position.y},n.state="transition",n.phase="cart_eject",n.screenRenderer.begin("off"),n.shellMaterials.setLedState("off",n._elapsedSec),n._emitState(n.state,{phase:n.phase,sectionId:e})}function tg(n,e,t){const i=t*930/e.duration,{shelf:a,consoleRig:r}=n,s=a.seatedGroup,o=r.root,l=r.getSlotMount(),c=a.findById(a.insertedId),h=vn(i/310);if(o.position.lerpVectors(e.origin.pos,e.pos,h),o.scale.setScalar(we(e.origin.scale,e.scale,h)),o.rotation.set(we(e.origin.rot.x,e.rot.x,h),e.origin.rot.y*(1-h),e.origin.rot.z*(1-h)),i<245)return;if(e.pulled||(e.pulled=!0,n.onAudioCue("eject")),!e.free){if(s.position.y=we(e.seatY,.155*l.userData.seatedScale,vn((i-245)/260)),i<505)return;a.topScene.attach(s),e.free=Xn(s),e.free.rot.set(e.rot.x,Math.PI,0)}if(a.insertedId===Tt.id){const p=We((i-505)/650,0,1);return e.targetId?(Ka(n,e,p),p<1?void 0:(a.releaseInsertedCartridge(),n.transitionState=null,n.openSection(e.targetId))):zs(n,e,p)}const f=We((i-505)/425,0,1),d=vn(f);if(!e.turn||e.aspect!==n.camera.aspect){const p=c.pivot.getWorldPosition(new J);let _=c.pivot.getWorldScale(n._tmpVecB).x;e.aspect=n.camera.aspect,e.repair&&(p.set(0,e.aspect<.82?.34:.51,.48),_=Math.min(2.97,e.aspect*4));const E=u=>{s.position.lerpVectors(e.free.pos,p,u),s.position.z+=.31*Math.sin(Math.PI*u),s.rotation.set(we(e.free.rot.x,e.repair?-.66:0,u),Math.PI*(1-u),0),s.scale.setScalar(we(e.free.scale,_,u)),a._clearRail(s,Jt.evenTurn?We((s.position.z-.01)/.2,0,1):Math.sin(Math.PI*u))};e.turn=Jt.evenTurn?Oo(s,a.cardBounds,n.camera,E):E}if(e.turn(Jt.evenTurn?f:d),e.repair){const p=n.handoff.computeBootConsolePose(r,n.camera,n._tmpVecB,n._targetConsoleRot);n._tmpVecB.y=-.57,o.position.lerpVectors(e.pos,n._tmpVecB,d),o.rotation.x=e.rot.x*(1-d);const _=n.camera.aspect<.82,E=p*(_?1.04:.71);o.scale.setScalar(we(e.scale,E,d))}if(!(d<1)){if(e.repair){n._contact("contact_pins");return}a.releaseInsertedCartridge(),n.transitionState=null,e.targetId?n.openSection(e.targetId):zs(n,e,1)}}function Ka(n,e,t){const{shelf:i,camera:{aspect:a}}=n,r=i.seatedGroup,s=vn(t/.58),o=vn((t-.64)/.36),l=vn((t-.34)/.51),c=1-(1-o)**3,h=i.findById(Tt.id),f=e.pickup??Xn(h.pivot);r.position.copy(e.free.pos),r.position.x=we(e.free.pos.x,-(.07+.13*l)*Math.min(1,a),s),r.position.y=we(e.free.pos.y,.365+.04*l,s),r.position.z=we(e.free.pos.z,.76,s),r.position.lerp(f.pos,o),r.rotation.set(we(e.free.rot.x,-.18+.16*l,s)*(1-c),we(Math.PI,.16-.31*l,s)*(1-c),(.08+.12*l)*s*(1-c));const d=we(e.free.scale,Math.min(2.84,3.45*a),s),p=f.scale*(1-.15*gn.smoothstep(1-o,0,.18));r.scale.setScalar(we(d,p,c)),i._clearRail(r,We((r.position.z-.01)/.2,0,1))}function zs(n,e,t){const{shelf:i,consoleRig:a}=n,r=a.getSlotMount();n.screenRenderer.prepareLoadCard(Tt);const s=Xn(i.findById(Tt.id).pivot);i.insertedId!==Tt.id&&(i.seatImmediate(Tt.id,r,!1),e.seatY=i.seatedGroup.position.y,i.seatedGroup.position.y=.155*r.userData.seatedScale,i.topScene.attach(i.seatedGroup),e.free=Xn(i.seatedGroup),e.free.rot.set(e.rot.x,Math.PI,0));const{bootMs:o,labelMs:l}=Xa(n.experiments.swapSpeed),c=n.transitionState={mode:"menu",targetId:null,cart:Tt,free:e.free,seatY:e.seatY,pickup:s,origin:Xn(a.root),duration:e.duration,bootMs:o,labelMs:l,startWallMs:performance.now()-460*(1-t)*e.duration/930};Ka(n,c,t),n.phase="menu_insert",n._emitState("transition",{phase:n.phase})}function ng(n,e,t){const i=t*930/e.duration;if(i<460)return Ka(n,e,1-i/460);const{shelf:a,consoleRig:r}=n,s=r.getSlotMount();if(e.docked||(a._mountSeated(s),e.docked=!0,n.onAudioCue("slide")),a.seatedGroup.position.y=we(.155*s.userData.seatedScale,e.seatY,vn((i-460)/220)),i<680)return;e.struck||(e.struck=!0,n.onAudioCue("insert"),n.shellMaterials.setLedState("idle",n._elapsedSec));const o=vn((i-680)/250),l=n._cartridgePose(e,t-e.duration,n._tmpVecB);r.root.position.lerpVectors(e.origin.pos,n._tmpVecB,o),r.root.rotation.x=we(e.origin.rot.x,n._targetConsoleRot.x,o),r.root.scale.setScalar(we(e.origin.scale,l,o)),n._advanceCartridgeBoot(e,t-e.duration)}function ig(n,e,t){if(n.phase==="contact_fail"){if(t<325)return;if(e.ejectAt==null){const s=n.onAudioCue("not-again")||0;e.ejectAt=t+Math.max(760,s+120)}t>=e.ejectAt&&Gi(n,"contact",!0);return}const{shelf:i}=n,a=i.seatedGroup;if(n.phase==="contact_pins"){a.rotation.x=-.66-.12*vn(t/420),t>=610&&n._contact("contact_blow");return}if(n.phase!=="contact_blow")return;const r=We(t/900,0,1);e.startPitch==null&&(e.startPitch=a.rotation.x),a.rotation.x=e.startPitch-.105*Math.sin(Math.PI*r)+.12*vn((t-520)/380),a.rotation.z=.024*Math.sin(2*Math.PI*r),eg(n.mist,a,i.cardBounds,t),!(r<1)&&(n.contactClean=!0,n.openSection("contact",{from:Xn(a)}))}const Qa=`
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
    float offset=min(uRatio*.5,.91);
    return vec2(uv.x+offset,.5-uv.y);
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
`,zo=`
  float lines(vec2 uv){
    vec2 dist=abs(fract(uv+.5)-.5)/max(fwidth(uv),.001);
    return 1.-smoothstep(.05,1.,min(dist.x,dist.y));
  }
  float gridAt(vec2 m){return .4*lines(m)+.72*lines(m/5.);}
`,ag="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMTI1NCAxMjU0IiB3aWR0aD0iMTI1NCIgaGVpZ2h0PSIxMjU0Ij4NCiAgPHRpdGxlPlN1bmFtaSBQb3dlciDCtyBBQSBhbGthbGluZSDCtyBmbGF0IHNsZWV2ZTwvdGl0bGU+DQogIDxkZWZzPg0KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZm9pbCIgeDI9IjEiIHkyPSIwIj4NCiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiNmMDkwMTQiLz48c3RvcCBvZmZzZXQ9Ii4zNSIgc3RvcC1jb2xvcj0iI2ZmYmUyMSIvPjxzdG9wIG9mZnNldD0iLjkyIiBzdG9wLWNvbG9yPSIjZmZjYzM1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZGU3OTA2Ii8+DQogICAgPC9saW5lYXJHcmFkaWVudD4NCiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJsdWUiIHgyPSIxIiB5Mj0iLjE1Ij4NCiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwYzIzOGEiLz48c3RvcCBvZmZzZXQ9Ii40NSIgc3RvcC1jb2xvcj0iIzE3NGZlZCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzA2MzNjNCIvPg0KICAgIDwvbGluZWFyR3JhZGllbnQ+DQogICAgPGcgaWQ9ImxvZ28iIGZpbGwtcnVsZT0iZXZlbm9kZCI+DQogICAgICA8cGF0aCBkPSJNMTUxIDQ1MyAzMzUgMzI3IDE3MCAzMjkgMjY3IDIyMiA1MDkgMTgyIDI3NSAyOTFIMzk3TDQwOSAzMjIgMzk2IDM1MlEzODMgMzg0IDM0NyAzOTVaIi8+DQogICAgICA8cGF0aCBkPSJNNDUxIDIzNUg1MDBMNDYwIDM0NFE0NTQgMzYwIDQ2OCAzNjBINDkyUTUwNiAzNjAgNTExIDM0N0w1NTYgMjM1SDYwNkw1NTggMzY3UTU0MiA0MTEgNDkxIDQxMUg0MzJRMzg4IDQxMSA0MDMgMzY1WiIvPg0KICAgICAgPHBhdGggZD0iTTU2MCA0MTAgNjIyIDIzNUg2NjJMNjg1IDMyMiA3MTggMjM1SDc2N0w3MDUgNDEwSDY2Mkw2MzYgMzE2IDYwOCA0MTBaIi8+DQogICAgICA8cGF0aCBkPSJNNzA2IDQxMFE3NTcgMzExIDgyNiAyMzVIODgyTDg3OSA0MTBIODI5TDgzMiAzNzJINzgxTDc2MSA0MTBaTTgwMiAzMzJIODM0TDgzOSAyNzFaIi8+DQogICAgICA8cGF0aCBkPSJNODgyIDQxMCA5MzggMjM1SDk4OUwxMDA0IDMxMSAxMDc5IDIzNEgxMTMxTDEwNzEgNDEwSDEwMTlMMTA0MyAzMjYgOTc2IDM5OCA5NTMgMzI2IDkyNyA0MTBaIi8+DQogICAgICA8cGF0aCBkPSJNMTA4NSA0MDkgMTE0NSAyMzRIMTE5NUwxMTM1IDQwNloiLz4NCiAgICA8L2c+DQogICAgPHBhdGggaWQ9InBsdXMiIGQ9Ik0tNTIgLTE1SC0xNVYtNTJIMTVWLTE1SDUyVjE1SDE1VjUySC0xNVYxNUgtNTJaIi8+DQogICAgPHBhdGggaWQ9IkEiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTAgOTYgNTAgMEg3OEw4MyA5Nkg1OVY3NkgzNEwyNCA5NlpNNDQgNTZINTlMNTggMjNaIi8+DQogICAgPHBhdGggaWQ9InN0cmlwZXMiIHN0cm9rZT0iI2ZmZDM0NiIgc3Ryb2tlLXdpZHRoPSI2IiBkPSJNMTUxIDBIMTIyME0xNTEgMjJIMTIyME0xNTEgNDRIMTIyMCIvPg0KICAgIDxwYXR0ZXJuIGlkPSJiYXJzIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB3aWR0aD0iNzEiIGhlaWdodD0iOTAiPg0KICAgICAgPHBhdGggZmlsbD0iIzBhMTAyNCIgZD0iTTAgMGg0djkwSDB6TTYgMGg4djkwSDZ6TTE4IDBoMnY5MEgxOHpNMjMgMGg3djkwSDIzek0zOCAwaDN2OTBIMzh6TTQ0IDBoM3Y5MEg0NHpNNTEgMGgxMXY5MEg1MXpNNjYgMGgydjkwSDY2eiIvPg0KICAgIDwvcGF0dGVybj4NCiAgPC9kZWZzPg0KICA8cGF0aCBmaWxsPSIjMDgwZTMyIiBkPSJNMCAwSDEyNTRWMTI1NEgwWiIvPg0KICA8cGF0aCBmaWxsPSJ1cmwoI2ZvaWwpIiBkPSJNMCAwSDE1MlYxMjU0SDBaIi8+DQogIDxwYXRoIGZpbGw9IiNmZmRmNzMiIGQ9Ik0xNDEgMEgxNDZWMTI1NEgxNDFaIi8+DQogIDx1c2UgeGxpbms6aHJlZj0iI3BsdXMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgyIDM1Mykgc2NhbGUoLjg2KSIgZmlsbD0iIzA1MGExNyIvPg0KICA8dXNlIHhsaW5rOmhyZWY9IiNwbHVzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4MiA4NzUpIHNjYWxlKC44NikiIGZpbGw9IiMwNTBhMTciLz4NCiAgPHVzZSB4bGluazpocmVmPSIjc3RyaXBlcyIgeT0iMTA0Ii8+DQogIDx1c2UgeGxpbms6aHJlZj0iI3N0cmlwZXMiIHk9IjY0NSIvPg0KICA8cGF0aCBmaWxsPSJ1cmwoI2JsdWUpIiBkPSJNNDMwIDIzNFE3NDYgOTQgMTIyMCAxNVYzOVE4NjYgOTkgNjE0IDI1M1pNMTUxIDUwMFEyMDcgNjQyIDcwOCA1ODJMMTUxIDY0M1pNMTUxIDgxM1E1NTYgNjc2IDEyMjAgNzA1VjczMFE3MDAgNjkxIDE1MSA4MzRaIi8+DQogIDx1c2UgeGxpbms6aHJlZj0iI2xvZ28iIGZpbGw9IiNmZmZkZjMiLz4NCiAgPCEtLSBBTEtBTElORSAtLT4NCiAgPGcgZmlsbD0iI2ZmY2MyYiIgZmlsbC1ydWxlPSJldmVub2RkIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNzYgNDMyKSBza2V3WCgtMTYpIj4NCiAgICA8cGF0aCBkPSJNMTIgNDQgNDAgMEg1Nkw3NSA0NEg1OUw1NCAzNUgzNEwyOCA0NFpNNDAgMjZINTFMNDcgMTNaTTExMiAwSDEyNlYzNEgxNTNWNDRIMTEyWk0xOTIgMEgyMDZWMThMMjI4IDBIMjQ2TDIyMSAyMCAyMzggNDRIMjIwTDIwOCAyNyAyMDYgMjhWNDRIMTkyWiIvPg0KICAgIDxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI2MikiIGQ9Ik0xMiA0NCA0MCAwSDU2TDc1IDQ0SDU5TDU0IDM1SDM0TDI4IDQ0Wk00MCAyNkg1MUw0NyAxM1pNMTEyIDBIMTI2VjM0SDE1M1Y0NEgxMTJaIi8+DQogICAgPHBhdGggZD0iTTQ1MyAwSDQ2OFY0NEg0NTNaTTUwNSA0NFYwSDUyMEw1MzkgMjVWMEg1NTJWNDRINTM4TDUxOCAxOFY0NFpNNjAwIDBINjQ2VjEwSDYxNFYxN0g2NDJWMjdINjE0VjM0SDY0N1Y0NEg2MDBaIi8+DQogIDwvZz4NCiAgPGcgZmlsbD0iI2ZmZmRmMyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjY1IDUwMykgc2tld1goLTgpIHNjYWxlKC40NiAuNDIpIj4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNBIi8+PHVzZSB4bGluazpocmVmPSIjQSIgeD0iOTgiLz4NCiAgICA8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0zMDYgMEgzMzFWNzVIMzcwVjk2SDMwNlpNMzgzIDBINDMyUTQ2OCAwIDQ2MyAzNFE0NjEgNTMgNDQ1IDYwTDQ2MyA5Nkg0MzZMNDIxIDY1SDQwOFY5NkgzODNaTTQwOCAyMFY0Nkg0MjlRNDQ3IDMyIDQzMyAyMFpNNTUyIDYgNTQzIDI2UTUwOCAxMCA1MDIgNDJDNTc4IDEwIDU3NiAxMDIgNTE5IDk4UTQ2MyA5NiA0ODIgMzNRNDk2LTEzIDU1MiA2Wk01MDUgNjdDNTA2IDg4IDUzOSA4MSA1MzcgNjNDNTM1IDQ4IDUwNiA1MiA1MDUgNjdaTTY5MSAwSDcxNVY5Nkg2OTBWMjlMNjcwIDQwVjE3Wk03NDAgNzRINzYyVjk2SDc0MFpNNzk5IDBIODYyVjIxSDgxNUw4MTEgMzhDODk1IDE2IDg2NiAxMjMgNzg0IDkxTDc5MyA3MkM4NDggOTUgODUyIDM2IDgwMiA1N0w3ODcgNTFaTTg3OSAwSDkwNUw5MTYgNjUgOTUwIDBIOTc3TDkyNyA5Nkg4OTlaIi8+DQogIDwvZz4NCiAgPHBhdGggZmlsbD0iI2ZmYmQyMCIgZD0iTTY5MiA1OTYgMTIyMCAzNjMgMTA0NSA1MjIgMTIyMCA0NzAgNzgyIDcwNyA4NjggNjI4IDUwMSA3MTYgOTE4IDU4NSA4OTEgNjE3IDk5MyA1MTlaIi8+DQogIDxwYXRoIGZpbGw9IiNlZDM5MjAiIGQ9Ik05NjAgNjIyIDEyMjAgNTQxVjU3NloiLz4NCiAgPGcgZmlsbD0iI2ZmZmVmMyI+DQogICAgPHVzZSB4bGluazpocmVmPSIjbG9nbyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjA1IDcxMikgc2NhbGUoLjU1IC40NSkiLz4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNBIiB4PSI4OTgiIHk9IjgzNSIvPjx1c2UgeGxpbms6aHJlZj0iI0EiIHg9Ijk4MiIgeT0iODM1Ii8+DQogICAgPGcgc3Ryb2tlPSIjZmZmZWYzIiBzdHJva2Utd2lkdGg9IjYiIGZpbGw9Im5vbmUiPjxjaXJjbGUgY3g9IjIzNCIgY3k9Ijg4MiIgcj0iNDAiLz48Y2lyY2xlIGN4PSIxMTQxIiBjeT0iODgyIiByPSI0MCIvPjwvZz4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNwbHVzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMzQgODgyKSBzY2FsZSguNDcpIi8+DQogICAgPHBhdGggZD0iTTExMTUgODc1SDExNjdWODg5SDExMTVaIi8+DQogIDwvZz4NCiAgPHBhdGggZmlsbD0iI2U5MzIxNSIgZD0iTTMxOSA5NTIgMzcyIDkwN0g3NTlMNzI5IDk1MlpNNzQxIDk1MiA3NzEgOTA3SDc5MEw3NjAgOTUyWk03NzEgOTUyIDgwMSA5MDdIODE1TDc4NSA5NTJaTTc5NiA5NTIgODI2IDkwN0g4MzhMODA4IDk1MloiLz4NCiAgPGcgZmlsbD0iI2ZmZGMzNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDA0IDkxMykgc2tld1goLTIzKSBzY2FsZSgxLjIxIDEpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPg0KICAgIDxwYXRoIGQ9Ik0wIDBIMjNRNDQgMCA0MSAxMlE0MCAyNCAyMiAyNEgxMVYzMkgwWk0xMSA3VjE3SDIyUTM1IDEyIDI0IDdaTTY0IDE2QzY0LTcgMTA3LTcgMTA3IDE2UzY0IDM5IDY0IDE2Wk03NSAxNkM3NSAyOSA5NiAyOSA5NiAxNlM3NSAzIDc1IDE2Wk0xMjMgMEgxMzVMMTM5IDIwIDE0NyAwSDE1N0wxNjEgMjAgMTY5IDBIMTgxTDE2NiAzMkgxNTNMMTUwIDE0IDE0MyAzMkgxMjlaTTE5OSAwSDIzMVY3SDIwOVYxMkgyMjhWMTlIMjA5VjI1SDIzMVYzMkgxOTlaTTI0OCAwSDI3M0MyOTIgMCAyOTMgMTkgMjc5IDIxTDI4OSAzMkgyNzZMMjY3IDIySDI1OVYzMkgyNDhaTTI1OSA3VjE1SDI3MVEyODIgMTEgMjcxIDdaIi8+DQogIDwvZz4NCiAgPHBhdGggc3Ryb2tlPSIjZmZjNjI3IiBzdHJva2Utd2lkdGg9IjUiIGQ9Ik0xNTEgOTk1SDEyMjBNMTUxIDEyMjZIMTIyMCIvPg0KICA8ZyBmaWxsPSIjZWZmMmY3IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiPg0KICAgIDwhLS0gTm90byBTYW5zIEpQIEJsYWNrLCBvdXRsaW5lZCB0byBrZWVwIHRoZSBzbWFsbCBwcmludCBvbiB0aGUgZm9pbCBpbmRlcGVuZGVudCBvZiBzeXN0ZW0gZm9udHMuIC0tPgogICAgPGcgYXJpYS1sYWJlbD0i44Ki44Or44Kr44Oq5Lm+6Zu75rGgIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNjYgMTA5OCkgc2NhbGUoMC4xMDIgLTAuMTA5KSI+DQogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwKSIgZD0iTTk2OCA2NzdROTU5IDY2NiA5NDUgNjQ4UTkzMSA2MjkgOTIzIDYxN1E4OTggNTc1IDg2MCA1MjRRODIxIDQ3MiA3NzcgNDI0UTczMiAzNzYgNjg3IDM0M0w1NjIgNDQzUTU5MCA0NjEgNjE2IDQ4M1E2NDIgNTA0IDY2NCA1MjdRNjg2IDU1MCA3MDMgNTcxUTcxOSA1OTIgNzI3IDYwOFE3MTUgNjA4IDY4NyA2MDhRNjU4IDYwOCA2MTggNjA4UTU3OCA2MDggNTMyIDYwOFE0ODYgNjA4IDQ0MCA2MDhRMzk0IDYwOCAzNTMgNjA4UTMxMSA2MDggMjgwIDYwOFEyNDggNjA4IDIzMyA2MDhRMjAwIDYwOCAxNzMgNjA2UTE0NSA2MDQgMTA2IDYwMEwxMDYgNzY3UTEzNyA3NjMgMTY5IDc2MFEyMDAgNzU2IDIzMyA3NTZRMjQ4IDc1NiAyODEgNzU2UTMxNCA3NTYgMzU4IDc1NlE0MDIgNzU2IDQ1MiA3NTZRNTAxIDc1NiA1NTAgNzU2UTU5OSA3NTYgNjQxIDc1NlE2ODMgNzU2IDcxMyA3NTZRNzQyIDc1NiA3NTIgNzU2UTc2OSA3NTYgNzkzIDc1N1E4MTcgNzU4IDg0MCA3NjFRODYyIDc2MyA4NzIgNzY2Wk01NTYgNTQxUTU1NiA0NzEgNTU0IDQwM1E1NTIgMzM1IDU0MCAyNzFRNTI3IDIwNyA0OTggMTQ4UTQ2OSA4OCA0MTcgMzRRMzY0IC0yMCAyNzkgLTY3TDEzOCA0OFExNjQgNTcgMTkzIDcxUTIyMSA4NSAyNTIgMTA5UTI5NCAxNDEgMzIxIDE3NFEzNDcgMjA3IDM2MiAyNDZRMzc2IDI4NCAzODIgMzMyUTM4OCAzODAgMzg4IDQ0MVEzODggNDY3IDM4NyA0OTFRMzg1IDUxNCAzODAgNTQxWiIvPgogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5OTApIiBkPSJNNDkxIDIzUTQ5NSAzOSA0OTggNjFRNTAwIDgzIDUwMCAxMDZRNTAwIDExOCA1MDAgMTUxUTUwMCAxODMgNTAwIDIyOVE1MDAgMjc0IDUwMCAzMjdRNTAwIDM4MCA1MDAgNDM0UTUwMCA0ODggNTAwIDUzN1E1MDAgNTg1IDUwMCA2MjNRNTAwIDY2MSA1MDAgNjgwUTUwMCA3MTcgNDk2IDc0NVE0OTEgNzczIDQ5MSA3NzNMNjcxIDc3M1E2NzEgNzczIDY2NyA3NDVRNjYzIDcxNiA2NjMgNjc5UTY2MyA2NjAgNjYzIDYyOFE2NjMgNTk2IDY2MyA1NTZRNjYzIDUxNiA2NjMgNDcyUTY2MyA0MjggNjYzIDM4NVE2NjMgMzQyIDY2MyAzMDNRNjYzIDI2NCA2NjMgMjM0UTY2MyAyMDQgNjYzIDE4N1E3MDEgMjAzIDc0MCAyMzFRNzc5IDI1OSA4MTcgMjk3UTg1NCAzMzQgODg1IDM3OEw5NzggMjQ0UTkzOCAxOTMgODgwIDE0MVE4MjEgODkgNzU5IDQ2UTY5NiAyIDY0MCAtMjdRNjIyIC0zNyA2MTEgLTQ1UTYwMCAtNTQgNTkyIC02MFpNMjUgNDNROTMgOTAgMTM0IDE1NVExNzQgMjIwIDE5MyAyNzlRMjA0IDMxMCAyMTAgMzU3UTIxNSA0MDQgMjE4IDQ1OVEyMjEgNTEzIDIyMiA1NjhRMjIyIDYyMyAyMjIgNjcwUTIyMiA3MDUgMjE5IDcyOVEyMTYgNzUzIDIxMSA3NzNMMzg5IDc3M1EzODkgNzczIDM4NyA3NThRMzg1IDc0MiAzODMgNzE5UTM4MSA2OTYgMzgxIDY3MlEzODEgNjI2IDM4MCA1NjdRMzc5IDUwOCAzNzYgNDQ3UTM3MyAzODYgMzY4IDMzMlEzNjIgMjc3IDM1MiAyMzlRMzI5IDE1MiAyODQgNzhRMjM4IDQgMTczIC01NVoiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTk2MCkiIGQ9Ik01NDYgODExUTU0NCA3OTMgNTQyIDc2NFE1NDAgNzM1IDUzOSA3MTdRNTM1IDU3MCA1MTYgNDU1UTQ5NiAzMzkgNDU4IDI0OFE0MjAgMTU2IDM1OSA4MlEyOTcgOCAyMDkgLTU1TDY4IDU5UTEwMyA3OSAxNDMgMTA3UTE4MiAxMzQgMjE2IDE3MFEyNjYgMjIyIDI5OCAyODFRMzI5IDM0MCAzNDYgNDA3UTM2MyA0NzMgMzcwIDU1MFEzNzYgNjI2IDM3NiA3MTRRMzc2IDcyNSAzNzUgNzQ0UTM3NCA3NjIgMzcyIDc4MVEzNzAgNzk5IDM2OCA4MTFaTTg4MSA1OTNRODc5IDU4MSA4NzcgNTY0UTg3NCA1NDYgODc0IDUzOFE4NzMgNTA0IDg3MSA0NTRRODY4IDQwMyA4NjQgMzQ2UTg1OSAyODggODUzIDIzMVE4NDYgMTc0IDgzNyAxMjZRODI4IDc3IDgxNSA0NVE3OTkgNCA3NjYgLTE4UTczMiAtNDEgNjc1IC00MVE2MjkgLTQxIDU4NSAtMzhRNTQxIC0zNSA1MDYgLTMyTDQ4NyAxMzBRNTIyIDEyMyA1NTkgMTE5UTU5NSAxMTUgNjIzIDExNVE2NDkgMTE1IDY2MCAxMjRRNjcxIDEzMyA2NzggMTUyUTY4NSAxNjkgNjkxIDE5OFE2OTcgMjI3IDcwMiAyNjRRNzA2IDMwMCA3MTAgMzQwUTcxMyAzODAgNzE1IDQxOVE3MTYgNDU3IDcxNiA0OTBMMjUwIDQ5MFEyMjcgNDkwIDE4NiA0ODlRMTQ0IDQ4OCAxMDkgNDg1TDEwOSA2NDNRMTQ0IDYzOSAxODMgNjM3UTIyMiA2MzUgMjUwIDYzNUw2OTUgNjM1UTcxNCA2MzUgNzM2IDYzN1E3NTcgNjM5IDc3OCA2NDNaIi8+CiAgICAgIDxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI5NjApIiBkPSJNODE4IDc4NlE4MTcgNzY0IDgxNiA3MzhRODE0IDcxMSA4MTQgNjc4UTgxNCA2NDkgODE0IDYwOVE4MTQgNTY4IDgxNCA1MjhRODE0IDQ4OCA4MTQgNDYwUTgxNCAzODUgODA2IDMyN1E3OTcgMjY5IDc4MSAyMjRRNzY1IDE3OSA3NDMgMTQ0UTcyMCAxMDkgNjkxIDc5UTY1OCA0NCA2MTUgMTZRNTcxIC0xMyA1MjcgLTMzUTQ4MyAtNTMgNDQ2IC02NUwzMTkgNjlRMzk3IDg2IDQ1NyAxMTZRNTE2IDE0NSA1NjEgMTkxUTU4NiAyMTggNjAyIDI0NlE2MTggMjczIDYyNyAzMDZRNjM1IDMzOCA2MzkgMzc5UTY0MiA0MTkgNjQyIDQ3MVE2NDIgNTAwIDY0MiA1MzlRNjQyIDU3OCA2NDIgNjE2UTY0MiA2NTQgNjQyIDY3OFE2NDIgNzExIDY0MCA3MzhRNjM4IDc2NCA2MzUgNzg2Wk0zNTUgNzc3UTM1NCA3NTggMzUzIDc0MlEzNTEgNzI1IDM1MSA2OThRMzUxIDY4NSAzNTEgNjYwUTM1MSA2MzQgMzUxIDYwMVEzNTEgNTY4IDM1MSA1MzNRMzUxIDQ5NyAzNTEgNDYzUTM1MSA0MjkgMzUxIDQwMlEzNTEgMzc0IDM1MSAzNThRMzUxIDMzOSAzNTMgMzEyUTM1NCAyODUgMzU1IDI2NUwxNzkgMjY1UTE4MCAyODAgMTgyIDMwOFExODQgMzM2IDE4NCAzNTlRMTg0IDM3NSAxODQgNDAzUTE4NCA0MzAgMTg0IDQ2NFExODQgNDk4IDE4NCA1MzRRMTg0IDU2OSAxODQgNjAyUTE4NCA2MzQgMTg0IDY2MFExODQgNjg1IDE4NCA2OThRMTg0IDcxMiAxODMgNzM1UTE4MiA3NTggMTgwIDc3N1oiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzk2MCkiIGQ9Ik01NjAgNDk2TDgwOCA0OTZMODA4IDM2N0w1NjAgMzY3Wk01OTMgODU0TDczNyA4MjVRNzEyIDcxMyA2NjYgNjEzUTYyMCA1MTIgNTYwIDQ0NlE1NDggNDU5IDUyOCA0NzhRNTA3IDQ5NyA0ODUgNTE2UTQ2MyA1MzQgNDQ3IDU0NVE1MDEgNTk4IDUzOCA2ODFRNTc1IDc2MyA1OTMgODU0Wk02MjggNzEzTDk2NiA3MTNMOTY2IDU4MEw1NjIgNTgwWk03ODMgNDk2TDgwNyA0OTZMODM5IDQ5OEw5MzIgNDYxUTkzMCA0NTUgOTI3IDQ0N1E5MjQgNDM5IDkxOSA0MzNRODQ5IDM1MSA4MDMgMjk1UTc1NiAyMzggNzI5IDIwMVE3MDEgMTY0IDY4OCAxNDJRNjc0IDExOSA2NzAgMTA1UTY2NiA5MSA2NjYgODFRNjY2IDY2IDY3OCA2MFE2ODkgNTQgNzExIDU0TDgyMiA1NFE4MzYgNTQgODQ1IDYyUTg1MyA3MCA4NTggOTdRODYyIDEyNCA4NjMgMTgxUTg5MiAxNjUgOTI0IDE1NFE5NTUgMTQyIDk4NSAxMzZROTc5IDQ2IDk2MCAtMlE5NDAgLTUwIDkwNiAtNjhRODcxIC04NiA4MTggLTg2TDcwOCAtODZRNjEwIC04NiA1NjUgLTQ2UTUxOSAtNyA1MTkgNTdRNTE5IDc2IDUyMyA5N1E1MjYgMTE4IDU0MCAxNDlRNTUzIDE3OSA1ODIgMjI1UTYxMCAyNzAgNjU5IDMzNlE3MDggNDAyIDc4MyA0OTZaTTE5OCA4NTVMMzM5IDg1NUwzMzkgNTU4TDE5OCA1NThaTTE5OCAzMDZMMzM5IDMwNkwzMzkgLTk1TDE5OCAtOTVaTTE4NiAzNzBMMTg2IDMzNEwzNTUgMzM0TDM1NSAzNzBaTTE4NiA1MDBMMTg2IDQ2NUwzNTUgNDY1TDM1NSA1MDBaTTU4IDYwMkw0ODkgNjAyTDQ4OSAyMzJMNTggMjMyWk00MSA3NzBMNDk2IDc3MEw0OTYgNjQ0TDQxIDY0NFpNMjkgMTkwTDUwMiAxOTBMNTAyIDYxTDI5IDYxWiIvPgogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0OTYwKSIgZD0iTTIxNyAyNTNMNzY3IDI1M0w3NjcgMTcwTDIxNyAxNzBaTTIxNyAzNzlMODUxIDM3OUw4NTEgNDVMMjE3IDQ1TDIxNyAxNDBMNzA3IDE0MEw3MDcgMjg0TDIxNyAyODRaTTQxOCAzMjVMNTU3IDMyNUw1NTcgNThRNTU3IDI5IDU3MCAyMlE1ODMgMTQgNjI3IDE0UTYzNSAxNCA2NTIgMTRRNjY5IDE0IDY5MCAxNFE3MTEgMTQgNzMyIDE0UTc1MyAxNCA3NzEgMTRRNzg5IDE0IDc5OSAxNFE4MjMgMTQgODM2IDIxUTg0OSAyNyA4NTUgNDdRODYxIDY2IDg2NCAxMDRRODg2IDg5IDkyMSA3N1E5NTYgNjQgOTg0IDU5UTk3NiAtMSA5NTggLTM0UTk0MCAtNjggOTA1IC04MVE4NzAgLTk1IDgxMSAtOTVRODAxIC05NSA3ODEgLTk1UTc2MSAtOTUgNzM3IC05NVE3MTIgLTk1IDY4OCAtOTVRNjYzIC05NSA2NDMgLTk1UTYyMyAtOTUgNjEzIC05NVE1MzggLTk1IDQ5NSAtODFRNDUyIC02OCA0MzUgLTM1UTQxOCAtMiA0MTggNTdaTTE0NSAzNzlMMjg0IDM3OUwyODQgNUwxNDUgNVpNMTI0IDgyM0w4NzIgODIzTDg3MiA3MThMMTI0IDcxOFpNMjA5IDU3OEwzOTkgNTc4TDM5OSA1MDNMMjA5IDUwM1pNMTkxIDQ4MEwzOTkgNDgwTDM5OSA0MDRMMTkxIDQwNFpNNTk3IDQ4MEw4MDUgNDgwTDgwNSA0MDRMNTk3IDQwNFpNNTk3IDU3OEw3ODIgNTc4TDc4MiA1MDNMNTk3IDUwM1pNNDI2IDc4MEw1NjggNzgwTDU2OCA0MDJMNDI2IDQwMlpNNTAgNjk0TDk1MiA2OTRMOTUyIDQ4NEw4MTggNDg0TDgxOCA2MDBMMTc4IDYwMEwxNzggNDg0TDUwIDQ4NFoiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTk2MCkiIGQ9Ik01OTEgODQ5TDczNCA4NDlMNzM0IDE1MUw1OTEgMTUxWk0yODAgNDY4TDg0MiA2OTBMODk4IDU2NEwzMzcgMzQwWk0zNzggNzQ0TDUyMiA3NDRMNTIyIDEyMFE1MjIgODkgNTI3IDc1UTUzMSA2MCA1NDcgNTZRNTYyIDUxIDU5MyA1MVE2MDIgNTEgNjIwIDUxUTYzNyA1MSA2NTkgNTFRNjgwIDUxIDcwMiA1MVE3MjQgNTEgNzQyIDUxUTc1OSA1MSA3NjggNTFRNzk3IDUxIDgxMiA2MVE4MjcgNzEgODM0IDEwMFE4NDEgMTI5IDg0NSAxODRRODcxIDE2OCA5MTAgMTUyUTk0OCAxMzUgOTc4IDEyOVE5NjkgNTEgOTQ5IDVROTI5IC00MiA4OTAgLTYyUTg1MCAtODIgNzgyIC04MlE3NzEgLTgyIDc1MCAtODJRNzI5IC04MiA3MDQgLTgyUTY3OSAtODIgNjU1IC04MlE2MzAgLTgyIDYxMCAtODJRNTkwIC04MiA1NzkgLTgyUTUwMCAtODIgNDU3IC02NFE0MTMgLTQ3IDM5NiAtMlEzNzggNDIgMzc4IDEyMVpNODA1IDY3MEw3OTggNjcwTDgyMSA2ODVMODQ3IDcwM0w5NDkgNjY1TDk0NCA2NDNROTQ0IDU1NyA5NDMgNDkzUTk0MiA0MjkgOTQxIDM4NlE5NDAgMzQzIDkzOCAzMjFROTM2IDI4MSA5MjMgMjU3UTkwOSAyMzIgODgzIDIxOFE4NTggMjA1IDgyNCAyMDJRNzkwIDE5OCA3NjAgMTk4UTc1OCAyMzAgNzUwIDI3MVE3NDEgMzExIDcyOSAzMzVRNzQzIDMzNCA3NTkgMzM0UTc3NCAzMzMgNzgyIDMzM1E3OTAgMzMzIDc5NSAzMzdRODAwIDM0MCA4MDIgMzUyUTgwMyAzNjEgODA0IDM5NFE4MDQgNDI2IDgwNSA0OTNRODA1IDU1OSA4MDUgNjcwWk04NSA3MzdMMTY1IDg0NVExOTUgODM0IDIyOSA4MTlRMjYyIDgwMyAyOTMgNzg2UTMyNCA3NjggMzQ0IDc1MUwyNTggNjMyUTI0MSA2NDkgMjEyIDY2OVExODIgNjg4IDE0OSA3MDZRMTE1IDcyNCA4NSA3MzdaTTI1IDQ1OUwxMDAgNTY5UTEzMCA1NTkgMTY0IDU0NFExOTcgNTI5IDIyOCA1MTNRMjU5IDQ5NiAyNzkgNDgwTDE5OSAzNjBRMTgxIDM3NiAxNTIgMzk0UTEyMiA0MTIgODkgNDMwUTU1IDQ0NyAyNSA0NTlaTTYxIDE0UTg1IDUyIDExNCAxMDNRMTQyIDE1MyAxNzIgMjExUTIwMiAyNjggMjI5IDMyNkwzNDEgMjM1UTMxOCAxODMgMjkzIDEzMFEyNjggNzYgMjQyIDI0UTIxNiAtMjggMTg5IC03OFoiLz4KICAgIDwvZz4KICAgIDxwYXRoIGZpbGw9IiNmZmNhMzIiIGQ9Ik04ODAgMTAwNkgxMTIyVjExMTJIODgwWiBNMTEzMyAxMDA2SDExNjBWMTExMkgxMTMzWiBNMTE3MCAxMDA2SDExODZWMTExMkgxMTcwWiBNMTE5NiAxMDA2SDEyMDVWMTExMkgxMTk2WiIvPg0KICAgIDxnIGZpbGw9IiMwNzBlMzAiPgogICAgPGcgYXJpYS1sYWJlbD0i5Y2YM+W9oiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODkzIDEwOTApIHNjYWxlKDAuMDgzIC0wLjA4NikiPg0KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCkiIGQ9Ik00MjMgNjEzTDU3MyA2MTNMNTczIC05NEw0MjMgLTk0Wk0yNzIgNDEwTDI3MiAzNjRMNzMxIDM2NEw3MzEgNDEwWk0yNzIgNTY1TDI3MiA1MTlMNzMxIDUxOUw3MzEgNTY1Wk0xMzAgNjgyTDg4MSA2ODJMODgxIDI0NkwxMzAgMjQ2Wk00NCAxOTZMOTU4IDE5Nkw5NTggNjJMNDQgNjJaTTEzMiA3OTdMMjU4IDg1M1EyODUgODIyIDMxNCA3ODNRMzQzIDc0MyAzNTggNzEzTDIyNCA2NTBRMjEyIDY4MCAxODUgNzIyUTE1OCA3NjMgMTMyIDc5N1pNMzczIDgxMUw1MDMgODYxUTUyOSA4MjcgNTU2IDc4NlE1ODIgNzQ1IDU5NSA3MTNMNDU2IDY1OFE0NDYgNjg5IDQyMiA3MzJRMzk4IDc3NSAzNzMgODExWk03NDIgODU2TDkwNSA4MTBRODcyIDc1OSA4MzkgNzEyUTgwNiA2NjUgNzgwIDYzM0w2NTAgNjc2UTY2NyA3MDEgNjg1IDczMlE3MDIgNzYzIDcxNyA3OTZRNzMyIDgyOCA3NDIgODU2WiIvPgogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDAwKSIgZD0iTTI3OSAtMTRRMjIwIC0xNCAxNzMgLTFRMTI1IDEyIDg4IDM2UTUxIDU5IDI0IDkwTDEwNiAyMDJRMTQwIDE3MSAxNzkgMTUxUTIxOCAxMzAgMjYxIDEzMFEyOTYgMTMwIDMyMiAxNDBRMzQ3IDE0OSAzNjEgMTY4UTM3NSAxODcgMzc1IDIxNVEzNzUgMjQ3IDM2MCAyNzBRMzQ1IDI5MyAzMDQgMzA1UTI2MyAzMTcgMTg1IDMxN0wxODUgNDQzUTI0OSA0NDMgMjg1IDQ1NVEzMjEgNDY3IDMzNyA0ODlRMzUyIDUxMSAzNTIgNTQwUTM1MiA1NzggMzMwIDU5OVEzMDggNjE5IDI2NyA2MTlRMjMwIDYxOSAxOTkgNjAzUTE2OCA1ODcgMTM0IDU1N0w0NCA2NjZROTYgNzEwIDE1MyA3MzRRMjA5IDc1OCAyNzUgNzU4UTM1MiA3NTggNDEwIDczNVE0NjcgNzExIDQ5OSA2NjZRNTMwIDYyMCA1MzAgNTUzUTUzMCA0OTggNTAwIDQ1NlE0NzAgNDEzIDQxMSAzODlMNDExIDM4NFE0NTIgMzcyIDQ4NSAzNDhRNTE3IDMyMyA1MzYgMjg3UTU1NCAyNTEgNTU0IDIwM1E1NTQgMTM0IDUxNiA4NlE0NzggMzcgNDE2IDEyUTM1MyAtMTQgMjc5IC0xNFoiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTYwOSkiIGQ9Ik00NiA3OThMNTc4IDc5OEw1NzggNjY0TDQ2IDY2NFpNMjcgNDcyTDU5MCA0NzJMNTkwIDMzOEwyNyAzMzhaTTM1OCA3NjFMNTAwIDc2MUw1MDAgLTk0TDM1OCAtOTRaTTEzNCA3NjJMMjY5IDc2MkwyNjkgNDE3UTI2OSAzMjQgMjYwIDIzMVEyNTAgMTM3IDIxOCA1MlExODUgLTM0IDExNyAtMTA0UTEwNiAtODkgODcgLTY5UTY4IC01MCA0OCAtMzJRMjcgLTE0IDEwIC00UTY2IDU0IDkyIDEyM1ExMTggMTkyIDEyNiAyNjdRMTM0IDM0MiAxMzQgNDE4Wk04MDkgODQyTDk0NyA3ODZROTA5IDczNSA4NjMgNjg5UTgxNiA2NDIgNzY1IDYwM1E3MTMgNTY0IDY2MCA1MzNRNjQzIDU1NyA2MTUgNTg2UTU4NiA2MTUgNTU4IDYzNlE2MDQgNjU5IDY1MiA2OTJRNjk5IDcyNCA3NDEgNzYzUTc4MyA4MDIgODA5IDg0MlpNODI1IDU2Nkw5NTggNTExUTkyMCA0NTkgODc0IDQxMVE4MjcgMzYyIDc3NyAzMjFRNzI2IDI3OSA2NzUgMjQ2UTY1OCAyNjkgNjMwIDI5OFE2MDEgMzI3IDU3NCAzNDhRNjE5IDM3MyA2NjcgNDA4UTcxNCA0NDIgNzU2IDQ4M1E3OTggNTI0IDgyNSA1NjZaTTgzOSAzMDJMOTc4IDI0OVE5MzYgMTc0IDg4MSAxMTJRODI1IDQ5IDc2MCAtMlE2OTUgLTUzIDYyMyAtOTJRNjA3IC02NCA1NzkgLTMwUTU1MCAzIDUyMiAyNlE1ODYgNTUgNjQ2IDk2UTcwNiAxMzcgNzU3IDE4OVE4MDcgMjQxIDgzOSAzMDJaIi8+CiAgICA8L2c+CiAgICA8L2c+CiAgICA8cGF0aCBkPSJNMTY0IDExMjJIMTIwNSIgc3Ryb2tlPSIjZWZmMmY3IiBzdHJva2Utd2lkdGg9IjMiLz4KICAgIDxnIGZvbnQtc2l6ZT0iMjMiPgogICAgICA8dGV4dCB4PSIxNzUiIHk9IjExNTEiIGZvbnQtd2VpZ2h0PSJib2xkIj5MUjYgKEFNMykgIDEuNSBWICAg4oCiICAgU1VOQU1JICAgLyAgIFMtMDY8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjE3NSIgeT0iMTE4MCI+Q0FVVElPTiAgIEluc2VydCBjb3JyZWN0bHkgKCsv4oCTKS4gRG8gbm90IHJlY2hhcmdlLDwvdGV4dD4KICAgICAgPHRleHQgeD0iMTc1IiB5PSIxMjA5Ij5zaG9ydCBjaXJjdWl0IG9yIGRpc3Bvc2Ugb2YgaW4gZmlyZS4gS2VlcCBhd2F5IGZyb20gY2hpbGRyZW4uPC90ZXh0PgogICAgPC9nPgogICAgPHBhdGggZD0iTTkzMyAxMTMySDEyMDVWMTIxNUg5MzNaIi8+CiAgICA8cmVjdCBmaWxsPSJ1cmwoI2JhcnMpIiB4PSI5NDQiIHk9IjExMzgiIHdpZHRoPSIyNTAiIGhlaWdodD0iNDgiLz4KICAgIDx0ZXh0IHg9Ijk1MCIgeT0iMTIwOCIgZm9udC1zaXplPSIyMiIgbGV0dGVyLXNwYWNpbmc9IjQiIGZpbGw9IiMwODBlMzIiPjAgMDEyNTQ2IDA5OTM1PC90ZXh0Pg0KICA8L2c+DQogIDxwYXRoIGZpbGw9IiNjY2QwZGMiIGQ9Ik0xMjE4IDBIMTI1NFYxMjU0SDEyMThaIi8+DQo8L3N2Zz4NCg==",rg=`
  varying vec3 vN, vPos, vEye, vLocalEye, vLocalNormal;
  void main(){
    vLocalNormal=normal;vN=normalMatrix*normal;vPos=position;
    vec4 p=modelViewMatrix*vec4(position,1.);
    vEye=-p.xyz;
    // Props have uniform world scale. Project the eye into the mould frame.
    vLocalEye=vEye*mat3(modelViewMatrix);
    gl_Position=projectionMatrix*p;
  }
`,sg=`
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
`;function og(){const n=document.createElement("canvas");n.width=1024,n.height=1344;const e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,1024,1344),e.translate(512,672);let t=3917;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,a=()=>i()+i()+i()-1.5;e.lineCap="round",e.globalCompositeOperation="lighter";function r(o,l,c,h,f,d,p){e.save(),e.translate(o,l),e.rotate(c);for(let _=0;_<h;_++){const E=a()*d*.56,u=a()*f,m=d*(.045+.73*i()**2),T=a()*.19+p*E/d,w=p*m*m/(2*d)+a()*m*.02,I=.06+i()**4*.42,D=.46+i()**2*.94;for(const A of[1,-1]){const N=u+A*D*.41;e.strokeStyle=A>0?"#ff0000":"#00ff00",e.lineWidth=D,e.globalAlpha=I,e.beginPath(),e.moveTo(E,N),e.quadraticCurveTo(E+m*.5,N+m*T*.5,E+m,N+m*T+w),e.stroke()}}e.restore()}r(-135,340,-.26,430,193,225,.35),r(237,332,.75,245,160,140,-.42),r(330,487,-.48,155,89,148,.75),r(83,-305,.31,305,195,184,-.38),r(420,-340,1.46,173,67,101,.28);for(const o of[-1,1]){r(-295,o*491,.27,154,134,135,.52);for(let l=0;l<19;l++)r(822*(i()-.5),o*(86+475*i()),i()*Math.PI,10+i()*25,19+i()*45,27+i()*87,a()*.68)}const s=new hi(n);return s.flipY=!1,s}const lg=`
  ${Qa}
  ${zo}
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
    float hot=beam*(1.-.75*shade);
    vec3 key=vec3(1.,.69,.37),sky=vec3(.57,.78,.89);

    // Catch a broad window on the slightly frosted lid and thin streaks
    // on the moulded bevels. The opposite wall reflects the dark room.
    vec2 pane=r.xy+vec2(.448,-.094)+p*vec2(.105,.17)+uDrift*2.;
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
    float kick=right*lobe(rel.y+.4,.16);
    // Catch the upstream beam where the curved wall turns into the tray.
    // The taper gathers it into a narrow return and a softer spill.
    float incoming=sunlight(ray-vec2(.064,.089)/uClasp.z,.74);
    float pool=(1.-lid)*lobe(rel.x-.414,.112)*lobe(rel.y+.42,.19)*(.62+.76*incoming);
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
    float power=(.12+.88*uReveal+.25*uFlare)*(1.-.25*uRead*(1.-uBrowse));
    gl_FragColor=vec4(max(vec3(0.),color)*power,clamp(opacity,.12,.91));
    #include <colorspace_fragment>
  }
`,cg=`
  ${sg}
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
`;function Gs(n,e,t){const i=new yt({map:e,metalness:.32,roughness:.34});return i.onBeforeCompile=a=>{a.uniforms.phase={value:n},a.uniforms.turn={value:t},a.vertexShader=`varying vec3 vCell;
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
roughnessFactor=mix(.28+.07*n+.17*chip-.054*foil,.235,metal);`)},i}async function dg(n){const[{scene:e},t]=await Promise.all([new Za().loadAsync(Ci("models/player-desk.glb")),new Wa().loadAsync(ag)]);t.name="AA · Sunami Power",t.colorSpace=tn,t.wrapT=jn,t.anisotropy=4,n.disposables.push(t);const i={cell:e.getObjectByName("Cell").geometry,protector:e.getObjectByName("Protector").geometry};e.traverse(D=>D.material?.dispose());const{backdrop:a,disposables:r}=n,s=new Pt;s.name="PlayerDesk",a.add(s);const o=a.material.uniforms,l=(D,A={})=>new wt({uniforms:{...o,...A},vertexShader:rg,fragmentShader:D,transparent:!0,depthWrite:!1,toneMapped:!1}),c=(D,A,N,M)=>{const C=new je(A,N);return C.name=D,M.add(C),r.includes(A)||r.push(A),r.push(N),C},h=[],f=(D,A,N,M,C,b,y,O,V)=>{const W=new Pt;s.add(W),W.name=D,h.push({holder:W,x:A,y:N,angle:M}),W.rotation.z=M;const U=D==="Protector",F=l(cg,{uHalf:{value:new Qe(C/2,b/2)},uClear:{value:+U}}),G=c(D+"Shade",new en(C+.226,b+.193),F,W);G.renderOrder=-19;const K=c(D+"Body",y,O,W);K.position.z=U?.001:C/2,K.scale.setScalar(V),U&&(K.renderOrder=-16)},d=og();r.push(d);const p=.288,_={value:0};f("Protector",-.802,.046,.143,p,p*2.272,i.protector,l(lg,{uWearMap:{value:d},uMatGap:_}),p),f("CellA",.727,-.093,-.215,.073,.26,i.cell,Gs(7,t,.272),.26),f("CellB",.684,-.352,Math.PI-.98,.073,.26,i.cell,Gs(51,t,.891),.26);const E=new Yc(new J(.54,.54,.01),new J(.599,.239,.01),new J(.674,.168,.01),new J(1.48,.132,.01)),u=new jc(E,44,.0075,12,!1),m=c("LinkLead",u,new yt({color:6841441,roughness:.61}),s),T=c("LeadShadow",u,new $t({color:66563,opacity:.58,transparent:!0,depthWrite:!1}),s);T.renderOrder=-18;const w=h[0].holder,I=[[-.29,.235,-.27,.73],[.266,-.277,-.32,.74],[.39,-.271,Math.PI-.58,.76]];n.projectCase=()=>{const D=w.scale.x,A=D*p,N=Math.cos(w.rotation.z),M=Math.sin(w.rotation.z),C=w.position.x+1.136*A*M,b=w.position.y-1.136*A*N;o.uPixelWidth.value=1/(D*n.renderer.domElement.height),o.uClasp.value.set(C,b,1/D),o.uCorner.value.set(C+.48*A*N,b+.48*A*M)},n.placeDesk=(D,A)=>{const N=D<1.49,M=N?Math.min(.845,D*.86):1,C=Math.max(0,D/2-.9),b=D<=1&&Lt();for(const[y,{holder:O,x:V,y:W,angle:U}]of h.entries()){if(b){const F=Math.min(D,.56),[G,K,ce,xe]=I[y];O.rotation.z=ce,O.scale.setScalar(F*xe),O.position.set(G*D,K,.001);continue}if(O.rotation.z=U,O.scale.setScalar(y===0?M*.94:M),N){const F=D<1.03,G=y===0?-.5*D-(F?-.017:.054)*M:.5*D+((y===1?-.145:-.188)+(F?0:.087))*M,K=y===0?F?.154:.106:(F?-.395:-.382)+(y===1?.253:.003)*M;O.position.set(G,K,.001)}else{const F=Math.max(0,1.6-D);O.position.set(V+Math.sign(V)*(C*.55-F*(y===0?.49:.235)),W,.001)}}_.value=(.001/A+.001+.001*w.scale.x)/(w.scale.x*p),n.projectCase(),m.position.x=N?D*.5-.856:C*.55,m.position.y=N?.07:0,T.position.set(m.position.x+.005,m.position.y-.008,-.009),s.scale.set(1/D,1,A),s.position.set(-o.uDrift.value.x/D,-o.uDrift.value.y,.001)}}const ug=`
  varying vec2 vUv;
  ${Qa}
  ${zo}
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
        float tray=1.-step(0.,local.y);
        float flank=smoothstep(.084,.131,rel.x);
        gathered+=vec3(.032,.143,.126)*spot((sd-.003)/.008)*spot((rel.y-.029)/.019)*flank*tray;
        gathered+=vec3(.005,.31,.26)*spot((sd+.001)/.004)*spot((rel.y-.014)/.022)*flank;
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
    }
    col*=shadow*(.13+.87*uReveal+.51*uFlare);
    col*=.43+.57*smoothstep(.333,.39,.8-p.y);
    col*=1.-.23*uRead*(1.-uBrowse);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
  }`,fg=`
  varying vec2 vUv;
  ${Qa}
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
  }`;function hg(n){const e=new en(1,1),t={uPixelWidth:{value:0},uClasp:{value:new J},uCorner:{value:new Qe},uDrift:{value:new Qe},uDevice:{value:new Et},uRatio:{value:1},uReveal:{value:0},uFlare:{value:0},uRead:{value:0},uBrowse:{value:0},uTime:{value:0}},i=(l,c,h)=>{const f=new wt({uniforms:t,depthWrite:!1,depthTest:!h,toneMapped:!1,transparent:h,vertexShader:`varying vec2 vUv;
        void main(){
          vUv=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:c}),d=new je(e,f);return d.name=l,d.renderOrder=h?1e3:-20,n.scene.add(d),n.disposables.push(f),d},a=n.backdrop=i("DraftingMat",ug,!1);a.position.z=-5;const r=new $t({color:0,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),s=n.deskShade=new je(e,r);s.name="DeskShade",s.position.z=1.6,s.renderOrder=-10,s.visible=!1,a.add(s),n.disposables.push(r);const o=i("WindowLight",fg,!0);a.add(o),n.disposables.push(e),n.ready=new URLSearchParams(location.search).get("props")==="off"?Promise.resolve():dg(n).catch(l=>console.warn("Desk props unavailable",l))}const Ta={title:[.041,.026,.011],about:[.031,.012,.016],research:[.007,.018,.031],works:[.035,.009,.006],cv:[.024,.029,.016],contact:[.004,.021,.023]};class pg{constructor(e,t,i){this.renderer=e,this.scene=t,this.palette=i?.palette||{},this.archiveEnabled=!0,this.backgroundDim=i?.zzzArchiveFilter?.backgroundDim??.34,this.disposables=[],this._buildBackdrop(),this._buildLights(),this._buildEnvironmentMap()}_buildBackdrop(){hg(this)}update(e,t){const{camera:i,phase:a,state:r,bootElapsedMs:s,reducedMotion:o}=e,l=r==="boot",c=r==="reading",h=this.backdrop,f=h.material.uniforms,d=e.shellMaterials.finish.uniforms,p=!o&&Jt.drift,_=d.uPointer.value,E=l?Li(0,1900,s):1,u=l?rs(s,Nt.wake+2550,156):0,m=e.transitionState,T=m&&(m.mode==="shutter220"||m.mode==="insert_ritual")?rs(m.elapsedMs??performance.now()-m.startWallMs,m.mode==="shutter220"?95:m.flipMs+m.dropMs,105):0,w=u+.6*T,I=o?1:1-Math.exp(-t*7);f.uRead.value+=(+c-f.uRead.value)*I;const D=e.shelf.browseActive||r==="transition";f.uBrowse.value+=(Number(D)-f.uBrowse.value)*I;const A=this.archiveEnabled?this.backgroundDim*f.uBrowse.value:0;this.deskShade.visible=A>1/512,this.deskShade.material.opacity=A,f.uTime.value=p?e._elapsedSec:0,f.uFlare.value=u,f.uReveal.value=E;const N=e.consoleRig.root,M=2*Math.tan(i.fov*Math.PI/360),C=(i.position.z-h.position.z)*M,b=Math.max(.1,i.position.z-N.position.z)*M;h.scale.set(C*i.aspect,C,1),f.uRatio.value=i.aspect;const y=N.scale.x/b;f.uDevice.value.set(N.position.x/b,N.position.y/b,.717*y,.4*y*Math.max(.46,Math.cos(N.rotation.x))),f.uDrift.value.set(p?.007*_.x:0,(p?.006*_.y:0)+.027*(1-E)),this.placeDesk?.(i.aspect,C);const O=l?.09+.91*Li(25,Jt.approach?1530:1020,s):1;d.uSun.value.set(O,w,l?Li(1260,2270,s):1,1-.69*f.uRead.value);const W=r==="reading"&&(e.activeSectionId==="works"||e.activeSectionId?.startsWith("work/"))?e.workSpill||Ta.works:Ta[e.activeSectionId]||Ta.title,U=d.uPanelLight.value,F=Jt.bloom&&d.uLamp.value>0?(l?Li(Nt.wake,Nt.wake+200,s):1)+w:0;U.x+=(W[0]*F-U.x)*I,U.y+=(W[1]*F-U.y)*I,U.z+=(W[2]*F-U.z)*I;const{key:G,fill:K,rim:ce,topSlot:xe,hemi:Ie,bounce:Se}=this.lights;G.intensity=1.65*O+2.4*w,K.intensity=1.19*O,ce.intensity=2.2+2*w,xe.intensity=.84*O+.62*f.uBrowse.value,Ie.intensity=1.08*O,Se.intensity=.69*O;const Re=this.probeGain??1;this.scene.environmentIntensity=(.24+.76*O)*Re,e.shelfScene.environmentIntensity=.68+.32*O,e.railLights.sKey.intensity=1.75*O+1.4*w,e.railLights.sHemi.intensity=.32+1.13*O}_buildLights(){const e=new Mo("#E6ECFA","#202636",1.12);this.scene.add(e);const t=new Nn("#ffd7a2",1.85);t.position.set(-4.2,1.35,3.6),this.scene.add(t);const i=new Nn("#a8d7ff",.92);i.position.set(3.4,1.2,3.2),this.scene.add(i);const a=new Nn("#9BB9FF",1.25);a.position.set(-2.2,2.8,-3.2),this.scene.add(a);const r=new Nn("#FFFDF5",.95);r.position.set(0,5.2,1.8),this.scene.add(r);const s=new Nn("#c6cdfc",.78);s.position.set(0,-3.6,2.8),this.scene.add(s),this.lights={hemi:e,key:t,fill:i,rim:a,topSlot:r,bounce:s}}_buildEnvironmentMap(){const e=new Na(this.renderer),t=new Yi;t.background=new Ee("#232A3A");const i=new en(1,1),a=(o,l,c,h)=>{const f=new $t({color:o,side:Kt}),d=new je(i,f);return d.position.set(l[0],l[1],l[2]),d.rotation.set(c[0],c[1],c[2]),d.scale.set(h[0],h[1],1),t.add(d),f},r=[a("#FFFDF8",[3,3.2,2.4],[.4,-.8,0],[6.5,3.2]),a("#C4D6FF",[-3.4,1.8,1.4],[.2,1,0],[5.8,3.5]),a("#E2E6F2",[0,4.6,.2],[Math.PI/2,0,0],[8.5,5.5]),a("#3A4358",[0,-3.5,0],[-Math.PI/2,0,0],[9.5,9.5])],s=e.fromScene(t,.03);this.scene.environment=s.texture,this.envRenderTarget=s,i.dispose();for(const o of r)o.dispose();e.dispose()}setVisible(e){this.backdrop&&(this.backdrop.visible=e)}setShadowLayout(){}dispose(){this.envRenderTarget&&(this.envRenderTarget.dispose(),this.scene.environment=null);for(const e of this.disposables)e.dispose()}}const Ea=1;class mg{constructor(e,t){for(const i of Object.values(e))i.layers.enable(Ea);this.target=new sn(1,1,{minFilter:an,generateMipmaps:!0,depthTexture:new si(1,1)}),this.target.texture.name="Interior radiance",this.u=t.uniforms,this.u.uInside.value=this.target.texture,this.u.uDepth.value=this.target.depthTexture,this.clear=new Ee,this.size=new Qe,this.previous=new Bt,this.pose=new Bt,this.seat=new Bt}poseChanged(e){const t=this.previous.elements,i=this.pose.elements,a=.12/e;for(let r=0;r<16;r++)if(Math.abs(t[r]-i[r])>a)return!0;return!1}render(e,t,i,a,r){const{activeEntry:s,shellMaterials:o}=a;if(!s||o.currentExpB!=="fresnel"||!this.u.uTranslucent.value)return;if(s!==this.entry){this.entry=s;const{nodes:T}=s,w=[T.PCBInner,T.CartSlot,T.BtnL,T.BtnR,...s.internalNodes||[],r.flyingGroup,r.seatedGroup];for(const I of w)I?.traverse(D=>{D.isMesh&&!D.userData.print&&D.layers.enable(Ea)});this.dirty=!0}e.getDrawingBufferSize(this.size);const l=Math.min(.5,1024/Math.max(this.size.x,this.size.y)),c=Math.max(1,Math.round(this.size.x*l)),h=Math.max(1,Math.round(this.size.y*l));this.u.uResolution.value.copy(this.size),this.u.uLens.value.set(i.near,i.far,h*i.projectionMatrix.elements[5]*.5);const f=r.seatedGroup,d=r.flyingGroup.visible&&r.flyingGroup.parent===t,p=a.buttonPressTimers.has("BtnL")||a.buttonPressTimers.has("BtnR");if(a.root.updateMatrix(),f.updateMatrix(),this.pose.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(a.root.matrix),!this.dirty&&!d&&!p&&this.target.width===c&&this.target.height===h&&!this.poseChanged(Math.max(c,h))&&this.seat.equals(f.matrix)&&this.seated===f.visible&&this.id===r.insertedId&&this.map===o.pcbMat.map&&this.wear===this.u.uWear.value)return;this.dirty=d||p,this.seated=f.visible,this.id=r.insertedId,this.map=o.pcbMat.map,this.wear=this.u.uWear.value,this.previous.copy(this.pose),this.seat.copy(f.matrix),this.target.setSize(c,h);const _=i.layers.mask,E=t.background,u=e.getRenderTarget();e.getClearColor(this.clear);const m=e.getClearAlpha();try{i.layers.set(Ea),t.background=null,e.setRenderTarget(this.target),e.setClearColor(0,0),e.render(t,i)}finally{i.layers.mask=_,t.background=E,e.setRenderTarget(u),e.setClearColor(this.clear,m)}}dispose(){this.target.dispose()}}const gg=`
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
`;function vg(n,e){n.customProgramCacheKey=()=>"diffused-indicator",n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=`varying vec3 vLED;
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
      #include <opaque_fragment>`)}}const Go=`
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
`;function _g(n){const e=n.getObjectByName("InternalFittings");if(!e?.isMesh)return;const t=e.material;t.customProgramCacheKey=()=>"fittings-speaker",t.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vDriverPos, vDriverView;
`+i.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vDriverPos=position;
        vDriverView=(-mvPosition.xyz)*mat3(modelViewMatrix);
      `),i.fragmentShader=`varying vec3 vDriverPos, vDriverView;
`+Go+i.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 qDriver=(vDriverPos.xy-driverCenter)/driverRadius;
        if(dot(qDriver,qDriver)<=1.001 && vDriverPos.z>.026 && vDriverPos.z<.058) {
          vec3 film=speakerCone(qDriver,normalize(vDriverView),0.);
          outgoingLight=film*clamp(.52+.67*dot(normal,vec3(-.35,.42,.72)),.24,1.2);
        }
        #include <opaque_fragment>
      `)}}function $a(){let n=15925;return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function Mg(){const n=$a(),e=new Uint8Array(256*256*4);for(let i=0;i<e.length;i++)e[i]=n()*256;const t=new Ys(e,256,256);return t.wrapS=t.wrapT=jn,t.generateMipmaps=!0,t.minFilter=an,t.magFilter=Rt,t.needsUpdate=!0,t}function xg(){const n=$a(),e=document.createElement("canvas");e.width=1280,e.height=512;const t=e.getContext("2d",{alpha:!1});t.globalCompositeOperation="lighter",t.lineCap="round";function i(r,s,o,l,c,h){t.lineWidth=c,t.strokeStyle=h;for(const f of s+o>e.height?[s,s-e.height]:[s])t.beginPath(),t.moveTo(r,f),t.quadraticCurveTo(r+l*.38,f+o*.48,r+l,f+o),t.stroke()}for(let r=0;r<118;r++){const s=n()*e.width,o=n()*e.height;i(s,o,100+n()*330,(n()-.5)*5,1+n()**2*21,"rgba(0,0,255,.29)")}for(let r=0;r<270;r++){const s=n()*e.width,o=(n()-.5)*.037,l=2+Math.floor(n()**2*9);for(let c=0;c<l;c++){const h=s+(n()-.5)*41,f=n()*e.height,d=5+n()**2*(c===0?215:79),p=.59+n()**3*.97,_=d*(o+.016*(n()-.5)),E=.32+n()*.6;i(h,f,d,_,p,"rgba(255,0,0,"+E+")"),i(h+p,f,d,_,p*.76,"rgba(0,255,0,"+E+")")}}for(let r=0;r<295;r++){const s=n()*e.width,o=n()*e.height,l=(n()-.5)*.028;for(let c=0;c<5;c++){const h=17+n()**2*145;i(s+(n()-.5)*18,(o+n()*91)%e.height,h,h*l,1.1+n()**2*4.4,"rgba(0,0,255,"+(.15+.54*n())+")")}}const a=new hi(e);return a.wrapS=a.wrapT=jn,a.anisotropy=4,a}function Sg(){const n=$a(),e=()=>n()+n()+n()-1.5,t=document.createElement("canvas");t.width=1536,t.height=1024;const i=t.getContext("2d",{alpha:!1});i.translate(768,512),i.globalCompositeOperation="lighter";function a(l,c,h,f,d,p){i.save(),i.translate(l,c),i.rotate(d),i.scale(h,f);const _=i.createRadialGradient(0,0,0,0,0,1);_.addColorStop(0,"rgba(0,0,255,"+p+")"),_.addColorStop(.52,"rgba(0,0,255,"+p*.56+")"),_.addColorStop(1,"rgba(0,0,255,0)"),i.fillStyle=_,i.fillRect(-1,-1,2,2),i.restore()}function r(l,c,h,f,d,p){i.save(),i.translate(l,c),i.rotate(f);const _=e()*h*.045;i.beginPath(),i.moveTo(-h*.5,0),i.quadraticCurveTo(0,_-p,h*.5,0),i.quadraticCurveTo(-h*.1,_+p,-h*.5,0),i.fillStyle="rgba(255,0,0,"+d+")",i.fill(),i.restore()}function s(l,c,h){const f=(.35+n()**4*1.9)*h;i.fillStyle="rgba(0,255,0,"+(.18+n()*.76)+")",i.fillRect(l,c,f,f*.83)}for(const[l,c,h,f,d,p]of[[-553,-78,154,118,.54,.94],[559,-75,175,89,-.42,.95],[603,-90,47,40,.6,.57],[-441,130,49,58,-.3,.6],[-674,80,78,204,-.12,.85],[681,100,71,224,.2,.94],[-496,-347,107,51,0,.78],[535,-345,137,51,0,.92],[-413,266,130,58,.35,.42],[525,223,109,88,-.6,.49]]){a(l,c,h,f,d,p);for(let _=0;_<40;_++)r(l+e()*h,c+e()*f,2+n()**2*31,d+e()*.86,.18+n()*.55,.4+n()*.7)}for(let l=0;l<170;l++){const c=n()*1450-725,h=n()*810-405,f=n()*Math.PI,d=7+n()**3*93,p=1+Math.floor(n()**3*6);for(let _=0;_<p;_++)r(c+e()*11,h+e()*11,d*(.5+n()*.5),f+e()*.13,.19+n()*.56,.5+n()*.82)}for(let l of[-1,1])for(let c=0;c<56;c++)r(l*(688+24*e()),e()*247,2+n()**4*46,1.49+e()*.54,.62,.48+n()*1.07);for(let l=0;l<5500;l++)s(n()*1490-745,n()*860-430,.9);for(const[l,c,h]of[[-536,-76,122],[601,-85,48],[464,-40,48],[-440,128,26],[-441,210,26],[520,168,93]])for(let f=0;f<h*2;f++){const d=n()*6.2832,p=h+e()*6;s(l+Math.cos(d)*p,c+Math.sin(d)*p,1.15)}for(let l=0;l<600;l++){const c=n()<.5?-1:1;s(c*(375+e()*7),e()*225,1.1),s(e()*245,c*(291+e()*7),1)}const o=new hi(t);return o.anisotropy=4,o}const Ho=`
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
`,Vo=gg+Go+`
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
`,Wn=`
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
`,Tg=`
  float faded = uWear * (.17+finish.mottling*.14);
  diffuseColor.rgb *= max(.2,1.+finish.fine*.16+finish.mottling*.09*uWear);
  diffuseColor.rgb *= vec3(1.,1.-faded*.39,1.-faded);
  diffuseColor.rgb *= 1.-min(.65,finish.dirt*.63 + finish.smoothArea*.14);
  diffuseColor.rgb += vec3(.112,.104,.092)*finish.cut;
`,Eg=`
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
`,bg=`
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
`,Ag=`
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
`,yg=`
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
`;class wg{constructor(){this.circuit={value:null},this.glintTime={value:0},this.slotWear={value:xg()},this.cardSpace={value:new Et(0,0,0,1)},this.mouldUniforms={uMouldNormal:{value:null},uMouldRoughness:{value:null},uMould:{value:0}},this.uniforms={uPointer:{value:new Qe},uWear:{value:1},uLamp:{value:0},uSun:{value:new Et(1,0,1,1)},uHorizontal:{value:1},uPanelLight:{value:new J},uContact:{value:Sg()},uGrain:{value:Mg()}}}setLevel(e){this.uniforms.uWear.value={clean:0,used:1,worn:1.76}[e]??1}label(e=!1){const t=new $t({toneMapped:!1}),i={value:0};return t.userData.offset=i,t.userData.prism={value:e?1:0},t.customProgramCacheKey=()=>"laminate",t.onBeforeCompile=a=>{Object.assign(a.uniforms,this.uniforms,{uSeed:i,uPrism:t.userData.prism}),a.vertexShader=`varying vec3 vReflect;
`+a.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vReflect=reflect(normalize(mvPosition.xyz),normalize(normalMatrix*normal));
      `),a.fragmentShader=Wn+yg+`
        varying vec3 vReflect;
        uniform float uSeed;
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
          ink+=.055*rim*(.28+.72*(1.-p.y))*diffuse;
          ink+=uSun.y*vec3(.27,.13,.045)*softBand(stripe+.52-uSun.z,.016,.19);
          diffuseColor.rgb=ink*(.065+.935*uSun.x);
        #endif
      `)},t}foil(e){const t=new yt({...e,color:15066605,metalness:.78,roughness:.26});return t.customProgramCacheKey=()=>"lens-foil",t.onBeforeCompile=i=>{Object.assign(i.uniforms,this.uniforms),i.fragmentShader=Wn+i.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 uv=vMapUv;
        vec3 ray=reflect(-normalize(vViewPosition),normal);
        float t=uv.x-.51+.11*(uv.y-.5)+ray.x*.6+ray.y*.45-.64*uPointer.x+.29*uPointer.y;
        float foilGrain=texture2D(uGrain,uv*vec2(1.46,.18)).g-.5;
        float glint=softBand(t,.012,.135)+.46*softBand(t-.28,.004,.047);
        vec3 spectral=.56+.44*cos(6.283*(vec3(.0,.67,.33)+t*3.7+ray.y*.28));
        vec3 steel=mix(vec3(.34,.38,.48),vec3(.96,.95,.93),smoothstep(.12,.88,uv.y));
        steel+=.105*foilGrain-.21*softBand(t+.25,.013,.15);
        outgoingLight=steel*.83+min(outgoingLight*.38,vec3(.28))+glint*(spectral*.76+.032);
        #include <opaque_fragment>`)},t}print(e,t){e.customProgramCacheKey=()=>"pad-ink",e.onBeforeCompile=i=>{Object.assign(i.uniforms,this.uniforms,{uPrint:{value:t}}),i.fragmentShader=Wn+`
uniform float uPrint;
`+i.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          vec2 p=vMapUv*vec2(1.,.7);
          float fine=texture2D(uGrain,p*1.6).r;
          float cloud=texture2D(uGrain,p*.048).g;
          float fade=clamp(uWear*uPrint*(.20+cloud*.23+smoothstep(.73,.9,fine)*.43),0.,.88);
          diffuseColor.a*=1.-fade;
          diffuseColor.rgb*=1.-vec3(.02,.08,.17)*fade;
        `)}}install(e,t){const i=t==="cart";i&&(e.userData.resin={value:0},e.userData.glitter={value:0});const a=t==="shell",r={value:0};return e.userData.offset=r,e.customProgramCacheKey=()=>"finish-"+t,e.onBeforeCompile=s=>{Object.assign(s.uniforms,this.uniforms,{uSeed:r}),s.vertexShader=`varying vec3 vPart;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPart = position;`),a&&(s.vertexShader=`varying vec3 vCoverEye;
`+s.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vCoverEye=(-mvPosition.xyz)*mat3(modelViewMatrix);
        `)),t==="button"&&(s.vertexShader=`varying vec3 vCapX,vCapY;
`+s.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vCapX=normalize(normalMatrix[0]);vCapY=normalize(normalMatrix[1]);
        `),s.fragmentShader=`varying vec3 vCapX,vCapY;
`+s.fragmentShader.replace("#include <normal_fragment_maps>",`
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
          #endif`)),i&&(s.uniforms.uResin=e.userData.resin,s.uniforms.uGlitter=e.userData.glitter,s.uniforms.uGlintTime=this.glintTime,s.uniforms.uBoard=this.circuit,s.uniforms.uSlotWear=this.slotWear,s.uniforms.uCardSpace=this.cardSpace,s.vertexShader=`varying vec3 vCartView,vCartX;
`+s.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vCartX=normalize(normalMatrix[0]);
          vCartView=(vec4(-mvPosition.xyz,0.)*modelViewMatrix).xyz;
        `),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec3 formNormal=normal;
          normal=normalize(normal + vCartX*slot.slope.x + cross(vCartX,normal)*slot.slope.y);
        `)),s.fragmentShader=Wn+(a?Vo:"")+(i?Ag:"")+`
uniform float uSeed;
varying vec3 vPart;
`+s.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          Surface finish = surfaceAt(${i?"vPart*1.87+vec3(.3*uSeed,.25*uSeed,0.)":"vPart"});
          ${i?bg:Tg}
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
          ${t==="button"?Eg:""}
          #include <opaque_fragment>
        `)},e}dispose(){this.uniforms.uContact.value.dispose(),this.uniforms.uGrain.value.dispose(),this.slotWear.value.dispose()}}const Hs={glacier:{color:"#797fae",attenuation:"#5E6598",translucent:!0,roughness:.28,transmission:.72,opacity:.68,fresnelColor:"#CFD6F4",accentColor:"#181B22",buttonColor:"#c4c3cd",darkButtonColor:"#c2c1ca"},warmgrey:{color:"#C9C4B8",attenuation:"#B6AFA1",translucent:!1,roughness:.56,transmission:0,opacity:1,fresnelColor:"#EBE6DA",accentColor:"#6D6963",buttonColor:"#8D2248",darkButtonColor:"#333136"},custom:{color:"#7EA8C8",attenuation:"#5882A4",translucent:!0,roughness:.28,transmission:.68,opacity:.48,fresnelColor:"#DCEEFF",accentColor:"#1C2530",buttonColor:"#D0D6DC",darkButtonColor:"#B0B8C2"}};class Ig{constructor(){this.aoMap=null,this.pcbMap=null,this.finish=new wg,this.fallbackPcbMap=this._createFallbackPcbTexture(),this.shellMatPhysical=new ln({color:new Ee("#9BA3BE"),metalness:0,roughness:.28,ior:1.49,thickness:.052,transmission:.72,attenuationColor:new Ee("#747DA0"),attenuationDistance:1.35,transparent:!0,opacity:1,depthWrite:!0,side:Qt,envMapIntensity:1.15,clearcoat:.18,clearcoatRoughness:.3}),this.shellMatOpaque=new yt({color:new Ee("#C9C4B8"),metalness:.02,roughness:.56,side:Qt,envMapIntensity:.78}),this.shellMatFresnel=this._createFresnelShaderMaterial(),this.accentMat=new yt({color:new Ee("#1B1E26"),metalness:.08,roughness:.24,envMapIntensity:1.1}),this.pcbMat=new yt({map:this.fallbackPcbMap,color:new Ee("#a7accb"),roughness:.54,metalness:.16,side:Kt,envMapIntensity:.72}),this.buttonLightMat=new yt({color:new Ee("#C5C8CE"),roughness:.42,metalness:.02,envMapIntensity:.82}),this.buttonDarkMat=new yt({color:new Ee("#B3B7BE"),roughness:.46,metalness:.02,envMapIntensity:.78}),this.shoulderMat=new yt({color:new Ee("#CFD2D8"),roughness:.44,metalness:.02,envMapIntensity:.85}),this.ledMat=new yt({color:new Ee("#2B352D"),emissive:new Ee("#4AF572"),emissiveIntensity:0,roughness:.22,metalness:0}),vg(this.ledMat,this.finish.uniforms),this.cartSlotMat=new yt({color:new Ee("#181B22"),roughness:.62,metalness:.2}),this.finish.install(this.buttonLightMat,"button"),this.finish.install(this.buttonDarkMat,"button"),this.finish.install(this.shoulderMat,"button"),this.finish.install(this.shellMatPhysical,"shell"),this.finish.install(this.shellMatOpaque,"shell"),this.bezelPrint=this._createBezelPrint(),this.currentExpB="fresnel",this.currentShell="glacier",this.currentCustomColor="#7EA8C8",this._tmpColor=new Ee}_createFresnelShaderMaterial(){return new wt({transparent:!0,depthWrite:!0,side:Qt,uniforms:{...this.finish.uniforms,...this.finish.mouldUniforms,uBaseColor:{value:new Ee("#9BA3BE")},uFresnelColor:{value:new Ee("#D8DFF4")},uKeyDir:{value:new J(.45,.72,.82).normalize()},uFillDir:{value:new J(-.62,.25,.62).normalize()},uRimDir:{value:new J(-.55,.42,-.58).normalize()},uAoMap:{value:null},uHasAo:{value:0},uTranslucent:{value:1},uOpacity:{value:.52},uInside:{value:null},uDepth:{value:null},uResolution:{value:new Qe},uLens:{value:new J}},vertexShader:`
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
        ${Wn}
        ${Ho}
        ${Vo}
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
      `})}_createBezelPrint(){return new wt({name:"Mat_BezelAccent",uniforms:this.finish.uniforms,vertexShader:`
        varying vec3 vPart;
        void main(){
          vPart=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,fragmentShader:`
        ${Wn}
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
      `})}_createFallbackPcbTexture(){const e=document.createElement("canvas");e.width=256,e.height=160;const t=e.getContext("2d");t.fillStyle="#242b33",t.fillRect(0,0,256,160),t.strokeStyle="#3c4654",t.lineWidth=2;for(let a=14;a<246;a+=14)t.beginPath(),t.moveTo(a,14),t.lineTo(a,146),t.stroke();t.fillStyle="#14181f",t.fillRect(88,52,68,52),t.fillStyle="#8b95a6",t.font="bold 10px monospace",t.fillText("SUNAMI-01",93,82);const i=new hi(e);return i.flipY=!1,i.colorSpace=tn,i.needsUpdate=!0,i}bindMould(e,t){const i=this.finish.mouldUniforms,a=e?.normal||null,r=e?.roughness||null;if(!(i.uMouldNormal.value===a&&i.uMouldRoughness.value===r)){i.uMouldNormal.value=a,i.uMouldRoughness.value=r,i.uMould.value=+(!!a&&!!r);for(const s of[this.shellMatPhysical,this.shellMatOpaque,this.buttonLightMat,this.buttonDarkMat,this.shoulderMat,t]){s.normalMap=a,s.roughnessMap=r;const o=s===this.shellMatPhysical||s===this.shellMatOpaque?.66:s===t?.7:1.05;s.normalScale.set(o,-o),s.needsUpdate=!0}}}setTextures({aoMap:e,pcbMap:t,aoChannel:i=0}){const a=e||null,r=t||null,s=i===1?1:0,o=a!==this.aoMap||+!!this.shellMatFresnel.defines.HAS_UV1!==s,l=r!==this.pcbMap;if(!o&&!l)return;this.aoMap=a,this.aoMap&&(this.aoMap.channel=i,this.aoMap.flipY=!1,this.aoMap.needsUpdate=!0),this.pcbMap=r,this.pcbMap&&(this.pcbMap.flipY=!1,this.pcbMap.needsUpdate=!0);const c=this.pcbMap||this.fallbackPcbMap;if((l||!this.pcbMat.map)&&(this.pcbMat.map=c,this.pcbMat.needsUpdate=!0),o){this.shellMatPhysical.aoMap=this.aoMap,this.shellMatPhysical.aoMapIntensity=this.aoMap?.68:0,this.shellMatPhysical.needsUpdate=!0,this.shellMatOpaque.aoMap=this.aoMap,this.shellMatOpaque.aoMapIntensity=this.aoMap?.72:0,this.shellMatOpaque.needsUpdate=!0;const h=this.shellMatFresnel.uniforms;h.uAoMap.value=this.aoMap,h.uHasAo.value=this.aoMap?1:0,+!!this.shellMatFresnel.defines.HAS_UV1!==s&&(s?this.shellMatFresnel.defines.HAS_UV1=1:delete this.shellMatFresnel.defines.HAS_UV1,this.shellMatFresnel.needsUpdate=!0)}}getShellMaterial(){return this._getResolvedPreset().translucent?this.currentExpB==="physical"?this.shellMatPhysical:this.shellMatFresnel:this.currentExpB==="fresnel"?this.shellMatFresnel:this.shellMatOpaque}_getResolvedPreset(){const e=Hs[this.currentShell]||Hs.glacier;if(this.currentShell!=="custom")return e;this._tmpColor.set(this.currentCustomColor||e.color);const t=this._tmpColor.clone().multiplyScalar(.75),i=this._tmpColor.clone().lerp(new Ee("#ffffff"),.56);return{...e,color:`#${this._tmpColor.getHexString()}`,attenuation:`#${t.getHexString()}`,fresnelColor:`#${i.getHexString()}`}}applyConfig({expB:e,shell:t,customColor:i,wear:a,form:r}){a&&this.finish.setLevel(a),r&&(this.finish.uniforms.uHorizontal.value=+(r==="gba")),e&&(this.currentExpB=e),t&&(this.currentShell=t),i&&(this.currentCustomColor=i);const s=this._getResolvedPreset(),o=this.shellMatPhysical.transparent;this.shellMatPhysical.color.set(s.color).lerp(this._tmpColor.set(s.fresnelColor),.34),this.shellMatPhysical.attenuationColor.set(s.attenuation),this.shellMatPhysical.roughness=s.roughness,this.shellMatPhysical.transmission=s.translucent?s.transmission:0,this.shellMatPhysical.transparent=s.translucent,this.shellMatPhysical.opacity=1,o!==s.translucent&&(this.shellMatPhysical.needsUpdate=!0),this.shellMatOpaque.color.set(s.color),this.shellMatOpaque.roughness=s.roughness;const l=this.shellMatFresnel.transparent,c=this.shellMatFresnel.uniforms;return c.uBaseColor.value.set(s.color),c.uFresnelColor.value.set(s.fresnelColor),c.uTranslucent.value=s.translucent?1:0,c.uOpacity.value=s.translucent?Math.min(s.opacity??.52,.78):1,this.shellMatFresnel.transparent=s.translucent,this.shellMatFresnel.depthWrite=!0,this.shellMatFresnel.side=Qt,l!==s.translucent&&(this.shellMatFresnel.needsUpdate=!0),this.accentMat.color.set(s.accentColor),this.buttonLightMat.color.set(s.buttonColor),this.buttonDarkMat.color.set(s.darkButtonColor),this.shoulderMat.color.set(this.currentShell==="warmgrey"?"#A5A095":"#CFD2D8"),this.getShellMaterial()}setLedState(e,t=0){this.finish.uniforms.uLamp.value=e==="off"?0:e==="boot"?.89+.055*Math.sin(t*7):.75+.035*Math.sin(t*2.4),e==="off"?(this.ledMat.emissiveIntensity=0,this.ledMat.color.set("#3A3F45")):e==="boot"?(this.ledMat.color.set("#4AF572"),this.ledMat.emissive.set("#4AF572"),this.ledMat.emissiveIntensity=1.8+Math.sin(t*7)*.35):(this.ledMat.color.set("#4AF572"),this.ledMat.emissive.set("#4AF572"),this.ledMat.emissiveIntensity=1.35+Math.sin(t*2.4)*.18)}dispose(){this.finish.dispose(),this.bezelPrint.dispose(),this.fallbackPcbMap.dispose(),this.shellMatPhysical.dispose(),this.shellMatOpaque.dispose(),this.shellMatFresnel.dispose(),this.accentMat.dispose(),this.pcbMat.dispose(),this.buttonLightMat.dispose(),this.buttonDarkMat.dispose(),this.shoulderMat.dispose(),this.ledMat.dispose(),this.cartSlotMat.dispose()}}class Cg{constructor(e,t){this.cap=e,this.rod=t,this.origin=e.position.clone(),this.rodRest=t.position.clone();const{axle:i,contact:a,normal:r,travel:s,headRadius:o}=e.userData;this.pivot=new J(...i),this.axis=new J(...r);const l=new J(...a).sub(this.pivot);this.lever=l.x*this.axis.y-l.y*this.axis.x,this.offset=l.dot(this.axis)-o;const{lever:c,offset:h}=this,f=Math.sqrt(c*c-(2*h-s)*s);this.arc=2*Math.atan(-s/(c+Math.sign(c)*f))}setPress(e){const t=this.arc*e;this.cap.rotation.z=t,this.cap.position.copy(this.pivot).applyQuaternion(this.cap.quaternion).negate().add(this.pivot).add(this.origin);const i=this.lever*Math.tan(t)+this.offset*(1/Math.cos(t)-1);this.rod.position.copy(this.rodRest).addScaledVector(this.axis,i)}}const Vs={Up:[0,1],Down:[0,-1],Left:[-1,0],Right:[1,0]};class Dg{constructor(e){const t=e.parent;e.updateWorldMatrix(!0,!0);const i=new nn().setFromObject(e),a=this.pivot=new Pt;a.name="DPadHinge",t.worldToLocal(i.getCenter(a.position)),t.add(a),e.position.sub(a.position),a.add(e),this.rest=a.position.z,this.held=new Map,this.tilt=new Qe,this.target=new Qe,this.reset()}directionAt(e){const t=this.pivot.worldToLocal(e.clone());return Math.abs(t.x)>Math.abs(t.y)?t.x>0?"Right":"Left":t.y>0?"Up":"Down"}press(e,t){t!=null&&(this.held.delete(t),this.held.set(t,e)),this.target.fromArray(Vs[e]),this.tap=.083,this.active=!0}release(e){if(e==null)return this.reset();this.held.delete(e);const t=Array.from(this.held.values()).at(-1);t&&this.target.fromArray(Vs[t])}update(e){if(!this.active)return;this.tap<=0&&!this.held.size&&this.target.set(0,0),this.tap-=e;const t=this.target.lengthSq()?39:29;if(this.tilt.lerp(this.target,1-Math.exp(-t*e)),!this.held.size&&this.tap<=0&&this.tilt.lengthSq()<1e-5)return this.reset();const i=gn.degToRad(6.6);this.pivot.rotation.set(-this.tilt.y*i,this.tilt.x*i,0),this.pivot.position.z=this.rest-.0026*this.tilt.length()}reset(){this.active=!1,this.tap=0,this.held.clear(),this.tilt.set(0,0),this.target.set(0,0),this.pivot.rotation.set(0,0,0),this.pivot.position.z=this.rest}}function Rg(n,e){return new wt({name:"Mat_ScreenLCD",uniforms:{...e.uniforms,uMap:{value:n},uBloom:{value:Jt.bloom},uLcdGrid:{value:.06},uMaskStrength:{value:document.documentElement.dataset.mask==="off"?0:document.documentElement.dataset.mask==="strong"?1.5:1},uWindow:{value:new Et},uGap:{value:0}},vertexShader:`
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
    `})}function Ng(n,e){return new wt({name:"Mat_BezelRim",uniforms:{...n.uniforms,...n.mouldUniforms,uPanel:{value:e},uBloom:{value:Jt.bloom},uAperture:{value:new Et},uDepthRange:{value:new Qe}},transparent:!0,depthWrite:!1,side:Qt,vertexShader:`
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
      ${Wn}
      ${Ho}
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
    `})}const Pg=-10,Lg=["M36 12H25Q24 8 18 8Q12 8 12 11C12 16 37 12 37 27Q37 40 18 40Q0 40 0 26H11Q12 32 19 32Q25 32 25 28C25 23 1 27 1 12Q1 0 18 0Q35 0 36 12Z","M40 1H51V23Q51 31 59 31Q66 31 66 23V1H77V24Q77 40 58 40Q40 40 40 24Z","M81 39V1H92L109 23V1H119V39H108L91 17V39Z","M119 39 136 1H148L165 39H153L150 32H133L130 39ZM136 24H147L142 11Z","M165 39V1H181L189 24 198 1H213V39H203V13L193 39H185L175 13V39Z","M217 1H228V39H217Z"],Ug=["M0 31 18 1H30L49 31H37L24 9 16 23H27L32 31Z","M46 31V1H74C91 1 93 18 80 21L93 31H78L63 17H73Q81 12 74 9H56V31Z","M128 1 123 9H106C95 9 95 23 106 23H128L122 31H105C80 31 80 1 105 1Z","M129 1H139V12H158V1H168V31H158V20H139V31H129Z","M172 1H182V31H172Z","M182 1H195L207 22 219 1H231L213 31H201Z","M231 1H268L263 9H241V12H263L258 19H241V23H267L262 31H231Z"];function Og(n,e,t){function i(s,o,l,c,h,f,d,p=!1){const _=document.createElement("canvas");_.width=o*2,_.height=l*2;const E=_.getContext("2d");E.scale(2,2),E.translate(o/2,l/2),E.textAlign="center",E.textBaseline="middle",d(E);const u=new hi(_);u.colorSpace=tn,u.anisotropy=4;const m={map:u,transparent:!0,depthWrite:!1,toneMapped:!1},T=p?t.foil(m):new $t(m);p||t.print(T,.29);const w=new je(new en(o/1e3,l/1e3),T);return w.position.set(c/1e3,h/1e3,f/1e3),w.renderOrder=5,w.userData.print=!0,w.raycast=()=>{},s.add(w),e.push(u,T),w}const{rawScene:a}=n,r=i(a,480,60,0,-239,79.65,s=>{s.fillStyle="#fff",s.scale(.84,.84),s.transform(1,0,Math.tan(Pg*Math.PI/180),1,0,0);function o(l,c,h,f){l.forEach((d,p)=>{s.save(),s.translate(c+f[p],h),s.fill(new Path2D(d),"evenodd"),s.restore()})}o(Lg,-266,-20,[0,0,0,3,6,6]),o(Ug,-11,-14,[-8,-3,2,4,3,5.5,8])},!0);r.name="SUNAMI ARCHIVE",i(a,1440,780,0,0,95,s=>{function o(c,h,f,d,p=0,_=1){s.save(),s.translate(c,h),s.rotate(p),s.globalAlpha=_;const E=s.createLinearGradient(0,-d/2,0,d/2);E.addColorStop(0,"#26284448"),E.addColorStop(.42,"#4d52711c"),E.addColorStop(1,"#b0c5fd14"),s.beginPath(),s.roundRect(-f/2,-d/2,f,d,d/2),s.fillStyle=E,s.fill(),s.lineWidth=2,s.strokeStyle="#acb3cd14",s.stroke(),s.restore()}function l(c,h,f){const d=s.createRadialGradient(c,h,f*.55,c-4,h+6,f*1.35);d.addColorStop(0,"#0b1025"),d.addColorStop(.52,"#14192aed"),d.addColorStop(.72,"#14192a8a"),d.addColorStop(1,"#14192a00"),s.fillStyle=d,s.fillRect(c-f*1.6,h-f*1.6,f*3.2,f*3.2)}o(-536,-76,247,247),o(532,-62,286,144,-.318);for(const[c,h,f]of[[601,-85,48],[464,-40,48],[-440,128,25],[-441,210,25]])l(c,h,f);s.save(),s.translate(-536,-76),s.fillStyle="#16182aee",s.shadowColor="#121429e0",s.shadowBlur=15,s.shadowOffsetX=4,s.shadowOffsetY=12;for(let c=0;c<2;c++)s.beginPath(),s.roundRect(-100,-38,200,76,9),s.fill(),s.rotate(Math.PI/2);s.restore()})}class Fg{constructor(e,t){this.shellMaterials=e,this.screenRenderer=t,this.root=new Pt,this.root.name="ConsoleRigRoot",this.loader=new Za,this.texLoader=new Wa,this.formEntries=new Map,this.loadedTextures={ao:new Map,pcb:new Map},this.loadedTextureNames=new Set,this.activeForm="gba",this.activeEntry=null,this.screenMat=Rg(t.texture,e.finish),this.lensMat=Ng(e.finish,t.texture),this.buttonPressTimers=new Map,this._ownedCleanResources=[],this._cleanTrimMat=new yt({color:new Ee("#CDD2DC"),roughness:.42,metalness:.06,envMapIntensity:.85,side:Qt}),e.finish.install(this._cleanTrimMat,"button"),this._tmpBox=new nn,this._tmpSize=new J,this._tmpCenter=new J,this._tmpQuat=new Va,this._tmpVecA=new J,this._tmpVecB=new J}async loadForm(e){if(this.formEntries.has(e))return this.formEntries.get(e);const t=ss[e]||ss.gba,i=Ci(t);let a=null;try{a=await this._loadGltf(i)}catch{a=null}const r=a?this._buildEntryFromGltf(e,a.scene,t):this._buildFallbackEntry(e);return r.group.visible=!1,this.root.add(r.group),this.formEntries.set(e,r),r}async loadTexturesForForm(e){const t=await this._loadFirstTexture(os.ao[e]||[],`ao-${e}`,!0),i=await this._loadFirstTexture(os.pcb[e]||[],`pcb-${e}`,!1);return this.loadedTextures.ao.set(e,t),this.loadedTextures.pcb.set(e,i),{aoMap:t,pcbMap:i}}async _loadFirstTexture(e,t,i){const a=i?this.loadedTextures.ao:this.loadedTextures.pcb;if(a.has(t))return a.get(t);for(const r of e){const s=Ci(r);try{const o=await this._loadTexture(s);return o.flipY=!1,o.colorSpace=i?Hn:tn,o.anisotropy=4,o.needsUpdate=!0,this.loadedTextureNames.add(r.split("/").pop()),o}catch{}}return null}_loadGltf(e){return new Promise((t,i)=>{this.loader.load(e,t,void 0,i)})}_loadTexture(e){return new Promise((t,i)=>{this.texLoader.load(e,t,void 0,i)})}_buildEntryFromGltf(e,t,i){const a=new Pt;a.name=`Console_${e}`,t.updateMatrixWorld(!0);const r=new nn().setFromObject(t),s=r.getSize(new J),o=r.getCenter(new J),l=Math.max(s.x,s.y,.01),h=(e==="gb"?1.24:e==="gbasp"?1.26:1.44)/l;t.scale.setScalar(h),t.position.set(-o.x*h,-o.y*h,-o.z*h),a.add(t),a.updateMatrixWorld(!0);const f={},d={},p=[];t.traverse(V=>{qc.includes(V.name)&&!f[V.name]&&(f[V.name]=V,d[V.name]=V.position.clone()),(V.name==="PCBInner_Details"||V.name==="HardwareTrim"||V.name==="ShellInternal"||V.name.startsWith("Internal"))&&p.push(V)});const _=f.ShellOuter?.material;let E=null;if(e==="gba"&&_?.normalMap&&_.roughnessMap){E={normal:_.normalMap,roughness:_.roughnessMap};for(const V of Object.values(E))V.anisotropy=4,this.loadedTextureNames.add(V.name)}const u=this._extractScreenLocalCorners(f.ScreenPlane,e),m=new Bt().copy(a.matrixWorld).invert(),T=new J;let w=.6,I=.4;if(f.ScreenPlane){const V=new Bt().multiplyMatrices(m,f.ScreenPlane.matrixWorld),W=u.map(U=>U.clone().applyMatrix4(V));for(const U of W)T.add(U);T.multiplyScalar(.25),w=W[0].distanceTo(W[1]),I=W[0].distanceTo(W[3])}const D=new Pt;D.name="SeatedCartMount";const A=e==="gba"?f.CartSlot:null,N=A?.position||new J(0,.39,-.04);D.position.copy(N).sub(o).multiplyScalar(h),D.userData.seatedOffsetY=(A?.userData.seatedOffsetY??-.04)*h,D.userData.seatedOffsetZ=(A?.userData.seatedOffsetZ??0)*h,D.userData.seatedScale=.6*h/.475,a.add(D);const M=f.ScreenPlane,C=M?.userData.window;let b=null;if(C&&f.ShellAccent){const[V,W,U,F,G]=C,K=new nn().setFromObject(f.ShellAccent).max,ce=t.worldToLocal(K).x;b=new J((V+F/2+ce)*.5,W-G/2+.022,U).sub(M.position)}const y=new nn().setFromObject(a),O={form:e,group:a,rawScene:t,mould:E,nodes:f,internalNodes:p,nodeBasePos:d,screenLocalCorners:u,screenLocalCenter:T,lensMark:b,screenLocalW:w,screenLocalH:I,shellLocalBox:y,slotMount:D,isFallback:!1,modelFile:i.split("/").pop()};f.DPad&&(O.pad=new Dg(f.DPad)),O.shoulders={};for(const V of["L","R"]){const W="Btn"+V,U=f[W],F=t.getObjectByName("InternalPlunger"+V);U?.userData.axle&&F&&(O.shoulders[W]=new Cg(U,F))}return e==="gba"&&_g(t),this._bindMaterials(O),e==="gba"&&Og(O,this._ownedCleanResources,this.shellMaterials.finish),O}_buildFallbackEntry(e){const t=new Pt;t.name=`ConsoleFallback_${e}`;const i={},a={},r=e==="gb"||e==="gbasp"?.92:1.44,s=e==="gb"?1.46:e==="gbasp"?1.56:.84,o=.24,l=new je(new Tn(r,s,o),this.shellMaterials.getShellMaterial());l.name="ShellOuter",t.add(l),i.ShellOuter=l;const c=new je(new Tn(r*.86,s*.8,.03),this.shellMaterials.pcbMat);c.name="PCBInner",c.position.set(0,0,-.02),t.add(c),i.PCBInner=c;const h=e==="gb"?.62:.68,f=h/(ls[e]||1.5),d=new je(new en(h,f),this.screenMat);d.name="ScreenPlane",d.position.set(0,.04,o*.5+.008),t.add(d),i.ScreenPlane=d;const p=new je(new Tn(.56,.06,.08),this.shellMaterials.cartSlotMat);p.name="CartSlot",p.position.set(0,s*.5,-.02),t.add(p),i.CartSlot=p;const _=new Pt;_.position.set(0,s*.5,-.02),t.add(_);const E=this._extractScreenLocalCorners(d,e);return{form:e,group:t,rawScene:t,nodes:i,internalNodes:[],nodeBasePos:a,screenLocalCorners:E,screenLocalCenter:d.position.clone(),screenLocalW:h,screenLocalH:f,shellLocalBox:new nn().setFromObject(t),slotMount:_,isFallback:!0,modelFile:`fallback-${e}`}}_extractScreenLocalCorners(e,t){if(e?.userData.window){const[s,o,,l,c]=e.userData.window;return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,f])=>new J(s+h*l/2,o+f*c/2,e.position.z).sub(e.position))}if(e&&e.isMesh&&e.geometry){e.geometry.computeBoundingBox();const s=e.geometry.boundingBox;if(s){const o=(s.min.z+s.max.z)*.5;return[new J(s.min.x,s.min.y,o),new J(s.max.x,s.min.y,o),new J(s.max.x,s.max.y,o),new J(s.min.x,s.max.y,o)]}}const i=ls[t]||1.5,a=.34,r=a/i;return[new J(-a,-r,0),new J(a,-r,0),new J(a,r,0),new J(-a,r,0)]}_bindMaterials(e){const{nodes:t,internalNodes:i}=e,a=(c,h,f=3)=>{c&&c.traverse(d=>{d.isMesh&&(d.material=h,d.renderOrder=f)})};this.shellMaterials.bindMould(e.mould,this._cleanTrimMat);const r=this.shellMaterials.getShellMaterial();if(t.ShellOuter){let c=0,h=null;t.ShellOuter.traverse(f=>{!f.isMesh||f.userData.print||(f.geometry?.attributes?.uv1&&(c=1),f.material?.aoMap&&!f.userData.originalAoMap&&(f.userData.originalAoMap=f.material.aoMap),f.userData.originalAoMap&&(h=f.userData.originalAoMap),f.material=r,f.renderOrder=2)}),this.shellMaterials.setTextures({aoMap:this.shellMaterials.aoMap||h,pcbMap:this.shellMaterials.pcbMap,aoChannel:c})}t.PCBInner&&t.PCBInner.traverse(c=>{c.isMesh&&(c.material=this.shellMaterials.pcbMat,c.renderOrder=0)});for(const c of i||[])c.traverse(h=>{h.isMesh&&(h.renderOrder=1)});a(t.ScreenPlane,this.screenMat,3);const s=t.ScreenPlane,o=this.screenMat.uniforms;if(s?.userData.window){const[c,h,f,d,p]=s.userData.window;o.uGap.value=f-s.position.z,o.uWindow.value.set(c-s.position.x,h-s.position.y,d,p),this.lensMat.uniforms.uAperture.value.set(c,h,d,p),this.lensMat.uniforms.uDepthRange.value.fromArray(s.userData.glassBounds)}else o.uGap.value=0;t.ShellAccent&&t.ShellAccent.traverse(c=>{if(!c.isMesh||c.userData.print)return;const h=String(c.material?.name||"");if(h==="Mat_DisplaySeal")return;if(e.form==="gba"&&h==="Mat_BezelRim"&&s?.userData.window){c.material=this.lensMat,c.renderOrder=6;return}if(e.form==="gba"&&h==="Mat_BezelAccent"){c.material=this.shellMaterials.bezelPrint,c.renderOrder=3;return}if(!!c.material?.map||h.includes("Accent")||h.includes("Print")||h.includes("Plate")||h.includes("Plaque")){c.renderOrder=3;return}c.material=this.shellMaterials.accentMat,c.renderOrder=3});const l=(c,h)=>{c&&c.traverse(f=>{if(!f.isMesh||f.userData.print)return;const d=String(f.material?.name||"");if(f.material?.map||d.includes("Cap")||d.includes("WellFrosted")){f.renderOrder=3;return}f.material=h,f.renderOrder=3})};t.HardwareTrim&&t.HardwareTrim.traverse(c=>{if(!c.isMesh||c.userData.print)return;const h=String(c.material?.name||"");if(h==="Mat_LinkPort"){c.renderOrder=3;const f=c.material;f.envMapIntensity=1.12,f.customProgramCacheKey=()=>"link-port",f.onBeforeCompile=d=>{d.vertexShader=`varying vec3 vSocket;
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
                #include <opaque_fragment>`)};return}(e.form==="gba"||h.includes("GRHardware"))&&(c.material=this._cleanTrimMat,c.renderOrder=3)}),a(t.PowerLED,this.shellMaterials.ledMat,4),l(t.DPad,this.shellMaterials.buttonDarkMat),l(t.BtnA,this.shellMaterials.buttonLightMat),l(t.BtnB,this.shellMaterials.buttonLightMat),l(t.BtnStart,this.shellMaterials.buttonDarkMat),l(t.BtnSelect,this.shellMaterials.buttonDarkMat),l(t.BtnL,this.shellMaterials.shoulderMat),l(t.BtnR,this.shellMaterials.shoulderMat),t.CartSlot&&t.CartSlot.traverse(c=>{if(!c.isMesh||c.userData.print)return;const h=String(c.material?.name||"");if(h.includes("Gold")||h.includes("Metal")){c.renderOrder=1;return}c.material=this.shellMaterials.cartSlotMat,c.renderOrder=1})}async setActiveForm(e){const t=["gba","gb","gbasp"].includes(e)?e:"gba";this.activeForm=t;const i=await this.loadForm(t),a=await this.loadTexturesForForm(t);this.shellMaterials.setTextures(a),this.shellMaterials.applyConfig({});for(const[r,s]of this.formEntries.entries())s.group.visible=r===t;return this.activeEntry!==i&&this.activeEntry?.pad?.reset(),this.activeEntry=i,this._bindMaterials(i),i}refreshMaterials(){this.activeEntry&&this._bindMaterials(this.activeEntry)}pressButton(e){this.buttonPressTimers.set(e,.14)}update(e){if(this.activeEntry){this.activeEntry.pad?.update(e);for(const[t,i]of this.buttonPressTimers.entries()){const a=i-e,r=this.activeEntry.nodes[t],s=this.activeEntry.nodeBasePos[t];if(r&&s)if(a<=0)r.position.copy(s),this.activeEntry.shoulders?.[t]?.setPress(0),this.buttonPressTimers.delete(t);else{const o=Math.sin(a/.14*Math.PI),l=this.activeEntry.shoulders?.[t];l?l.setPress(o):r.position.set(s.x,s.y,s.z-o*.014),this.buttonPressTimers.set(t,a)}else this.buttonPressTimers.delete(t)}}}setScreenLcdGrid(e){this.screenMat.uniforms.uLcdGrid.value=e}getScreenMetricsLocal(){if(!this.activeEntry)return{center:new J(0,0,.08),w:.6,h:.4,shellW:1.44,shellH:.84};const e=this.activeEntry,t=e.shellLocalBox.getSize(this._tmpSize);return{center:e.screenLocalCenter,w:e.screenLocalW,h:e.screenLocalH,shellW:t.x,shellH:t.y}}getScreenCornersWorld(e){if(!this.activeEntry||!this.activeEntry.nodes.ScreenPlane)return!1;this.root.updateMatrixWorld(!0);const t=this.activeEntry.nodes.ScreenPlane,i=this.activeEntry.screenLocalCorners;for(let a=0;a<4;a++)e[a].copy(i[a]).applyMatrix4(t.matrixWorld);return!0}getScreenCenterWorld(e){if(!this.activeEntry||!this.activeEntry.nodes.ScreenPlane)return e.copy(this.root.position);this.root.updateMatrixWorld(!0);const t=this.activeEntry.screenLocalCorners;e.set(0,0,0);for(let i=0;i<4;i++)e.add(t[i]);return e.multiplyScalar(.25).applyMatrix4(this.activeEntry.nodes.ScreenPlane.matrixWorld),e}getScreenNormalWorld(e){return!this.activeEntry||!this.activeEntry.nodes.ScreenPlane?e.set(0,0,1):(this.root.updateMatrixWorld(!0),this.activeEntry.nodes.ScreenPlane.getWorldQuaternion(this._tmpQuat),e.set(0,0,1).applyQuaternion(this._tmpQuat).normalize(),e.z<0&&e.negate(),e)}getSlotMount(){return this.activeEntry?.slotMount||null}getCartSlotWorldPosition(e){const t=this.getSlotMount();return t?(this.root.updateMatrixWorld(!0),t.getWorldPosition(e)):e.set(0,.25,0)}getLoadedInfo(){const e=[],t=[];for(const i of this.formEntries.values())i.isFallback?t.push(i.modelFile):e.push(i.modelFile);return{loadedModels:e,fallbackModels:t,loadedTextures:Array.from(this.loadedTextureNames)}}dispose(){for(const e of this.formEntries.values()){if(e.mould)for(const t of Object.values(e.mould))t.dispose();e.group.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.dispose()})}this.formEntries.clear();for(const e of this.loadedTextures.ao.values())e&&e.dispose();for(const e of this.loadedTextures.pcb.values())e&&e.dispose();for(const e of this._ownedCleanResources)e.dispose();this._ownedCleanResources=[],this._cleanTrimMat.dispose(),this.screenMat.dispose(),this.lensMat.dispose()}}const Dn=128;class Bg{constructor(e){this.spec=e;const t=e?.zzzArchiveFilter||{};this.overlayScene=new Yi,this.overlayCamera=new Zi(-1,1,1,-1,0,1),this.overlayMat=new wt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:0},uShutter:{value:0},uShutterPos:{value:0},uChroma:{value:0},uFlash:{value:0},uLcdOpacity:{value:0},uFilterStrength:{value:.72},uScanlineOpacity:{value:t.scanlineOpacity??.055},uGrainStrength:{value:t.grainStrength??.028},uEdgeChromaPx:{value:t.edgeChromaPx??1.4},uMaskRect:{value:new Et(0,0,0,0)},uAccent:{value:new Ee(e?.palette?.accent||"#E8F700")},uResolution:{value:new Qe(1440,900)}},vertexShader:`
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
      `}),this.overlayGeo=new en(2,2),this.overlayMesh=new je(this.overlayGeo,this.overlayMat),this.overlayMesh.frustumCulled=!1,this.overlayScene.add(this.overlayMesh),this.positions=new Float32Array(Dn*3),this.velocities=new Float32Array(Dn*3),this.lives=new Float32Array(Dn),this.maxLives=new Float32Array(Dn),this.colors=new Float32Array(Dn*3),this.sparkGeo=new fi,this.sparkGeo.setAttribute("position",new rn(this.positions,3)),this.sparkGeo.setAttribute("aLife",new rn(this.lives,1)),this.sparkGeo.setAttribute("aMaxLife",new rn(this.maxLives,1)),this.sparkGeo.setAttribute("aColor",new rn(this.colors,3)),this.sparkMat=new wt({transparent:!0,depthTest:!1,depthWrite:!1,blending:ya,vertexShader:`
        attribute float aLife;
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
          gl_PointSize = ratio > 0.0 ? (5.0 + ratio * 8.0) : 0.0;
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          if (vAlpha <= 0.005) discard;
          vec2 c = abs(gl_PointCoord - 0.5);
          if (max(c.x, c.y) > 0.45) discard;
          gl_FragColor = vec4(vColor, vAlpha);
        }
      `}),this.points=new vo(this.sparkGeo,this.sparkMat),this.points.frustumCulled=!1,this.points.visible=!1,this.activeSparkCount=0,this._sparkCursor=0,this._tmpColor=new Ee,this._paletteHex=["#E8F700","#58c4ff","#f472b6","#ffffff"]}attachSparksTo(e){e.add(this.points)}setMotionSpec(e){this.spec=e;const t=e?.zzzArchiveFilter||{},i=this.overlayMat.uniforms;t.scanlineOpacity!==void 0&&(i.uScanlineOpacity.value=t.scanlineOpacity),t.grainStrength!==void 0&&(i.uGrainStrength.value=t.grainStrength),t.edgeChromaPx!==void 0&&(i.uEdgeChromaPx.value=t.edgeChromaPx)}setResolution(e,t){this.overlayMat.uniforms.uResolution.value.set(Math.max(1,e),Math.max(1,t))}setAccent(e){e&&(this.overlayMat.uniforms.uAccent.value.set(e),this._paletteHex[0]=e)}setArchiveFilter(e){this.overlayMat.uniforms.uFilterStrength.value=We(e,0,1)}setReadingMaskRect(e,t,i){const a=this.overlayMat.uniforms.uMaskRect.value;if(!e||!e.visible||t<=0||i<=0){a.set(0,0,0,0);return}const r=We(e.left/t,0,1),s=We((e.left+e.width)/t,0,1),o=We(1-(e.top+e.height)/i,0,1),l=We(1-e.top/i,0,1);a.set(r,o,s,l)}cancel(){this.activeSparkCount=0,this.lives.fill(0),this.points.visible=!1,this.setFlash(0),this.setShutterState(0,!1)}burst(e,t=48,i=2.6){const a=Math.min(Dn,t|0);for(let r=0;r<a;r++){const s=this._sparkCursor%Dn;this._sparkCursor++;const o=s*3;this.positions[o]=e.x+(Math.random()-.5)*.2,this.positions[o+1]=e.y+(Math.random()-.5)*.14,this.positions[o+2]=e.z+.16;const l=Math.PI*2*r/a+(Math.random()-.5)*.35,c=i*(.45+Math.random()*.9);this.velocities[o]=Math.cos(l)*c,this.velocities[o+1]=Math.sin(l)*c*.85,this.velocities[o+2]=(Math.random()-.2)*c*.5;const h=.24+Math.random()*.24;this.lives[s]=h,this.maxLives[s]=h,this._tmpColor.set([16756312,9038591,16774868][r%3]),this.colors[o]=this._tmpColor.r,this.colors[o+1]=this._tmpColor.g,this.colors[o+2]=this._tmpColor.b}this.points.visible=!0,this.activeSparkCount=Math.max(this.activeSparkCount,a),this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.aLife.needsUpdate=!0,this.sparkGeo.attributes.aMaxLife.needsUpdate=!0,this.sparkGeo.attributes.aColor.needsUpdate=!0}setShutterState(e,t){const i=this.overlayMat.uniforms;if(!t){i.uShutter.value=0,i.uChroma.value=0,i.uFlash.value=0;return}const a=We(e,0,1),r=Math.sin(a*Math.PI);i.uShutter.value=r*.9,i.uShutterPos.value=1-a,i.uChroma.value=r*(this.spec.chromaticAberration?.maxOffset||.012)*40,i.uFlash.value=Math.pow(Math.max(0,1-Math.abs(a-.55)*4),2)*.5}setFlash(e){this.overlayMat.uniforms.uFlash.value=We(e,0,1)}setLcdOpacity(e){this.overlayMat.uniforms.uLcdOpacity.value=We(e,0,.12)}update(e,t){if(this.overlayMat.uniforms.uTime.value=t,this.activeSparkCount<=0)return;const i=Math.pow(.94,e*60);let a=0;for(let r=0;r<Dn;r++){let s=this.lives[r];if(s<=0)continue;if(s-=e,s<=0){this.lives[r]=0;continue}a++,this.lives[r]=s;const o=r*3;this.positions[o]+=this.velocities[o]*e,this.positions[o+1]+=this.velocities[o+1]*e,this.positions[o+2]+=this.velocities[o+2]*e,this.velocities[o]*=i,this.velocities[o+1]=this.velocities[o+1]*i-1*e}this.activeSparkCount=a,this.points.visible=a>0,this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.aLife.needsUpdate=!0}renderOverlay(e){const t=this.overlayMat.uniforms;if(!(t.uShutter.value>.001||t.uFlash.value>.001||t.uLcdOpacity.value>.001||t.uFilterStrength.value>.01))return;const a=e.autoClear;e.autoClear=!1,e.clearDepth(),e.render(this.overlayScene,this.overlayCamera),e.autoClear=a}dispose(){this.overlayGeo.dispose(),this.overlayMat.dispose(),this.sparkGeo.dispose(),this.sparkMat.dispose()}}class kg{constructor(){this.camPos=new J(0,0,4.2),this.camTarget=new J(0,0,0),this.targetCamPos=new J(0,0,4.2),this.targetCamTarget=new J(0,0,0),this.consolePos=new J(0,-.22,0),this.consoleRot=new Ai(0,0,0),this.consoleScale=2.4,this._corners=[new J,new J,new J,new J],this._mark=new J,this._rectCache={left:0,top:0,width:0,height:0,visible:!1}}_viewportAtZ0(e){const t=Math.max(.5,this.targetCamPos.z),i=gn.degToRad(e.fov),a=2*t*Math.tan(i*.5);return{w:a*e.aspect,h:a}}computeBootConsolePose(e,t,i,a){const r=e.getScreenMetricsLocal(),s=this._viewportAtZ0(t),o=s.w*.87/Math.max(.4,r.shellW),l=s.h*.68/Math.max(.4,r.shellH),c=Math.min(o,l);return i.set(0,Xi()?0:-.19,0),a.set(0,0,0),c}computeReadingConsolePose(e,t,i,a,r,s=1){const o=e.getScreenMetricsLocal(),l=this._viewportAtZ0(t);if(i==="breakout"){const A=l.h*1.45/Math.max(.2,o.h);return a.set(-o.center.x*A,-o.center.y*A,0),r.set(0,0,0),A}if(this.whole)return this.computeBootConsolePose(e,t,a,r);const c=Lt(),h=c&&t.aspect>=1.15,f=t.aspect<.95,d=Xi(),p=d?1-d/innerHeight:h?1.06:f?Math.min(.735,.78-56/window.innerHeight):.735,_=l.h*p/Math.max(.2,o.h),E=l.w*(t.aspect<.95?3:.78)/Math.max(.2,o.w),u=d?_:Math.min(_,E),m=d?Math.min(.95*l.w,l.h*(1-(d+64)/innerHeight-.05)/1.3):.95*l.w,T=s===1?u:we(Math.min(m/o.w,l.h*.73/o.h),u,s),w=d?-.5*l.h*d/innerHeight:h?.32*l.h-.5*o.h*u:-.235+(.735-p)*l.h*.5,I=d?.07*m:-.08*l.h,D=we(I,w,s);return a.set(-o.center.x*T,D-o.center.y*T,-o.center.z*T),r.set(0,0,0),T}computeBrowseConsolePose(e,t,i,a,r){const s=e.getScreenMetricsLocal(),o=this._viewportAtZ0(t),l=o.w*.86/Math.max(.4,s.shellW),c=o.h*.68/Math.max(.4,s.shellH),h=Math.min(l,Lt()&&t.aspect>1?c*.92:c),f=gn.degToRad(We(i??54,42,66)),d=-.24,p=.5+.13*We((t.aspect-.6)/.4,0,1),_=Lt()?(.5-p)*o.h*(1-d/this.targetCamPos.z):-.53;return a.set(0,_,d),r.set(f,0,0),h}projectScreenRect(e,t,i,a,r,s){const o=this._rectCache;if(o.quad=null,o.lens=null,!e||i<=0||a<=0)return o.left=0,o.top=0,o.width=0,o.height=0,o.visible=!1,o;if(r==="breakout"&&(s==="reading_zoom"||s==="landing_zoom"))return o.left=0,o.top=0,o.width=i,o.height=a,o.visible=!0,o;if(t.updateMatrixWorld(),!e.getScreenCornersWorld(this._corners))return o.left=0,o.top=0,o.width=0,o.height=0,o.visible=!1,o;const c=[];let h=1/0,f=-1/0,d=1/0,p=-1/0,_=!1;for(let T=0;T<4;T++){const w=this._corners[T];w.project(t),w.z>=-1&&w.z<=1&&(_=!0);const I=(w.x*.5+.5)*i,D=(-w.y*.5+.5)*a;c.push({x:I,y:D}),I<h&&(h=I),I>f&&(f=I),D<d&&(d=D),D>p&&(p=D)}o.quad=c.reverse();const E=e.activeEntry;if(E.lensMark){const T=this._mark.copy(E.lensMark).applyMatrix4(E.nodes.ScreenPlane.matrixWorld).project(t);o.lens={x:(1+T.x)*.5*i,y:(1-T.y)*.5*a}}const u=Math.max(0,f-h),m=Math.max(0,p-d);return o.left=Math.round(h*10)/10,o.top=Math.round(d*10)/10,o.width=Math.round(u*10)/10,o.height=Math.round(m*10)/10,o.visible=_&&u>8&&m>8,o}dampToTarget(e,t=9){const i=1-Math.exp(-t*We(e,0,.1));this.camPos.x=we(this.camPos.x,this.targetCamPos.x,i),this.camPos.y=we(this.camPos.y,this.targetCamPos.y,i),this.camPos.z=we(this.camPos.z,this.targetCamPos.z,i),this.camTarget.x=we(this.camTarget.x,this.targetCamTarget.x,i),this.camTarget.y=we(this.camTarget.y,this.targetCamTarget.y,i),this.camTarget.z=we(this.camTarget.z,this.targetCamTarget.z,i)}snapToTarget(){this.camPos.copy(this.targetCamPos),this.camTarget.copy(this.targetCamTarget)}}class zg{constructor(e,t={}){this.canvas=e,this.options=t||{},this.motionSpec=Zc(this.options.motionSpec),this.cartridges=Array.isArray(this.options.cartridges)?this.options.cartridges:[],this.experiments=this._normalizeExperiments(this.options.experiments),this.aesthetics={form:"gba",shell:"glacier",customColor:"#7EA8C8",wear:"used",...this.options.aesthetics||{}};const i=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;this.reducedMotion=!!(this.options.reducedMotion??i),this.initialRoute=this.options.initialRoute||null,this.onStateChange=typeof this.options.onStateChange=="function"?this.options.onStateChange:()=>{},this.onCartridgeHover=typeof this.options.onCartridgeHover=="function"?this.options.onCartridgeHover:()=>{},this.onCartridgeSelect=typeof this.options.onCartridgeSelect=="function"?this.options.onCartridgeSelect:()=>{},this.onBootComplete=typeof this.options.onBootComplete=="function"?this.options.onBootComplete:()=>{},this.onAudioCue=typeof this.options.onAudioCue=="function"?this.options.onAudioCue:()=>{},this.state="boot",this.phase="boot_static",this.bootSkipped=!1,this.startAt=null,this.bootElapsedMs=0,this.bootStartWallMs=0,this._renderedFrameCount=0,this.bootChimeFired=!1,this.confirmFired=!1,this.transitionState=null,this.activeSectionId=null,this.selectedCartridgeId=null,this.hoveredCartridgeId=null,this.disposed=!1,this.initialized=!1,this.renderer=null,this.scene=null,this.shelfScene=null,this.camera=null,this.studio=null,this.screenRenderer=null,this.shellMaterials=null,this.consoleRig=null,this.shelf=null,this.effects=null,this.handoff=new kg,this.raycaster=new Kc,this.pointerNdc=new Qe(-10,-10),this.pointerParallax=new Qe(0,0),this._frameSamples=new Float32Array(60),this._frameSampleCount=0,this._frameSampleIdx=0,this._lastRafTime=0,this._elapsedSec=0,this.lcdScale=(this.options.lcd??70)/70,this._rafId=0,this._rendererBackend="unknown",this._targetConsolePos=new J(0,-.24,0),this._targetConsoleRot=new Ai(0,0,0),this._targetConsoleScale=2.4,this._bootP0=new J,this._bootR0=new Ai,this._bootP1=new J,this._bootR1=new Ai,this._tmpVecA=new J,this._tmpVecB=new J,this._formSwapToken=0,this._lastEmittedPhase="",this._lastRectCheck=null,this._onResize=this._handleResize.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerDown=this._handlePointerDown.bind(this),this._onPointerLeave=this._handlePointerLeave.bind(this),this._onWheel=this._handleWheel.bind(this),this._tickBound=this._tick.bind(this)}_normalizeExperiments(e={}){const t={expA:"framed_zoom",expB:"fresnel",expC:"insert_ritual",swapSpeed:Qc,expD:"adaptive",...e};return t.expA==="inframe"&&(t.expA="framed_zoom"),t.expC==="eject850"&&(t.expC="insert_ritual"),t}async init(){if(this.initialized||this.disposed)return;this.renderer=new rm({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});const e=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(e),this.renderer.outputColorSpace=tn,this.renderer.toneMapping=Ha,this.renderer.toneMappingExposure=1.08,this.renderer.info.autoReset=!1,"transmissionResolutionScale"in this.renderer&&(this.renderer.transmissionResolutionScale=.65),this._detectBackend(),this.scene=new Yi,this.scene.background=new Ee(this.motionSpec.palette.bgBottom||"#0A0D13"),this.shelfScene=new Yi;const t=new Mo("#F4F6FC","#313748",1.45),i=new Nn("#FFFDF5",1.75);i.position.set(1.6,3.8,4.4);const a=new Nn("#B9CDFF",.9);a.position.set(-2.5,2,2.5),this.shelfScene.add(t,i,a),this.railLights={sHemi:t,sKey:i};const{width:r,height:s}=this._getCanvasSize();this.camera=new ii(36,r/Math.max(1,s),.1,30),this.camera.position.set(0,0,4.2),this.camera.lookAt(0,0,0),this.renderer.setSize(r,s,!1),this.studio=new pg(this.renderer,this.scene,this.motionSpec),this.shelfScene.environment=this.scene.environment,this.screenRenderer=new $c(this.motionSpec),this.screenRenderer.setForm(this.aesthetics.form),this.screenRenderer.setCartridgeCount(this.cartridges.length),this.shellMaterials=new Ig,this.interior=new mg(this.studio.lights,this.shellMaterials.shellMatFresnel),this.shellMaterials.applyConfig({expB:this.experiments.expB,form:this.aesthetics.form,wear:this.aesthetics.wear,shell:this.aesthetics.shell,customColor:this.aesthetics.customColor}),this.consoleRig=new Fg(this.shellMaterials,this.screenRenderer),this.scene.add(this.consoleRig.root),this.shelf=new $m(this.motionSpec,this.shellMaterials.finish,()=>this.wake()),this.shelf.reducedMotion=this.reducedMotion,this.shelfScene.add(this.shelf.root),this.shelf.attachFlyingTo(this.shelfScene,this.scene),this.effects=new Bg(this.motionSpec),this.effects.attachSparksTo(this.scene),this.effects.setResolution(r,s);const o=new URLSearchParams(location.search),l=o.get("light")!=="studio",c=o.get("focus")!=="off";this.studio.archiveEnabled=o.get("archive")!=="off";const h=l||c?Ws(()=>import("./OpticsStudy-Bq-dLL1G.js"),__vite__mapDeps([5,6,1,2,3]),import.meta.url).then(d=>d.installOptics(this,l,c)).catch(d=>console.warn("Using studio lighting",d)):null;if(await Promise.all([h,this.consoleRig.setActiveForm(this.aesthetics.form),this.shelf.init(),this.screenRenderer.ready,this.studio.ready]),this.disposed)return;this.shelf.resize(this.camera.aspect),this.shelf.setCartridges(this.cartridges),this._syncVisualOverlays(),window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerdown",this._onPointerDown),document.documentElement.addEventListener("pointerleave",this._onPointerLeave),this.canvas.addEventListener("wheel",this._onWheel,{passive:!0}),this.handoff.whole=!!this.options.whole;const f=this._parseInitialRoute(this.initialRoute);f?(this.bootSkipped=!0,this._enterReadingImmediate(f)):this.reducedMotion?(this.bootSkipped=!0,this._enterLandingImmediate()):this._startBootState(),this._visibility=()=>{const d=performance.now();if(document.hidden){this.hideTime=d;return}if(!this.hideTime)return;const p=_=>_&&_+d-Math.max(_,this.hideTime);this.bootStartWallMs=p(this.bootStartWallMs),this.startAt=p(this.startAt);for(const _ of[this.transitionState,this.viewTween])_?.startWallMs&&(_.startWallMs=p(_.startWallMs)),_?.start&&(_.start=p(_.start));this._lastRafTime=d,this.hideTime=null,this.wake()},document.addEventListener("visibilitychange",this._visibility),this._visibility(),this.initialized=!0,this._lastRafTime=performance.now(),this._rafId=requestAnimationFrame(this._tickBound)}_startBootState(){this.peek=null,this.returning=!1,this.viewTween=null,this.screenRenderer.samples.length=0,this.transitionState=null,this._setHoveredId(null),this.shelf.seatImmediate(Tt.id,this.consoleRig.getSlotMount()),this.screenRenderer.prepareLoadCard(Tt),this.shelf.setBrowseActive(!1),this.state="boot",this.phase="boot_static",this.startAt=null,this.bootElapsedMs=0,this.bootStartWallMs=0,this.titleReady=!1,this._renderedFrameCount=0,this.bootChimeFired=!1,this.confirmFired=!1,this.shellMaterials.setLedState("off"),this.screenRenderer.updateBootStatic(0,.25),this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState("boot",{phase:"boot_static",instant:!0})}_snapConsoleToTarget(){this.consoleRig&&(this.consoleRig.root.position.copy(this._targetConsolePos),this.consoleRig.root.rotation.copy(this._targetConsoleRot),this.consoleRig.root.scale.setScalar(this._targetConsoleScale),this.consoleRig.root.updateMatrixWorld(!0))}_detectBackend(){try{const e=this.renderer.getContext(),t=e.getExtension("WEBGL_debug_renderer_info");if(t){const i=e.getParameter(t.UNMASKED_RENDERER_WEBGL);if(i){this._rendererBackend=String(i);return}}this._rendererBackend=String(e.getParameter(e.RENDERER)||"webgl2")}catch{this._rendererBackend="webgl-unknown"}}_parseInitialRoute(e){if(!e||typeof e!="string")return null;const t=e.replace(/^#/,"").trim();return!t||t==="shelf"||t==="home"?null:t}_getCanvasSize(){const e=this.canvas.getBoundingClientRect();return{width:Math.max(1,Math.round(e.width||window.innerWidth||1440)),height:Math.max(1,Math.round(e.height||window.innerHeight||900))}}_handleResize(){if(this.disposed||!this.renderer||!this.camera)return;this.cancelRackTouch?.();const{width:e,height:t}=this._getCanvasSize();if(this.wake(),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.shelf.resize(this.camera.aspect),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,t,!1),this.effects?.setResolution(e,t),this._recomputeConsoleTargetForPhase(),this.shelf.insertAnim?.turn&&this.phase==="cart_flip_insert"){const i=this.shelf.insertAnim;i.turn=Ps(this,i),i.turn(We((i.timeline.elapsedMs||0)/i.timeline.flipMs,0,1))}(this.phase==="landing_zoom"||this.phase==="reading_zoom")&&this._snapConsoleToTarget(),this._syncVisualOverlays()}_handleWheel(e){if(!this.initialized||this.disposed)return;const t=this.canvas.getBoundingClientRect();if((t.height>0?(e.clientY-t.top)/t.height:1)<=.22&&this.shelf.getCanScroll()){const a=Math.sign(e.deltaY||e.deltaX);a!==0&&this.scrollShelf(a)}}_handlePointerMove(e){if(!this.initialized||this.disposed)return;const t=this.canvas.getBoundingClientRect();if(t.width<=0||t.height<=0)return;const i=(e.clientY-t.top)/t.height;if(this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-(i*2-1),e.pointerType==="touch")return;if(this.shelf.languageOpen){e.target===this.canvas&&(this.canvas.style.cursor=this._buttonHit(!0)?"pointer":"default");return}if(this.pointerParallax.copy(this.pointerNdc),this.wake(),this.state==="transition")return;if(this.state==="boot"&&this.startAt===null||this.state==="landing"||this.state==="reading"){const r=e.target===this.canvas&&(i<.18||this.peek)?this._raycastCartridgeId():null;this._peek(r),e.target===this.canvas&&(this.canvas.style.cursor=r||this._buttonHit()?"pointer":"default");return}this.state==="shelf"&&e.target===this.canvas?this._updateRaycastHover():this.canvas.style.cursor=this._buttonHit()?"pointer":"default"}_peek(e){this.peek===e||!e&&!this.peek||(this.peek=e,this.shelf.setBrowseActive(!!e,{onTitle:this.state==="boot"}),this._setHoveredId(e),this.wake(),!(this.reducedMotion||this.state==="boot")&&(e?(this.viewTween=null,this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,this.motionSpec.shelfHover?.consolePitchDeg??54,this._targetConsolePos,this._targetConsoleRot)):this._recomputeConsoleTargetForPhase()))}get tracking(){return!this.reducedMotion&&(this.state==="landing"||!!this.peek||!!this.returning)}_restPose(e){const t=this.consoleRig.root,i=this.reducedMotion?1:1-Math.exp(-e*12),a=this.shellMaterials.finish.uniforms.uPointer.value,r=this.state==="landing"&&!this.reducedMotion;if(this.peek&&(this.returning=!0),this.returning&&(t.position.lerp(this._targetConsolePos,i),t.scale.setScalar(we(t.scale.x,this._targetConsoleScale,i)),t.rotation.x=we(t.rotation.x,this._targetConsoleRot.x,i),t.rotation.y=we(t.rotation.y,this.peek?a.x*.04:0,i),!this.peek&&Math.abs(t.scale.x-this._targetConsoleScale)<.001&&t.position.distanceTo(this._targetConsolePos)<.001&&(this.returning=!1,this._snapConsoleToTarget(),this.options.onGeometryChange?.())),r&&!this.peek){const s=this.returning?i:1;this._pointerPose(0,s)}}pressLanguageButton(e){if(!this.initialized||this.disposed||!this.shelf.languageOpen)return;const t=this.canvas.getBoundingClientRect();this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2);const i=this._buttonHit(!0);if(i)return i.startsWith("Btn")?this.consoleRig.pressButton(i):this.consoleRig.activeEntry.pad.press(i),this.wake(),i}_buttonHit(e=!1){if(e&&(1-this.pointerNdc.y)*.5<(this.shelf.rackFraction||.14))return null;const{nodes:t}=this.consoleRig.activeEntry;this.raycaster.setFromCamera(this.pointerNdc,this.camera);for(const i of["BtnA","BtnB","BtnStart","BtnSelect","DPad","BtnL","BtnR"]){const a=t[i];if(!a)continue;const[r]=this.raycaster.intersectObject(a,!0);if(r)return i!=="DPad"?i:this.consoleRig.activeEntry.pad.directionAt(r.point)}if(e)return null;if(t.ShellAccent&&this.raycaster.intersectObject(t.ShellAccent,!0).length){if(this.state==="boot")return"screen";if(this.state==="shelf")return"BtnB";if(["landing","reading"].includes(this.state))return"zoom"}return(this.state==="boot"||this.state==="shelf")&&t.ShellOuter&&this.raycaster.intersectObject(t.ShellOuter,!1).length?this.state==="boot"?"screen":"BtnB":null}startTitle(){if(this.state==="boot"&&this.startAt===null){if(this._peek(null),this.phase!=="boot_logo"||this.bootElapsedMs<Nt.wake+Nt.drop)return this.skipBoot();this.consoleRig.pressButton("BtnStart"),this.startAt=performance.now()+78,this.onAudioCue("select")}}setWhole(e){if(this.handoff.whole=e,!["reading","landing"].includes(this.state))return;const t=this.consoleRig.root;this.viewTween={pos:t.position.clone(),scale:t.scale.x,start:performance.now()},this._recomputeConsoleTargetForPhase(),this.reducedMotion&&(this.viewTween=null,this._snapConsoleToTarget())}home(){if(this.activeSectionId=null,this.selectedCartridgeId=null,this._setHoveredId(null),this.peek=null,this.returning=!1,this.viewTween=null,this.transitionState?.mode==="extract"&&!this.transitionState.repair){this.transitionState.targetId=null;return}if(this.shelf.insertedId===Tt.id)return this._enterLandingImmediate();if(!this.reducedMotion&&this.shelf.seatedGroup.visible&&this.shelf.seatedGroup.parent===this.consoleRig.getSlotMount())return Gi(this,null);this._enterLandingImmediate()}_handlePointerLeave(e){e.pointerType!=="touch"&&(this.pointerParallax.set(0,0),this._peek(null),this.wake(),this.hoveredCartridgeId&&!this.shelf.languageOpen&&this._setHoveredId(null))}_handlePointerDown(e){if(!this.initialized||this.disposed||e.button!==0)return;if(this.shelf.languageOpen){e.preventDefault();return}if(this.introPending&&this.state==="boot")return this.skipBoot();const t=this.canvas.getBoundingClientRect();if(this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),e.pointerType==="touch"&&Lt()&&this.state!=="transition"){if(e.isPrimary===!1||this.cancelRackTouch)return;const r=this._rackSlot();if(r&&(this.state==="landing"||this.state==="reading")){this._startRackTouch(e,t,r);return}if(r&&this.state==="boot")return this.hoverCartridgeById(r)}if(this.state==="transition"){const r=this.pointerNdc.y>.71&&this._raycastCartridgeId();if(r&&r!==this.transitionState?.targetId)return this._pickCartridge(r);const s=this._buttonHit();return["BtnL","BtnR","BtnB","BtnA"].includes(s)?this.options.onControl(s,!0,e.pointerId):this.completeCut()}const i=this._raycastCartridgeId();if(i){if(e.pointerType==="touch"&&this.hoveredCartridgeId!==i){this.hoverCartridgeById(i);return}return this._pickCartridge(i)}const a=this._buttonHit();a==="screen"?this.startTitle():a&&(["Up","Down","Left","Right"].includes(a)&&this.canvas.setPointerCapture?.(e.pointerId),this.options.onControl(a,!0,e.pointerId))}_pickCartridge(e){this.onCartridgeSelect(this.shelf.findById(e).cartridge),e!==Tt.id&&this.openSection(e)}_rackSlot(){const e=(1-this.pointerNdc.y)*.5;if(e<0||e>=(this.shelf.rackFraction||.14))return null;const t=this.pointerNdc.x*this.shelf.span*.5-this.shelf.scrollX;return this.shelf.slots.find(i=>i.pivot.visible&&Math.abs(i.baseX-t)<this.shelf.spacingX*.5)?.id}_startRackTouch(e,t,i){let a=!1,r=i;const s=this.canvas,o=new AbortController,l=()=>{!r||this.state==="transition"||this.disposed||(a=!0,this.hoverCartridgeById(r))},c=setTimeout(l,350);this.cancelRackTouch=()=>{clearTimeout(c),o.abort(),this.cancelRackTouch=null};const h=f=>{if(e.pointerId===f.pointerId){if(this.pointerNdc.set((f.clientX-t.left)/t.width*2-1,1-(f.clientY-t.top)/t.height*2),r=this._rackSlot(),f.type==="pointermove"){r&&(a||Math.abs(f.clientX-e.clientX)>12)&&r!==this.hoveredCartridgeId&&l();return}this.cancelRackTouch(),f.type==="pointerup"&&!a&&r===i&&this.state!=="transition"&&this._pickCartridge(i)}};s.setPointerCapture(e.pointerId);for(const f of["pointermove","pointerup","pointercancel","lostpointercapture"])s.addEventListener(f,h,{signal:o.signal})}_raycastCartridgeId(){const e=this.shelf.getHitTargets();if(!e.length)return null;if(this.state==="shelf"||this.peek){const a=this._rackSlot();if(a&&a!==this.shelf.insertedId)return a}this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObjects(e,!1);if(!t.length)return null;const i=t[0].object.userData?.cartId||null;return i&&i===this.shelf.insertedId?null:i}_updateRaycastHover(){const e=this._raycastCartridgeId();this._setHoveredId(e),this.canvas.style.cursor=e||this._buttonHit()?"pointer":"default"}_setHoveredId(e){if(!this.shelf.setHoveredId(e))return;this.hoveredCartridgeId=e;const i=e?this.shelf.findById(e):null;this.onCartridgeHover(i?i.cartridge:null),i&&this.onAudioCue("hover",i.cartridge)}hoverCartridgeById(e){this.shelf&&(e&&this.phase!=="shelf_browse"&&this.state!=="transition"&&this.enterShelfBrowse(),this._setHoveredId(e||null),this.shelf.setFocusedId(e||null))}focusCartridge(e){this.hoverCartridgeById(e)}scrollShelf(e=1){this.wake(),this._setHoveredId(null),this.shelf.setFocusedId(null),this.shelf?.scrollShelf(e),this.onAudioCue("hover")}_contact(e){this.state="transition",this.phase=e,this.transitionState={mode:"contact",targetId:"contact",startWallMs:performance.now()},e==="contact_fail"?(this.screenRenderer.showRestart(825,!1),this.shellMaterials.setLedState("idle",this._elapsedSec)):(this.shellMaterials.setLedState("off"),e==="contact_blow"&&this.onAudioCue("breath")),this._emitState(this.state,{phase:e})}completeCut(e=!1){const t=this.transitionState;if(t){if(e&&t.targetId==="contact")return this.effects.cancel(),this.contactClean=!0,this._enterReadingImmediate("contact");if(this.phase==="contact_fail")return Gi(this,"contact",!0);if(this.phase==="contact_pins")return this._contact("contact_blow");if(!(t.repair||t.mode==="contact")){if(this.effects.cancel(),!t.targetId)return this._enterLandingImmediate();if(t.targetId==="contact"&&!this.contactClean)return this.shelf.seatImmediate("contact",this.consoleRig.getSlotMount()),this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._contact("contact_fail");this._enterReadingImmediate(t.targetId)}}}enterShelfBrowse(){if(this.disposed||!this.initialized||this.phase==="shelf_browse"&&this.state==="shelf")return;this.viewTween=null,this.transitionState=null,this.effects.cancel(),this.browseTitleTime=this.state==="boot"?Math.max(Nt.drop,this.bootElapsedMs-Nt.wake):null,this.state="shelf",this.phase="shelf_browse",this.peek=null,this.returning=!1,this.shelf.setBrowseActive(!0),this.effects.setShutterState(0,!1),this.effects.setFlash(0),this.shellMaterials.setLedState("idle",this._elapsedSec);const e=this.motionSpec.shelfHover?.consolePitchDeg??54;this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,e,this._targetConsolePos,this._targetConsoleRot),this._syncVisualOverlays(),this._emitState("shelf",{phase:"shelf_browse",screenRect:this.getScreenRectPx()})}exitShelfBrowse(){if(!(this.disposed||!this.initialized)){if(this._setHoveredId(null),this.shelf.setBrowseActive(!1),this.state==="shelf"&&this.browseTitleTime!=null){this.state="boot",this.phase="boot_logo",this.startAt=null,this.bootElapsedMs=Nt.wake+this.browseTitleTime,this.bootStartWallMs=performance.now()-this.bootElapsedMs,this.browseTitleTime=null,this.titleReady=!1,this._recomputeConsoleTargetForPhase(),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState("boot",{phase:this.phase});return}this.activeSectionId?this._enterReadingImmediate(this.activeSectionId):this._enterLandingImmediate()}}skipBoot(){this.disposed||this.state!=="boot"||(this.bootSkipped=!0,this._enterLandingImmediate(),this.onBootComplete())}replayBoot(){this.disposed||!this.initialized||(this.activeSectionId=null,this.selectedCartridgeId=null,this.bootSkipped=!1,this.reducedMotion?this.home():this._startBootState())}returnToShelf(){this.enterShelfBrowse(),this.onAudioCue("return")}openSection(e,{instant:t=!1,quick:i=!1,from:a=null}={}){if(this.viewTween=null,this.disposed)return;const r=String(e||"about").replace(/^#/,"");if(r===Tt.id)return this.home();const s=this.shelf?.findById(r),o=s?s.cartridge:this._synthesizeCartridgeMeta(r);if(this.state==="boot"&&(this.bootSkipped=!0),this.peek=null,this.returning=!1,this.effects.cancel(),this.activeSectionId=r,this.selectedCartridgeId=o.id,this.effects.setAccent(o.accentColor||"#E8F700"),this._setHoveredId(null),this.shelf.setBrowseActive(!1),t||this.reducedMotion){this._enterReadingImmediate(r);return}if(this.screenRenderer.prepareLoadCard(o),this.transitionState?.mode==="extract"&&!this.transitionState.repair){this.transitionState.targetId=r;return}if(this.shelf.seatedGroup.visible&&this.shelf.seatedGroup.parent===this.consoleRig.getSlotMount()&&this.shelf.insertedId!==r&&this.experiments.expC!=="shutter220")return Gi(this,r);const l=s?.id==="contact"&&!this.contactClean,c=!l&&!a&&(i||!s||this.experiments.expC==="shutter220")?"shutter220":"insert_ritual";if(this.transitionState={mode:c,challenge:l,targetId:r,cart:o,startWallMs:performance.now(),durationMs:205,...Xa(this.experiments.swapSpeed)},c==="shutter220"){this.transitionState.durationMs=Math.min(220,this.motionSpec.transitionShutter220?.durationMs||205),this.state="transition",this.phase="cart_flip_insert",this.shelf.seatImmediate(o.id,this.consoleRig.getSlotMount()),this.screenRenderer.showCartridgeLoadCard(o,0);const p=this.shelf.getWorldCenterOf(o.id,this._tmpVecA);this.effects.burst(p||this.consoleRig.root.position,23,2.35),this.onAudioCue("shutter",o),this._emitState("transition",{phase:this.phase,mode:c,sectionId:r,cartridge:o});return}if(!Jt.overlap&&this.experiments.swapSpeed==="fast"){const p=this.motionSpec.cartridgeInsert||{};Object.assign(this.transitionState,{flipMs:Math.max(260,p.detachAndFlip180Ms||380),dropMs:Math.max(200,p.dropIntoSlotMs||390),snapMs:Math.max(80,p.seatSnapMs||120),zoomAt:315,bootAt:735})}const h=this.motionSpec.shelfHover?.consolePitchDeg??54,f=gn.degToRad(h);this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,h,this._targetConsolePos,this._targetConsoleRot),this.shellMaterials.setLedState("off"),this.screenRenderer.begin("off");const d=this.consoleRig.getCartSlotWorldPosition(this._tmpVecB);if(this.shelf.startInsertRitual(o.id,this.consoleRig.getSlotMount(),d,f,{from:a,timeline:this.transitionState}),Jt.evenTurn&&this.shelf.insertAnim){const p=this.shelf.insertAnim;p.turn=Ps(this,p),p.turn(0)}this.state="transition",this.phase="cart_flip_insert",this.onAudioCue("select",o),this._syncVisualOverlays(),this._emitState("transition",{phase:"cart_flip_insert",mode:c,sectionId:r,cartridge:o})}_cartridgePose(e,t,i){e.pushMs=Lt()&&!this.handoff.whole&&!this.reducedMotion?180:0;const a=e.pushMs?Pn(We((t-e.bootMs-e.labelMs)/e.pushMs,0,1)):1;return this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,i,this._targetConsoleRot,a)}_advanceCartridgeBoot(e,t){t<0||(t<e.bootMs?(this.phase!=="cart_boot"&&(this.shellMaterials.setLedState("boot",this._elapsedSec),this.phase="cart_boot",this.onAudioCue("logo",e.bootMs),this._emitState("transition",{phase:this.phase})),this.screenRenderer.showRestart(t,!e.challenge,e.bootMs)&&!e.challenge&&!e.confirmFired&&(e.confirmFired=!0,this.onAudioCue("confirm"))):e.challenge?this._contact("contact_fail"):t<e.bootMs+e.labelMs?this._showCartridgeTitle(e.cart,(t-e.bootMs)/e.labelMs):t<e.bootMs+e.labelMs+e.pushMs?this.screenRenderer.showReadingBackdrop(e.cart.id):e.cart.id===Tt.id?this._enterLandingImmediate():this._enterReadingImmediate(e.targetId))}_showCartridgeTitle(e,t){this.phase!=="cart_title"&&(this.phase="cart_title",this._emitState("transition",{phase:this.phase,cartridge:e})),this.screenRenderer.showCartridgeLoadCard(e,t)}_enterLandingImmediate(){this.shelf.seatImmediate(Tt.id,this.consoleRig.getSlotMount()),this.transitionState=null,this.activeSectionId=null,this.selectedCartridgeId=null,this.returning=!1,this.peek=null,this._setHoveredId(null),this.state="landing",this.phase="landing_zoom",this.shelf.setBrowseActive(!1),this.effects.setShutterState(0,!1),this.effects.setFlash(0),this.shellMaterials.setLedState("idle",this._elapsedSec),this.screenRenderer.showReadingBackdrop("landing"),this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._restPose(0),this._syncVisualOverlays(),this._emitState("landing",{phase:"landing_zoom",isLanding:!0,instant:!0,screenRect:this.getScreenRectPx()})}setWorkLandscape(e,t){if(!(this.state!=="reading"||!(this.activeSectionId==="works"||this.activeSectionId?.startsWith("work/")))){if(this.workSpill=null,t?.naturalWidth&&new URL(t.src,location.href).origin===location.origin){this.screenRenderer.showReadingBackdrop("works",t);const i=new Ee(e.accentColor||"#789ac6");this.workSpill=[.007+.032*i.r,.007+.032*i.g,.007+.032*i.b]}else this.screenRenderer.showReadingBackdrop("works");this.wake()}}_enterReadingImmediate(e){this.transitionState=null,this.activeSectionId=e,this._setHoveredId(null),this.state="reading",this.phase="reading_zoom",this.shelf.setBrowseActive(!1);const t=this.shelf.findById(e)?e:e.startsWith("paper/")?"research":e.startsWith("work/")?"works":e==="contact"?"cv":e;this.shelf.seatImmediate(t,this.consoleRig.getSlotMount()),this.effects.setShutterState(0,!1),this.effects.setFlash(0),this.shellMaterials.setLedState("idle",this._elapsedSec),this.shelf?.findById(e)?.cartridge||this._synthesizeCartridgeMeta(e),this.screenRenderer.showReadingBackdrop(t),this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState("reading",{phase:"reading_zoom",sectionId:e,instant:!0,screenRect:this.getScreenRectPx()})}_recomputeConsoleTargetForPhase(){if(!(!this.consoleRig||!this.camera))if(this.peek&&this.state!=="boot")this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,this.motionSpec.shelfHover?.consolePitchDeg??54,this._targetConsolePos,this._targetConsoleRot);else if(this.phase==="boot_static"||this.phase==="boot_logo"||this.phase==="console_upright")this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot);else if(this.phase==="shelf_browse"||this.phase==="cart_flip_insert"||this.phase==="cart_drop"||this.phase==="cart_seated"){const e=this.motionSpec.shelfHover?.consolePitchDeg??54;this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,e,this._targetConsolePos,this._targetConsoleRot)}else this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot)}setLCD(e){this.lcdScale=e/70,this.consoleRig?.screenMat&&(this.consoleRig.screenMat.uniforms.uMaskStrength.value=1),(this.state==="boot"||this.state==="transition")&&this._syncVisualOverlays()}_syncVisualOverlays(){if(!this.effects||!this.consoleRig)return;if(this.phase==="landing_zoom"||this.phase==="reading_zoom"){const t=this.experiments.expD==="lcd4"?this.motionSpec.scanline?.readingLcd4Opacity??.04:0;this.effects.setLcdOpacity(t),this.effects.setArchiveFilter(0),this.consoleRig.setScreenLcdGrid(t>0?.14*this.lcdScale:0);const{width:i,height:a}=this._getCanvasSize(),r=this.getScreenRectPx();this.effects.setReadingMaskRect(r,i,a)}else this.effects.setLcdOpacity(0),this.effects.setArchiveFilter(this.phase==="shelf_browse"?.65:this.phase==="boot_logo"?.18:.3),this.consoleRig.setScreenLcdGrid(.06*this.lcdScale),this.effects.setReadingMaskRect(null,0,0)}setExperiments(e={}){if(this.disposed)return;const t=this._normalizeExperiments({...this.experiments,...e}),i=this.experiments.expA,a=this.experiments.expB;this.experiments=t,this.shellMaterials&&t.expB!==a&&(this.shellMaterials.applyConfig({expB:t.expB}),this.consoleRig?.refreshMaterials(),this.onAudioCue("switch")),(this.phase==="landing_zoom"||this.phase==="reading_zoom")&&t.expA!==i?(this._recomputeConsoleTargetForPhase(),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState(this.phase==="landing_zoom"?"landing":"reading",{phase:this.phase,isLanding:this.phase==="landing_zoom",sectionId:this.activeSectionId,screenRect:this.getScreenRectPx()})):this._syncVisualOverlays()}setAesthetics(e={}){if(this.disposed)return;this.wake();const t=this.aesthetics.form;if(this.aesthetics={...this.aesthetics,...e},this.shellMaterials&&(this.shellMaterials.applyConfig({shell:this.aesthetics.shell,form:this.aesthetics.form,wear:this.aesthetics.wear,customColor:this.aesthetics.customColor}),this.consoleRig?.refreshMaterials()),this.aesthetics.form!==t&&this.consoleRig){const i=++this._formSwapToken,a=this.aesthetics.form;this.screenRenderer?.setForm(a),this.consoleRig.setActiveForm(a).then(()=>{this.disposed||i!==this._formSwapToken||(this.shelf.insertedId&&this.shelf.seatImmediate(this.shelf.insertedId,this.consoleRig.getSlotMount()),this._recomputeConsoleTargetForPhase(),this._snapConsoleToTarget(),this._syncVisualOverlays(),this.options.onGeometryChange?.(),this.wake(),this.onAudioCue("switch"))})}}setLanguageTray(e){!this.shelf||this.disposed||(e&&this.peek&&this._peek(null),this.shelf.setLanguageTray(e),this.wake())}previewLanguage(e){!this.shelf||this.disposed||(this.shelf.previewLanguage(e),this.screenRenderer.previewLanguage=e,this.wake())}updateCartridges(e){this.disposed||(this.cartridges=Array.isArray(e)?e:[],this.screenRenderer?.setCartridgeCount(this.cartridges.length),this.shelf?.setCartridges(this.cartridges),this.wake())}getScreenRectPx(){if(!this.initialized||!this.consoleRig||!this.camera)return{left:0,top:0,width:0,height:0,visible:!1};const{width:e,height:t}=this._getCanvasSize(),i=this.handoff.projectScreenRect(this.consoleRig,this.camera,e,t,this.experiments.expA,this.phase);return{left:i.left,top:i.top,width:i.width,height:i.height,visible:i.visible,quad:i.quad,lens:i.lens}}getDiagnostics(){let e=0,t=0;if(this._frameSampleCount>0){let c=0;const h=[];for(let f=0;f<this._frameSampleCount;f++){const d=this._frameSamples[f];c+=d,h.push(d)}e=c/this._frameSampleCount,h.sort((f,d)=>f-d),t=h[Math.min(h.length-1,Math.floor(h.length*.95))]}const i=this.consoleRig?this.consoleRig.getLoadedInfo():{loadedModels:[],fallbackModels:[],loadedTextures:[]},a=this.shelf?this.shelf.getLoadedInfo():{modelFile:"cartridge.glb",isFallback:!0},r=[...i.loadedModels],s=[...i.fallbackModels];a.isFallback?s.push(a.modelFile):r.push(a.modelFile);const o=this.renderer?.info,l=this.consoleRig?Math.round(gn.radToDeg(this.consoleRig.root.rotation.x)*10)/10:0;return{state:this.state,phase:this.phase,insertedCartridgeId:this.shelf?.insertedId||null,consolePitchDeg:l,bootElapsedMs:Math.round(this.bootElapsedMs),canScrollShelf:this.shelf?this.shelf.getCanScroll():!1,screenRectPx:this.getScreenRectPx(),rendererBackend:this._rendererBackend,drawCalls:o?.render?.calls??0,triangles:o?.render?.triangles??0,geometries:o?.memory?.geometries??0,textures:o?.memory?.textures??0,loadedModels:r,fallbackModels:s,loadedTextures:i.loadedTextures,frameMsAvg:Math.round(e*100)/100,frameMsP95:Math.round(t*100)/100,fps:e>0?Math.round(1e3/e*10)/10:0,bootSkipped:this.bootSkipped,activeForm:this.aesthetics.form,activeShell:this.aesthetics.shell,activeMapping:"sections",experiments:{...this.experiments},cartridgeCount:this.cartridges.length,hoveredCartridgeId:this.hoveredCartridgeId,selectedCartridgeId:this.selectedCartridgeId}}_synthesizeCartridgeMeta(e){return{id:e,title:e.toUpperCase(),category:e.startsWith("paper/")?"PAPER":e.startsWith("work/")?"WORK":"CORE",accentColor:"#2E7BFF"}}_emitState(e,t={}){this.mist&&this.phase!=="contact_blow"&&(this.mist.visible=!1),this.wake(),this._lastEmittedPhase=t.phase||this.phase,this.onStateChange({state:e,...t})}wake(){this.awakeUntil=performance.now()+850}_tick(e){if(this.disposed||(this._rafId=requestAnimationFrame(this._tickBound),document.hidden)||this.introPending&&this.state==="boot"&&this._renderedFrameCount>=2)return;const t=e-this._lastRafTime;this._lastRafTime=e,t>0&&t<500&&(this._frameSamples[this._frameSampleIdx]=t,this._frameSampleIdx=(this._frameSampleIdx+1)%this._frameSamples.length,this._frameSampleCount<this._frameSamples.length&&this._frameSampleCount++);const i=We(t*.001,.001,.05);if(this._elapsedSec+=i,this.viewTween){const r=this.viewTween,s=We((performance.now()-r.start)/470,0,1),o=Pn(s);this.consoleRig.root.position.lerpVectors(r.pos,this._targetConsolePos,o),this.consoleRig.root.scale.setScalar(we(r.scale,this._targetConsoleScale,o)),s>=1&&(this.viewTween=null,this.wake())}if((this.state==="reading"||this.state==="landing")&&!this.viewTween&&!this.consoleRig.buttonPressTimers.size&&!this.consoleRig.activeEntry?.pad?.active&&e>this.awakeUntil&&e-this.lastDraw<83)return;this.lastDraw=e,this.screenRenderer.rafTime=e,this._updateState(i),this.shellMaterials.finish.uniforms.uPointer.value.lerp(this.pointerParallax,1-Math.exp(-i*6)),this.consoleRig.update(i),this.shelf.update(i,this._elapsedSec,r=>{(r==="cart_seat_snap"||r==="cart_seated_done")&&!this.transitionState?.struck?(this.transitionState&&(this.transitionState.struck=!0),this.onAudioCue("insert"),this.effects.burst(this.consoleRig.getCartSlotWorldPosition(this._tmpVecA),26,.92)):r==="drop_start"&&this.onAudioCue("slide")},this.studio.archiveEnabled&&this.state==="transition"),this.studio.update(this,i),this.effects.update(i,this._elapsedSec),this.renderer.info.reset(),this.interior.render(this.renderer,this.scene,this.camera,this.consoleRig,this.shelf),this.renderer.render(this.scene,this.camera);const a=this.renderer.autoClear;if(this.renderer.autoClear=!1,this.renderer.clearDepth(),this.renderer.render(this.shelfScene,this.camera),this.renderer.autoClear=a,this.edgeFocus?.render(this,i),this.effects.renderOverlay(this.renderer),this._renderedFrameCount++,!this.presented){this.presented=!0;const r=this.options.onFirstFrame?.();r&&(this.introPending=!0,r.then(()=>{this.introPending=!1,this._lastRafTime=performance.now()}))}this._renderedFrameCount===1&&this.state==="boot"&&this._prepareCartridge(),this.state==="boot"&&this._renderedFrameCount>=2&&!this.introPending&&!this.bootStartWallMs&&(this.bootStartWallMs=performance.now())}_prepareCartridge(){const{shelf:e,renderer:t,camera:i,scene:a}=this,r=e.slots[0];if(!r||new URLSearchParams(location.search).get("prewarm")==="off"||(e.seatedLabelMat.map??=r.labelMat.map,t.compile(e.seatedGroup,i,a),t.compile(r.pivot,i,this.shelfScene),t.compile(this.effects.points,i,a),!this.interior.entry))return;const s=t.getRenderTarget(),o=i.layers.mask;try{i.layers.set(1),t.setRenderTarget(this.interior.target),t.compile(e.seatedGroup,i,a)}finally{i.layers.mask=o,t.setRenderTarget(s)}}_revealPose(){const e=this.consoleRig.root;e.position.copy(this._targetConsolePos),e.scale.setScalar(this._targetConsoleScale);const t=1-Pn(We(this.bootElapsedMs/1340,0,1)),i=Jt.approach;e.scale.multiplyScalar(1+(i?.52:-.32)*t),this._pointerPose(t),i&&(e.position.x-=t*this._targetConsoleScale*.43)}_pointerPose(e=0,t=1){const i=this.consoleRig.root.rotation,a=this.shellMaterials.finish.uniforms.uPointer.value,r=Jt.approach;i.set(we(i.x,(r?.42:-.18)*e-a.y*.053,t),we(i.y,(r?-.5:.16)*e+a.x*.068,t),(r?-.123:.035)*e)}_updateState(e){if(this.state==="boot"){const t=this.motionSpec.boot,i=Nt.wake,a=performance.now();this.bootElapsedMs=this.bootStartWallMs?Math.max(0,a-this.bootStartWallMs):0;const r=this.startAt===null?-1:a-this.startAt;if(this.bootElapsedMs<i)this.phase="boot_static",this.screenRenderer.updateBootStatic(this.bootElapsedMs,this.bootElapsedMs/i),this.shellMaterials.setLedState(this.bootElapsedMs>=(t.ledIgniteAtMs||120)?"boot":"off",this._elapsedSec),this._revealPose();else if(r<0){this.phase!=="boot_logo"&&(this.phase="boot_logo",this._emitState("boot",{phase:"boot_logo"}));const s=this.bootElapsedMs-i;s>=Nt.drop&&!this.titleReady&&(this.titleReady=!0,this.options.onTitleReady?.()),s>=Nt.menuLoadAt&&s<Nt.drop?this.screenRenderer.showCartridgeLoadCard(Tt,(s-Nt.menuLoadAt)/(Nt.drop-Nt.menuLoadAt)):this.screenRenderer.updateBootLogo(s)&&!this.confirmFired&&(this.confirmFired=!0,this.onAudioCue("confirm")),this.shellMaterials.setLedState("boot",this._elapsedSec),!this.bootChimeFired&&s>=100&&(this.bootChimeFired=!0,this.onAudioCue("boot")),this._revealPose()}else if(r<Nt.push){this.phase!=="boot_zoom"&&(this.phase="boot_zoom",this._emitState("boot",{phase:"boot_zoom"}));const s=r/Nt.push;this.screenRenderer.updateBootLogo(this.bootElapsedMs-i,s);const o=Pn(s),l=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._bootP0,this._bootR0),c=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._bootP1,this._bootR1);this.consoleRig.root.position.lerpVectors(this._bootP0,this._bootP1,o),this._pointerPose(),this.consoleRig.root.scale.setScalar(we(l,c,o))}else this._enterLandingImmediate(),this.onBootComplete();return}if(this.state==="shelf"){this.consoleRig.root.rotation.z*=Math.exp(-16*e);const t=this.reducedMotion?1:1-Math.exp(-8.5*e);this.consoleRig.root.position.lerp(this._targetConsolePos,t),this.consoleRig.root.rotation.x=we(this.consoleRig.root.rotation.x,this._targetConsoleRot.x,t),this.consoleRig.root.rotation.y=we(this.consoleRig.root.rotation.y,this.pointerParallax.x*.04,t),this.consoleRig.root.scale.setScalar(we(this.consoleRig.root.scale.x,this._targetConsoleScale,t)),this.browseTitleTime!=null&&(this.browseTitleTime+=e*1e3,this.screenRenderer.updateBootLogo(this.browseTitleTime));return}if(this.state==="transition"&&this.transitionState){const t=this.transitionState,i=Math.max(0,performance.now()-t.startWallMs);if(t.mode==="extract")return tg(this,t,i);if(t.mode==="menu")return ng(this,t,i);if(t.mode==="contact")return ig(this,t,i);if(t.mode==="shutter220"){const s=We(i/t.durationMs,0,1);this.screenRenderer.showCartridgeLoadCard(t.cart,s),this.effects.setShutterState(s,!0),s>=1&&this._enterReadingImmediate(t.targetId);return}t.elapsedMs=i;const a=t.flipMs,r=a+t.dropMs+t.snapMs;if(i<r){const s=i<a?"cart_flip_insert":i<a+t.dropMs?"cart_drop":"cart_seated";this.phase!==s&&(this.phase=s,this._emitState("transition",{phase:s,mode:"insert_ritual",sectionId:t.targetId}));const o=i>=a?1:1-Math.exp(-16*e*290/a);this.consoleRig.root.position.lerp(this._targetConsolePos,o),this.consoleRig.root.rotation.z*=1-o,this.consoleRig.root.rotation.x=we(this.consoleRig.root.rotation.x,this._targetConsoleRot.x,o),this.consoleRig.root.rotation.y=we(this.consoleRig.root.rotation.y,0,o),this.consoleRig.root.scale.setScalar(we(this.consoleRig.root.scale.x,this._targetConsoleScale,o))}else{const s=this.consoleRig.root,o=i-r;t.join||(t.join={pos:s.position.clone(),rot:s.rotation.clone(),scale:s.scale.x},this.phase="console_upright",this._emitState("transition",{phase:this.phase,mode:t.mode,sectionId:t.targetId}));const l=1-(1-We(o/t.riseMs,0,1))**3,c=Pn(We((o-t.zoomAt)/t.zoomMs,0,1)),h=t.challenge?this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._tmpVecA,this._targetConsoleRot):this._cartridgePose(t,o-t.bootAt,this._tmpVecA);s.position.lerpVectors(t.join.pos,this._tmpVecA,c),s.rotation.set(t.join.rot.x*(1-l),t.join.rot.y*(1-l),0),s.scale.setScalar(we(t.join.scale,h,c)),this._advanceCartridgeBoot(t,o-t.bootAt)}return}(this.state==="reading"||this.state==="landing")&&(this._restPose(e),this.shellMaterials.setLedState("idle",this._elapsedSec))}dispose(){document.removeEventListener("visibilitychange",this._visibility),!this.disposed&&(this.disposed=!0,cancelAnimationFrame(this._rafId),window.removeEventListener("resize",this._onResize),this.canvas&&(this.cancelRackTouch?.(),window.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerdown",this._onPointerDown),document.documentElement.removeEventListener("pointerleave",this._onPointerLeave),this.canvas.removeEventListener("wheel",this._onWheel)),this.mist?.geometry.dispose(),this.mist?.material.dispose(),this.shelf?.dispose(),this.consoleRig?.dispose(),this.interior?.dispose(),this.shellMaterials?.dispose(),this.screenRenderer?.dispose(),this.effects?.dispose(),this.edgeFocus?.dispose(),this.studio?.dispose(),this.renderer?.dispose())}}xo();const le={canvas:document.getElementById("stage-canvas"),announcer:document.getElementById("live-announcer"),readerOverlay:document.getElementById("reader-overlay"),readerBody:document.getElementById("reader-body"),workDialog:document.getElementById("work-dialog"),workDialogShell:document.getElementById("work-dialog-shell"),webglFallback:document.getElementById("webgl-fallback")},Wo=window.matchMedia("(prefers-reduced-motion: reduce)"),Rn=Jc(),Gg=performance.getEntriesByType("navigation")[0]?.type==="reload",ji=new URL(location.href);Gg&&(ji.hash="");for(const n of["mapping","form","expB"])ji.searchParams.delete(n);ji.href!==location.href&&history.replaceState(null,"",ji);const ht=So(window.location.hash),x={whole:ht.type==="landing"&&!Rn.autoZoom,lcd:Rn.lcd,autoZoom:Rn.autoZoom,mode:"boot",phase:"boot_static",section:ht.section||"landing",activeCartridgeId:null,insertedCartridgeId:null,hoveredCartridgeId:null,highlightedPaperIndex:ht.paperIndex,highlightedWorkId:ht.workId,pendingWorkDialogId:ht.type==="work"?ht.workId:null,experiments:{...Rn.experiments},aesthetics:{...Rn.aesthetics},screenTheme:Rn.screenTheme||"dark",audioEnabled:Rn.audioEnabled,breathVoice:Rn.breathVoice,reducedMotion:Wo.matches,works:Qi(ja).map(qa),publications:To(Ya),cartridges:[],motionSpec:Dt,stageReady:!1,stageFailed:!1,lastSelectAtMs:null,lastReadableAtMs:null,lastSelectToReadableMs:null,lastScreenRectPx:null,browseCooldownUntilMs:0,lastSectionBeforeBrowse:ht.section||"landing"};let ee=null,ri=0,Ja=0,Fa=!1,zn,Gn={left:NaN,top:NaN,width:NaN,height:NaN};const Ke=new dm(x.motionSpec,x.breathVoice,Mt);Ke.setEnabled(x.audioEnabled);function di(n,e=Mt){le.announcer&&(le.announcer.textContent="",requestAnimationFrame(()=>{le.announcer.lang=Ca(e),le.announcer.textContent=n}))}let yi=null,Hi=null;function er(){return yi?(Ft(yi.route,{restore:yi}),!0):!1}const Gt=new hm(le.workDialog,le.workDialogShell,{reducedMotion:x.reducedMotion,onClose:n=>{if(x.mode==="reading"&&x.section==="works"&&(x.highlightedWorkId=null,location.hash.startsWith("#work/"))){if(er())return;Di("#works");const e=document.getElementById("work-card-"+n);e?.focus({preventScroll:!0}),e?.scrollIntoView({block:"nearest"}),le.readerBody.animate?.([{opacity:.55,translate:"-2% 0"},{opacity:1,translate:"0 0"}],x.reducedMotion?0:190)}}});function Hg(n,e=!0){x.lcd=n,(x.experiments.expD!=="adaptive"||document.documentElement.dataset.mask!=="auto")&&(x.experiments.expD="adaptive",document.documentElement.dataset.mask="auto",le.readerOverlay.classList.remove("is-lcd4"),document.body.dataset.expD="adaptive",ee?.setExperiments({expD:"adaptive"})),le.readerOverlay.style.setProperty("--lcd-strength",n/70),ee?.setLCD(n),e&&Kn()}function Vg(n){x.autoZoom=n,Kn(),Ke.play("toggle")}const Xt=mm({host:le.readerOverlay,control:Wt,announce:di,audio:Ke,state:x}),tr=gm({select:Xo,play:n=>Ke.play(n),pressButton:n=>ee?.pressLanguageButton(n),onExpand(n){ee?.setLanguageTray(n)},preview(n){ee?.previewLanguage(n);const e=le.readerBody.querySelector(".menu-page");e&&x.mode==="landing"&&!zt.open&&Eo(e,n||Mt),sd(n||Mt,x.hoveredCartridgeId)}}),zt=ed({state:x,control:Wt,applyAesthetics:Ko,applyExperiments:Ba,setAudioEnabled:Qo,setLCD:Hg,setAutoZoom:Vg,replayBoot:$o,play:n=>Ke.play(n),setLanguage:Xo,setSwapSpeed(n){rd(n),Ba({swapSpeed:n,expC:"insert_ritual"})},setVoice(n){x.breathVoice=n,Ke.setVoice(n,Mt),Kn(),Ke.previewVoice()},stopPreview:()=>Ke.cancelVoicePreview()});function Xo(n){const e=Mt;if(od(n),Mt!==e&&(Ke.setVoice(x.breathVoice,Mt),Ke.play("toggle"),xo(),tr.sync(),zt.refreshLanguage(),x.publications=To(Ya),x.works=x.works.map(t=>{const i=ja.find(a=>a.id===t.id);return i?qa(Qi([i])[0]):t}),ea(),delete le.readerOverlay.dataset.prepared,x.mode!=="boot")){if(x.mode==="landing"){Xt.reset(),Eo(le.readerBody.querySelector(".menu-page"),Mt);return}if(x.mode==="shelf_browse"){const t=le.readerOverlay.dataset.preview;if(delete le.readerOverlay.dataset.preview,ir(x.hoveredCartridgeId),!x.hoveredCartridgeId&&t&&rr(t),t||x.hoveredCartridgeId||le.readerOverlay.hidden)return}Wg()}}function Wg(){const n=le.readerBody,e=()=>[...n.querySelectorAll(".channel,.cv-page a")],t=e().findIndex(h=>h.classList.contains("picked")),i=n.querySelector(".bio-detail:not([hidden]) [aria-pressed=true]")?.dataset.leaf,a=n.querySelector(".project.picked")?.dataset.openWork,r=le.workDialog.open&&x.works.find(h=>h.id===Gt.currentWorkId),s=["#reader-surface",".leaf:not([hidden])",".catalog ol",".catalog .current article","#work-dialog"].map(h=>[h,document.querySelector(h)?.scrollTop]),o=le.workDialog.querySelector("video"),l=o?.currentTime,c=o?.paused;if(Ri({selectedWork:a,relocalizing:!0}),t>=0&&e().forEach((h,f)=>h.classList.toggle("picked",f===t)),i&&n.querySelector('[data-leaf="'+i+'"]')?.click(),r){Gt.open(r,x.publications);const h=le.workDialog.querySelector("video");h&&o&&(l&&(h.currentTime=l),c&&h.pause())}for(const[h,f]of s){const d=document.querySelector(h);d&&f!=null&&(d.scrollTop=f)}}function Kn(){ld({lcd:x.lcd,autoZoom:x.autoZoom,breathVoice:x.breathVoice,experiments:x.experiments,aesthetics:x.aesthetics,audioEnabled:x.audioEnabled,screenTheme:x.screenTheme})}function Di(n){window.location.hash!==n&&(Fa=!0,window.history.replaceState(null,"",`${window.location.pathname}${window.location.search}${n}`),queueMicrotask(()=>{Fa=!1}))}function ea(){if(x.cartridges=om({works:x.works,publications:x.publications}),ee&&typeof ee.updateCartridges=="function")try{ee.updateCartridges(x.cartridges)}catch(n){console.warn("[sunami-handheld] updateCartridges failed:",n)}}function nr(n){return n?typeof n=="string"?x.cartridges.find(e=>e.id===n)||{id:n,title:n}:n:null}function Yo(n){const e=String(n||"").replace(/^#\/?/,"").trim();if(!e||e==="landing"||e==="home"||e==="menu")return{cartridgeId:null,section:"landing",paperIndex:null,workId:null,hash:""};if(e.startsWith("paper/")){const a=Number.parseInt(e.slice(6),10),r=Number.isFinite(a)?a:0;return{cartridgeId:`paper/${r}`,section:"research",paperIndex:r,workId:null,hash:`#paper/${r}`}}if(e.startsWith("work/")){const a=e.slice(5);return{cartridgeId:`work/${a}`,section:"works",paperIndex:null,workId:a,hash:`#work/${encodeURIComponent(a)}`}}const i=new Set(["about","research","works","cv","contact"]).has(e)?e:"about";return{cartridgeId:i,section:i,paperIndex:null,workId:null,hash:`#${i}`}}function An(){document.body.toggleAttribute("data-phone",Lt()),x.phase!=="boot_logo"&&(document.getElementById("touch-start").hidden=!0),document.body.dataset.mode=x.mode,tr.setBusy(x.mode==="transition"),document.body.dataset.phase=x.phase,document.body.dataset.expA=x.experiments.expA,document.body.dataset.expB=x.experiments.expB,document.body.dataset.expC=x.experiments.expC,le.readerOverlay.style.setProperty("--lcd-strength",x.lcd/70),document.body.dataset.expD=x.experiments.expD,document.body.dataset.form=x.aesthetics.form,document.body.dataset.shell=x.aesthetics.shell,le.readerOverlay.dataset.screenTheme=x.screenTheme,le.workDialog.dataset.screenTheme=x.screenTheme;const n=x.mode==="shelf_browse";document.body.dataset.whole=String(x.whole||n),le.readerOverlay.inert=n,document.body.dataset.webgl=x.stageFailed?"fallback":"on",n||(delete le.readerOverlay.dataset.preview,le.readerOverlay.dataset.section=x.section)}function ir(n){const e=nr(n);x.hoveredCartridgeId=e?.id||null,x.mode==="shelf_browse"&&e&&rr(e.id);const t=document.getElementById("touch-insert");t.hidden=!e,e&&(t.querySelector("span").textContent=xt("Insert {0}",ho(e.id)))}function bn(){const n=le.readerOverlay,e=x.mode==="shelf_browse";if(!e&&x.experiments.expA!=="framed_zoom"||x.stageFailed){n.style.transform="",zn=null,Number.isNaN(Gn.left)||(n.style.left="",n.style.top="",n.style.width="",n.style.height="",Gn={left:NaN,top:NaN,width:NaN,height:NaN});return}const t=window.innerWidth,i=window.innerHeight;let a=null;if(ee&&typeof ee.getScreenRectPx=="function")try{a=ee.getScreenRectPx(),x.lastScreenRectPx=a}catch{a=null}let r,s,o,l;const c=a&&a.visible!==!1&&a.width>=72&&a.height>=44,h=Xi(t,i);if(e)r=0,s=0,o=600,l=400;else if(h&&!x.whole&&x.stageReady&&!ee?.viewTween&&!ee?.peek)r=0,s=h,o=t,l=i-h;else if(c)r=Math.max(4,Math.min(t-72,a.left)),s=Math.max(4,Math.min(i-44,a.top)),o=Math.min(t-r-4,a.width),l=Math.min(i-s-(Lt()&&!x.whole?0:4),a.height);else{const d=Math.round(i*.175),p=Math.max(260,i-d-20);o=Math.max(360,Math.min(Math.round(t*.72),Math.round(p*1.5))),l=Math.max(240,Math.min(p,Math.round(o/1.5))),r=(t-o)/2,s=d+(p-l)/2}if(a?.quad&&(e||c&&ee.tracking&&a.width<=t-4&&(x.whole||!Lt()))){const d=[t,i,x.mode,x.whole,x.aesthetics.form,x.section].join("/");if(!zn||zn.key!==d||zn.zoom&&!ee.viewTween){const M=ee.consoleRig.getScreenMetricsLocal();zn={key:d,zoom:!!ee.viewTween,left:r,top:s,width:o,height:o*M.h/M.w}}({left:r,top:s,width:o,height:l}=zn);const[p,_,E,u]=a.quad.map(M=>({x:M.x-r,y:M.y-s})),m=p.x-_.x+E.x-u.x,T=p.y-_.y+E.y-u.y,w=(_.x-E.x)*(u.y-E.y)-(u.x-E.x)*(_.y-E.y),I=(m*(u.y-E.y)-T*(u.x-E.x))/w,D=(T*(_.x-E.x)-m*(_.y-E.y))/w,A=o,N=l;n.style.transformOrigin="0 0",n.style.transform="matrix3d("+[(_.x*(1+I)-p.x)/A,(_.y*(1+I)-p.y)/A,0,I/A,(u.x*(1+D)-p.x)/N,(u.y*(1+D)-p.y)/N,0,D/N,0,0,1,0,p.x,p.y,0,1].join(",")+")"}else n.style.transform="",zn=null;const f=ee?.viewTween?.5:.01;Math.abs(r-Gn.left)<f&&Math.abs(s-Gn.top)<f&&Math.abs(o-Gn.width)<f&&Math.abs(l-Gn.height)<f||(Gn={left:r,top:s,width:o,height:l},n.style.left=`${r.toFixed(1)}px`,n.style.top=`${s.toFixed(1)}px`,n.style.width=`${o.toFixed(1)}px`,n.style.height=`${l.toFixed(1)}px`,Lt()&&n.style.setProperty("--glass-gap",Math.max(0,i-s-l).toFixed(1)+"px"))}function ta(){Qn();const n=()=>!le.readerOverlay.hidden&&(x.mode==="shelf_browse"||(x.mode==="reading"||x.mode==="landing")&&x.experiments.expA==="framed_zoom");if(!n())return;const e=()=>{n()&&((x.mode==="shelf_browse"||ee?.viewTween||x.viewJustChanged||ee?.tracking&&performance.now()<ee.awakeUntil+160)&&bn(),x.viewJustChanged=!!ee?.viewTween,ri=requestAnimationFrame(e))};bn(),ri=requestAnimationFrame(e)}function Qn(){ri&&(cancelAnimationFrame(ri),ri=0)}let qn;function Ri({selectedWork:n=x.highlightedWorkId,relocalizing:e=!1}={}){Xt.reset();const t=x.experiments.expA==="framed_zoom"&&!x.stageFailed;le.readerOverlay.classList.toggle("is-framed",t),le.readerOverlay.classList.toggle("is-breakout",!t),le.readerOverlay.classList.toggle("is-lcd4",x.experiments.expD==="lcd4"),le.readerOverlay.dataset.screenTheme=x.screenTheme,!e&&x.highlightedWorkId&&(x.pendingWorkDialogId=x.highlightedWorkId),qn?.dispose?.();const i=le.readerOverlay.dataset.prepared===x.section;delete le.readerOverlay.dataset.prepared,qn=bo({prepared:i,onInput:a=>Wt(a),container:le.readerBody,...ar(x.section),highlightedPaperIndex:x.highlightedPaperIndex,highlightedWorkId:n,onJumpRoute:a=>Ft(a),onPaperChange:a=>{x.highlightedPaperIndex=a},onPaperRead:a=>Di(a===null?"#research":"#paper/"+a),onBrowseShelf:()=>Zn(),onOpenWork:a=>Zo(a),onWorkChange:(a,r)=>ee?.setWorkLandscape(a,r),onAnnounce:di}),t&&bn()}function Xg(){document.body.offsetHeight,requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.body.classList.remove("no-ui-transition")})})}function Fn({mode:n="reading",phase:e=null,animate:t=!0}={}){clearTimeout(Ja),t||document.body.classList.add("no-ui-transition"),x.mode=n,x.phase=e||(n==="landing"?"landing_zoom":"reading_zoom"),x.lastSectionBeforeBrowse=x.section,x.browseCooldownUntilMs=performance.now()+360,An(),le.readerOverlay.hidden=!1,le.readerOverlay.classList.toggle("is-entering",t&&!x.reducedMotion),Ri(),t||Xg(),x.experiments.expA==="framed_zoom"?ta():(Qn(),bn());const i=performance.now();if(x.lastReadableAtMs=i,x.lastSelectAtMs!==null&&n==="reading"&&(x.lastSelectToReadableMs=Math.round((i-x.lastSelectAtMs)*100)/100),x.pendingWorkDialogId){const l=x.works.find(c=>c.id===x.pendingWorkDialogId);x.pendingWorkDialogId=null,l&&Gt.open(l,x.publications)}const a=le.workDialog.open?le.workDialog:le.readerBody;(a.querySelector(".picked")||a.querySelector("button:not([type=submit],[data-key]),a[href]"))?.classList.add("picked");const s=document.getElementById("reader-heading");if(Hi){const{leaf:l,href:c,scroll:h}=Hi;Hi=null,l!=null&&a.querySelector(`[data-leaf="${l}"]`)?.click();const f=[...a.querySelectorAll("a[data-related]")].find(p=>p.hash===c);f?.focus({preventScroll:!0});const d=f?.closest(".leaf,article,dialog");d&&(d.scrollTop=h)}else s&&!le.workDialog.open&&!a.querySelector(".catalog.reading")&&s.focus({preventScroll:!0});const o=Ao(x.section);di(nd(o,"Opened {0} in handheld archive OS.",id(x.section,o)),o)}function ar(n){const e=Ao(n)==="en"?Ya:x.publications;return{section:n,publications:e,works:x.works}}function rr(n){const e=le.readerOverlay;if(e.dataset.preview===n)return;qn?.dispose?.(),e.dataset.preview=n;const t=Yo(n).section;e.dataset.section=t,e.hidden=!1,qn=bo({container:le.readerBody,...ar(t),previewOnly:!0}),ri||ta()}function jo(){clearTimeout(Ja),Qn(),Gt.close(),x.mode="shelf_browse",x.phase="shelf_browse",An(),le.readerOverlay.classList.remove("is-entering","is-breakout"),le.readerOverlay.classList.add("is-framed"),x.hoveredCartridgeId?rr(x.hoveredCartridgeId):le.readerOverlay.hidden||ta(),di(xt("Shelf browse mode active. Move across the top cartridge rack and click to insert."))}function qo(n="boot_static"){clearTimeout(Ja),Qn(),Gt.close(),x.mode="boot",x.phase=n,An(),qn?.dispose?.(),le.readerOverlay.hidden=!0}function Zn(){if(Xt.reset(),zt.setOpen(!1),!(x.mode==="shelf_browse"||x.mode==="transition")&&!x.stageFailed)if(x.experiments.expA==="breakout"&&x.mode==="reading"&&(x.lastSectionBeforeBrowse=x.section),ee&&!x.stageFailed&&typeof ee.enterShelfBrowse=="function")try{ee.enterShelfBrowse()}catch(n){console.warn("[sunami-handheld] enterShelfBrowse failed:",n)}else jo(),Ke.play("browse")}function sr(){if(x.mode!=="shelf_browse")return;if(x.section=x.lastSectionBeforeBrowse||"landing",x.browseCooldownUntilMs=performance.now()+450,ee&&!x.stageFailed&&typeof ee.exitShelfBrowse=="function")try{ee.exitShelfBrowse();return}catch(e){console.warn("[sunami-handheld] exitShelfBrowse failed:",e)}const n=x.section==="landing"?"landing":"reading";Fn({mode:n,phase:n==="landing"?"landing_zoom":"reading_zoom",animate:!x.reducedMotion})}function Zo(n){if(!x.works.some(e=>e.id===n))return!1;if(x.section==="works"&&x.mode==="reading"){const e=x.works.find(t=>t.id===n);return e?(Di("#work/"+n),x.highlightedWorkId=n,Gt.open(e,x.publications),!0):!1}return Ft("work/"+n),!0}function ui(){if(x.mode==="boot"){if(Ke.play("toggle"),ee&&!x.stageFailed&&typeof ee.skipBoot=="function")try{ee.skipBoot();return}catch(n){console.warn("[sunami-handheld] skipBoot failed:",n)}x.section="landing",Fn({mode:"landing",phase:"landing_zoom",animate:!1})}}function Ft(n,{instant:e=!1,skipStageCall:t=!1,from:i=null,restore:a=null}={}){yi=i,Hi=a,Xt.reset(),zt.setOpen(!1);const r=Yo(n),s=!!(e||x.reducedMotion);x.lastSelectAtMs=performance.now();const o=x.cartridges.find(l=>l.id===r.cartridgeId);if(x.activeCartridgeId=o?.id??(r.cartridgeId?r.section:null),x.section=r.section,x.highlightedPaperIndex=r.paperIndex,x.highlightedWorkId=r.workId,x.pendingWorkDialogId=r.workId,x.browseCooldownUntilMs=performance.now()+550,Di(r.hash),Gt.close(),x.pendingWorkDialogId=r.workId,r.section==="landing"){x.insertedCartridgeId="menu",x.stageReady?(x.whole=!x.autoZoom,ee.handoff.whole=x.whole,ee.home()):Fn({mode:"landing",animate:!1});return}Lt()&&x.autoZoom&&x.whole&&x.stageReady&&(x.whole=!1,ee.handoff.whole=!1),!t&&(x.stageReady?ee.openSection(x.activeCartridgeId,{instant:s}):Fn({mode:"reading",animate:!1}))}function Yg(){Zn()}function Ba(n={}){n.expA==="breakout"&&ka(!1);const e={...n};if(delete e.expB,e.expA==="inframe"&&(e.expA="framed_zoom"),e.expC==="eject850"&&(e.expC="insert_ritual"),x.experiments={...x.experiments,...e},An(),Kn(),ee&&!x.stageFailed&&typeof ee.setExperiments=="function")try{ee.setExperiments(e)}catch(t){console.warn("[sunami-handheld] setExperiments failed:",t)}e.expA&&(x.mode==="reading"||x.mode==="landing")&&(Ri(),x.experiments.expA==="framed_zoom"?ta():(Qn(),bn())),Ke.play("toggle")}function Ko(n={}){if(n={...n},delete n.form,x.aesthetics={...x.aesthetics,...n},An(),Kn(),ee&&!x.stageFailed&&typeof ee.setAesthetics=="function")try{ee.setAesthetics(n)}catch(e){console.warn("[sunami-handheld] setAesthetics failed:",e)}Object.keys(n).length===1&&n.wear||((x.mode==="reading"||x.mode==="landing")&&x.experiments.expA==="framed_zoom"&&bn(),Ke.play("toggle"))}function jg(n){x.screenTheme=n==="light"?"light":"dark",An(),Kn(),Ke.play("toggle")}function Qo(n){x.audioEnabled=!!n,Ke.setEnabled(x.audioEnabled),Kn(),x.audioEnabled&&Ke.play("toggle")}function $o(){Xt.reset(),zt.setOpen(!1),Gt.close(),Di(""),ee&&!x.stageFailed&&typeof ee.replayBoot=="function"?(qo("boot_static"),x.whole=!x.autoZoom,ee.handoff.whole=x.whole,x.section="landing",x.highlightedWorkId=null,x.highlightedPaperIndex=null,x.pendingWorkDialogId=null,ee.replayBoot()):(window.location.hash="",window.location.reload())}function qg(n=1){ee&&!x.stageFailed&&typeof ee.scrollShelf=="function"&&ee.scrollShelf(n),Ke.play("hover")}function qi(n){const e=nr(n);ir(e),ee&&!x.stageFailed&&(typeof ee.hoverCartridgeById=="function"?ee.hoverCartridgeById(n||null):typeof ee.focusCartridge=="function"&&ee.focusCartridge(n||null))}function Zg(n={}){const e=String(n.id||`custom-work-${x.works.length+1}`).toLowerCase().replace(/[^a-z0-9-_]/g,"-"),t={id:e,title:n.title||`New Prototype ${x.works.length+1}`,subtitle:n.subtitle||`${n.category||"Prototype"} · ${n.year||"2026"}`,category:n.category||"Prototype",year:String(n.year||"2026"),accentColor:n.accentColor||"#7C3AED",summary:n.summary||"Dynamically added WORKS[] entry for zero-modeling cartridge shelf verification.",detail:n.detail||n.summary||"",tags:Array.isArray(n.tags)?n.tags:["Prototype","Dynamic"],image:n.image||"",imageAlt:n.imageAlt||n.title||e,links:Array.isArray(n.links)?n.links:[],gallery:Array.isArray(n.gallery)?n.gallery:[]},i=x.works.findIndex(a=>a.id===e);return i>=0?x.works[i]=t:x.works.push(t),ea(),(x.mode==="reading"&&x.section==="works"||x.mode==="landing")&&Ri(),{workId:e,cartridgeId:`work/${e}`,worksCount:x.works.length,cartridgeCount:x.cartridges.length}}function Kg(){return Gt.close(),x.works=Qi(ja).map(qa),x.highlightedWorkId&&!x.works.some(n=>n.id===x.highlightedWorkId)&&(x.highlightedWorkId=null),ea(),(x.mode==="reading"&&x.section==="works"||x.mode==="landing")&&Ri(),{worksCount:x.works.length,cartridgeCount:x.cartridges.length}}function ka(n){!x.stageReady||x.experiments.expA==="breakout"||(x.whole=n,ee.setWhole(n),x.viewJustChanged=!0,An())}function Wt(n,e=!1,t=null,i=!1){if(!x.stageReady&&!x.stageFailed)return;if(x.mode==="transition"){if(n==="BtnB"||n==="BtnSelect")return Ft("landing");if(n==="BtnL"||n==="BtnR"){ee.consoleRig.pressButton(n);const d=x.cartridges.map(_=>_.id),p=d.indexOf(x.section);return Ft(d[(p+(n==="BtnL"?-1:1)+d.length)%d.length])}else(n==="BtnStart"||n==="BtnA")&&ee.completeCut();return}const a=["Up","Left","BtnL"].includes(n)?-1:1,r=["Up","Down","Left","Right"].includes(n),s=n==="BtnR"||n==="BtnL";if(n==="settings"&&(n="BtnSelect"),n==="zoom"){["landing","reading"].includes(x.mode)&&ka(!x.whole);return}if(r&&x.mode==="boot"&&ee?.startAt!=null&&ee.skipBoot(),r?ee?.consoleRig?.activeEntry?.pad?.press(n,t):ee?.consoleRig?.pressButton(n),zt.open)return zt.handle(n);if(x.mode==="landing"&&Xt.press(n,i))return;if(n==="BtnSelect"&&x.mode==="landing"){zt.setOpen(!0),Ke.play("toggle");return}if(x.mode==="boot"){if(e&&r&&!Lt())return ka(!0),ui();n==="BtnSelect"||r||s?(Zn(),qi(x.cartridges[0].id)):n==="BtnB"?ui():ee?.startTitle();return}if(x.mode==="shelf_browse"){const d=ee?.shelf?.rackCards??x.cartridges,p=d.findIndex(_=>_.id===x.hoveredCartridgeId);if(n==="BtnB"||n==="BtnSelect"||n==="BtnStart")return sr();if(n==="BtnA"&&p>=0)return Ft(d[p].id);qi(d[p<0?0:(p+a+d.length)%d.length].id);return}if(le.workDialog.open&&Gt.viewer?.(n)||n==="BtnB"&&!le.workDialog.open&&x.section==="research"&&er())return;if(!le.workDialog.open&&qn?.(n)){r&&Ke.play("hover");return}if(n==="BtnSelect")return Zn();if(n==="BtnStart")return Ft("landing");if(n==="BtnB")return le.workDialog.open?Gt.close():x.section==="landing"?void 0:Ft("landing");if(s){const d=x.cartridges.map(p=>p.id);return x.section==="landing"?Wt(a<0?"Up":"Down",!1,null,!0):Ft(d[(d.indexOf(x.section)+a+d.length)%d.length])}const o=le.workDialog.open?le.workDialog:le.readerBody,l=le.readerBody.querySelector(".resume"),c=le.workDialog.open?le.workDialog:l?.scrollHeight>l?.clientHeight?l:le.readerBody.parentElement,h=[...o.querySelectorAll("button:not([type=submit],[data-key]),a[href],video")].filter(d=>d.getClientRects().length),f=h.findIndex(d=>d.classList.contains("picked"));if(n==="BtnA"){const d=h[Math.max(0,f)];d?.tagName==="VIDEO"?d.paused?d.play():d.pause():d?.click();return}if(r){if((!h.length||["about","cv"].includes(x.section)||le.workDialog.open)&&["Up","Down"].includes(n)){c.scrollBy({top:a*c.clientHeight*.62,behavior:x.reducedMotion?"instant":"smooth"});return}if(!h.length)return;const d=h[(f+a+h.length)%h.length];for(const p of h)p.classList.toggle("picked",p===d);d.focus({preventScroll:!0}),d.matches(".doi-link")&&!d.parentElement.matches(".current")&&d.dispatchEvent(new Event("padmove")),d.scrollIntoView({block:d.matches(".doi-link")?"start":"nearest"}),Ke.play("hover")}}function Qg(){document.getElementById("touch-start").onclick=()=>Wt("BtnStart");const n=document.getElementById("touch-zoom");n.insertAdjacentHTML("afterbegin",td),n.onclick=()=>Wt("zoom"),document.getElementById("touch-skip").onclick=()=>ee?.completeCut(!0),document.getElementById("touch-cancel").onclick=sr,document.getElementById("touch-insert").onclick=()=>Wt("BtnA"),le.readerOverlay.addEventListener("click",i=>{!Lt()||!x.whole||Xt.active||!i.detail||x.stageFailed||(i.preventDefault(),i.stopImmediatePropagation(),Wt("zoom"))},!0);for(const i of["pointerdown","pointerup","keydown"])window.addEventListener(i,a=>{a.isTrusted&&(a.type!=="pointerdown"||a.pointerType==="mouse")&&Ke.unlock()},{capture:!0});le.workDialog.addEventListener("click",i=>{i.target.closest("[data-key=zoom]")&&Wt("zoom")}),le.readerOverlay.addEventListener("click",i=>{const a=i.target.closest("a[data-related]");if(!a||i.defaultPrevented||i.ctrlKey||i.metaKey||i.altKey||i.shiftKey)return;i.preventDefault();const r=a.hash.slice(1);if(yi?.route===r)return er();Ft(r,{from:{route:location.hash.slice(1)||x.section,leaf:a.closest(".leaf")?le.readerBody.querySelector("[data-leaf][aria-pressed=true]")?.dataset.leaf:null,href:a.hash,scroll:a.closest(".leaf,article,dialog")?.scrollTop||0}})}),le.readerOverlay.addEventListener("dblclick",i=>{!Xt.active&&!i.target.closest("a,button,video,dialog,input,label,#device-settings")&&!window.getSelection()?.toString()&&Wt("zoom")});let e=null;window.addEventListener("pointerdown",i=>{if(le.workDialog.open&&le.workDialog.setAttribute("closedby",i.target.closest("#language-rack")||tr.open&&i.target===le.canvas?"closerequest":"any"),i.pointerType==="mouse"||!i.isPrimary||e)return;const a=i.target.closest(`#touch-dock button,.commands :is(a,button),.work-dialog-header button,
      .viewer-controls button,.options button,.bio-detail nav button,.identity [data-bio],
      .projects .selector button,.see-more,.copy,.channel`);!a||Lt()&&x.whole&&le.readerOverlay.contains(a)&&!Xt.active||(e={id:i.pointerId,key:a},a.classList.add("touch-held"))},!0);const t=i=>{e&&(i===void 0||i===e.id)&&(e.key.classList.remove("touch-held"),e=null),ee?.consoleRig?.activeEntry?.pad?.release(i)};window.addEventListener("keyup",i=>t(i.key));for(const i of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(i,a=>t(a.pointerId),!0);window.addEventListener("blur",()=>t()),window.addEventListener("keydown",i=>{if(le.workDialog.open&&i.target.closest?.("video")&&!i.ctrlKey&&!i.altKey&&!i.metaKey&&!i.defaultPrevented){const s={escape:"BtnB",backspace:"BtnB",b:"BtnB",z:"zoom",a:"BtnA"}[i.key.toLowerCase()];if(s&&!document.fullscreenElement){i.preventDefault(),i.repeat||Wt(s);return}}if(i.defaultPrevented||i.ctrlKey||i.altKey||i.metaKey||!zt.open&&i.target.closest?.("input,textarea,select,video")||i.target.isContentEditable||["Enter"," "].includes(i.key)&&!Xt.expectsA&&(!zt.open||!i.target.closest(".settings-list"))&&i.target.closest?.("button,a")&&!i.target.matches(".doi-link")&&i.target.matches(":focus-visible"))return;const a=i.key==="Process"&&x.mode==="landing"&&!zt.open&&({KeyA:"a",KeyB:"b",KeyS:"s"}[i.code]||i.code)||i.key,r={ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right",Enter:"BtnA"," ":"BtnA",Escape:"BtnB",Backspace:"BtnB",a:"BtnA",b:"BtnB",s:"BtnSelect",l:"BtnL",r:"BtnR",z:"zoom",",":"settings"}[a.length===1?a.toLowerCase():a];r&&(i.preventDefault(),(!i.repeat||["Up","Down","Left","Right"].includes(r))&&Wt(r,!1,i.key,i.repeat))}),window.addEventListener("hashchange",()=>{if(Fa)return;const i=So(window.location.hash);i.type==="shelf"?Zn():i.type==="landing"?Ft("landing",{instant:!0}):Ft(i.raw,{instant:!0})}),window.addEventListener("resize",()=>{document.body.toggleAttribute("data-phone",Lt()),requestAnimationFrame(()=>{le.readerOverlay.hidden||bn()}),(x.mode==="reading"||x.mode==="landing")&&x.experiments.expA==="framed_zoom"&&bn()}),Wo.addEventListener("change",i=>{x.reducedMotion=i.matches,ee&&(ee.reducedMotion=i.matches,ee.shelf&&(ee.shelf.reducedMotion=i.matches)),Gt.setReducedMotion(i.matches),i.matches&&x.mode==="boot"&&ui()})}function $g(){window.__SUNAMI_DEBUG__={getState(){const n=ee&&typeof ee.getDiagnostics=="function"?ee.getDiagnostics():{},e=le.readerOverlay.hidden?null:le.readerOverlay.getBoundingClientRect();return{mode:x.mode,phase:n.phase||x.phase,section:x.section,insertedCartridgeId:ee?n.insertedCartridgeId:x.insertedCartridgeId,activeCartridgeId:x.activeCartridgeId,hoveredCartridgeId:x.hoveredCartridgeId,consolePitchDeg:n.consolePitchDeg??null,bootElapsedMs:n.bootElapsedMs??null,highlightedPaperIndex:x.highlightedPaperIndex,highlightedWorkId:x.highlightedWorkId,openDialogWorkId:Gt.currentWorkId,experiments:{...x.experiments},aesthetics:{...x.aesthetics},screenTheme:x.screenTheme,audioEnabled:x.audioEnabled,breathVoice:x.breathVoice,locale:Mt,autoZoom:x.autoZoom,lcd:x.lcd,settingsOpen:zt.open,whole:x.whole,reducedMotion:x.reducedMotion,stageReady:x.stageReady,stageFailed:x.stageFailed,worksCount:x.works.length,publicationsCount:x.publications.length,cartridgeCount:x.cartridges.length,cartridgeIds:x.cartridges.map(t=>t.id),lastSelectToReadableMs:x.lastSelectToReadableMs,readerVisible:!le.readerOverlay.hidden,readerRectPx:e?{left:Math.round(e.left),top:Math.round(e.top),width:Math.round(e.width),height:Math.round(e.height)}:null,screenRectPx:n.screenRectPx||(ee&&typeof ee.getScreenRectPx=="function"?ee.getScreenRectPx():x.lastScreenRectPx),motionSpecSource:x.motionSpec?.source||"fallback-default"}},getDiagnostics(){const n=ee&&typeof ee.getDiagnostics=="function"?ee.getDiagnostics():{};return{...n,state:n.state||x.mode,phase:n.phase||x.phase,padRotation:ee?.consoleRig?.activeEntry?.pad?.pivot.rotation.toArray().slice(0,2),insertedCartridgeId:n.insertedCartridgeId??x.insertedCartridgeId,activeForm:n.activeForm||x.aesthetics.form,activeShell:n.activeShell||x.aesthetics.shell,experiments:n.experiments||{...x.experiments},screenTheme:x.screenTheme,cartridgeCount:x.cartridges.length,lastSelectToReadableMs:x.lastSelectToReadableMs,motionSpecSource:x.motionSpec?.source||"fallback-default"}},setExperiments:n=>Ba(n),setAesthetics:n=>Ko(n),setScreenTheme:n=>jg(n),skipBoot:()=>ui(),replayBoot:()=>$o(),enterShelfBrowse:()=>Zn(),exitShelfBrowse:()=>sr(),hoverCartridge:n=>qi(n),focusCartridge:n=>qi(n),scrollShelf:n=>qg(n),inspectCartridge(n,e=!1,t=!1,i=0){const{shelf:a,shelfScene:r}=ee;if(r.getObjectByName("Cutaway")?.removeFromParent(),ee.consoleRig.root.visible=!n,ee.wake(),!n)return;const s=a.findById(n),o=s.pivot.clone();o.name="Cutaway",o.position.set(0,-.062,1.52),o.rotation.set(i?.28:.095,e?Math.PI+.16+i:-.16+i,i?-.14:0),o.scale.setScalar(3.18),o.visible=!0,o.traverse(h=>{h.isMesh&&(h.raycast=()=>{},h.visible=!t||h.material.name==="Mat_CartCircuit"||h.material===a.goldPinsMat)}),r.add(o);const l=[...a.slots.map(h=>h.pivot.children.find(f=>f.material===h.shellMat)),a.flyingShellMesh,a.seatedShellMesh];return{shared:!a.isFallback&&l.every(h=>h?.geometry===a.sharedShellGeo&&h.material.normalMap===a.sharedLettering&&h.material.aoMap===a.sharedShellAoMap),resin:s.shellMat.userData.resin.value,atlas:a.finish.circuit.value?.name}},inspectSlot(n=0,e=0,t=0){const i=ee.consoleRig.root;n||e?le.readerOverlay.style.setProperty("display","none","important"):le.readerOverlay.style.removeProperty("display"),i.rotation.set(e,n,0,"XYZ"),ee.wake();const a=ee.consoleRig.getSlotMount(),r=ee.shelf.seatedGroup;return r.position.y=a.userData.seatedOffsetY+t,{lip:a.position.toArray(),seat:r.position.toArray(),yaw:r.rotation.y}},openSection:(n,e)=>Ft(n,e),selectCartridge:(n,e)=>Ft(n,e),returnToShelf:()=>Yg(),openWorkDetail:n=>Zo(n),closeWorkDetail:()=>Gt.close(),addWorkItem:n=>Zg(n),resetWorks:()=>Kg(),setSettingsOpen:n=>{Xt.reset(),zt.setOpen(n)},setAudioEnabled:n=>Qo(n),getCartridges:()=>x.cartridges.map(n=>({...n})),getWorks:()=>Qi(x.works)}}function Jg(n){const e=typeof n=="string"?n:n?.state,t=typeof n=="object"?n?.phase:null;e&&e!=="boot"&&window.skipPrimer?.(),e!=="reading"&&e!=="landing"&&delete le.readerOverlay.dataset.prepared,e&&e!=="landing"&&(Xt.reset(),zt.setOpen(!1)),t==="cart_flip_insert"&&n?.cartridge?.id==="contact"&&!ee?.contactClean&&Ke.prepareRepair(),x.phase==="contact_fail"&&t!=="contact_fail"&&Ke.stopSample(Ke.lineSample),x.phase==="contact_blow"&&t!=="contact_blow"&&Ke.stopSample(Ke.breathSample),t&&(x.phase=t,document.body.dataset.phase=t),(e==="boot"||e==="landing")&&(x.insertedCartridgeId="menu"),typeof n=="object"&&n?.cartridge?.id&&(e==="reading"||t==="cart_seated")&&(x.insertedCartridgeId=n.cartridge.id),e==="reading"?Fn({mode:"reading",phase:t||"reading_zoom",animate:x.stageReady&&!x.reducedMotion}):e==="landing"||t==="landing_zoom"?(x.section="landing",Fn({mode:"landing",phase:"landing_zoom",animate:!1})):e==="shelf"||e==="shelf_browse"||t==="shelf_browse"?jo():e==="boot"?qo(t||"boot_static"):e==="transition"&&(Qn(),qn?.dispose?.(),le.readerOverlay.hidden=!0,x.mode="transition",t==="cart_title"&&(le.readerOverlay.dataset.prepared=x.section,ad(le.readerBody,ar(x.section))),t==="contact_fail"&&di(xt("The cartridge did not start. Retrying automatically. B returns to the menu.")),t==="contact_pins"&&di(xt("Blowing dust off the contacts.")),t&&(x.phase=t),An())}async function e0(){const n=new URLSearchParams(location.search);An(),Qg(),$g(),n.has("inspect")&&(window.__SUNAMI_DEBUG__.inspection=()=>ee),x.motionSpec=await lm(),Ke.setMotionSpec(x.motionSpec),ea();const e=ht.type!=="landing";(ht.type==="section"||ht.type==="paper"||ht.type==="work")&&(x.section=ht.section,x.highlightedPaperIndex=ht.paperIndex,x.highlightedWorkId=ht.workId,x.pendingWorkDialogId=ht.type==="work"?ht.workId:null,x.insertedCartridgeId=ht.type==="paper"?`paper/${ht.paperIndex}`:ht.type==="work"?`work/${ht.workId}`:ht.section);try{ee=new zg(le.canvas,{motionSpec:x.motionSpec,cartridges:x.cartridges,experiments:{...x.experiments},aesthetics:{...x.aesthetics},reducedMotion:x.reducedMotion,initialRoute:e?ht.raw:null,whole:x.whole,lcd:x.lcd,onFirstFrame:()=>window.showStage(e||ee.state!=="boot"),onGeometryChange:()=>{x.viewJustChanged=!0},onControl:Wt,onTitleReady:()=>{document.getElementById("touch-start").hidden=!1},onStateChange:Jg,onCartridgeHover:i=>ir(i),onCartridgeSelect:i=>{const a=nr(i);a?.id&&Ft(a.id,{skipStageCall:!0})},onBootComplete:()=>{!e&&x.mode==="boot"&&(x.section="landing",Fn({mode:"landing",phase:"landing_zoom",animate:!1}))},onAudioCue:(i,a)=>Ke.play(i,a)}),await ee.init(),x.stageReady=!0;const t=window.consumeIntent?.();t&&!e&&!x.reducedMotion&&requestAnimationFrame(()=>{ee.state==="boot"&&(t!=="start"&&t.clientY<innerHeight*.18&&ee._handlePointerDown(t),ee.state==="boot"&&ui())}),ht.type==="shelf"?Zn():(e||x.reducedMotion)&&(x.mode==="boot"&&!e&&ui(),bn())}catch(t){window.consumeIntent?.(),x.stageFailed=!0,window.showStage(!0),console.warn("[sunami-handheld] HandheldStage initialization fallback:",t),le.webglFallback.hidden=!1;const i=e?"reading":"landing";Fn({mode:i,phase:i==="reading"?"reading_zoom":"landing_zoom",animate:!1})}}window.addEventListener("beforeunload",()=>{Qn(),Xt.reset(),Ke.dispose(),ee&&typeof ee.dispose=="function"&&ee.dispose()});e0();export{Na as P};
