const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./starFerry-11XPhrPI.js","./urlState-BdQfqgZ2.js","./urlState-Bg1Rxm3v.css","./lake-CxvLT5tk.js","./starFerry-FHy1TJ3t.css","./OpticsStudy-DIlqolW2.js","./preload-helper-B5U0W3t5.js"])))=>i.map(i=>d[i]);
import{_ as Hr}from"./preload-helper-B5U0W3t5.js";import{U as pn,c as sl,N as mn,S as tn,C as Ee,R as rl,e as ot,w as Ze,V as Et,l as us,M as Bt,F as Vr,W as hs,a as rn,b as dt,L as an,H as On,D as Kt,B as Yt,d as Qt,f as J,p as ol,g as ri,h as ui,i as ps,j as ll,k as je,O as Zi,m as rt,E as cl,P as ii,A as dl,n as aa,o as Qe,q as xn,r as ni,s as oi,t as wi,u as Yn,v as fl,x as Wr,y as li,z as Dt,G as Vi,I as Ii,J as ci,K as Tn,Q as $t,T as ul,X as Hn,Y as ms,Z as hl,_ as pl,$ as mi,a0 as ml,a1 as gl,a2 as vl,a3 as _l,a4 as Ml,a5 as xl,a6 as Sl,a7 as Tl,a8 as El,a9 as bl,aa as Al,ab as yl,ac as wl,ad as Il,ae as Cl,af as Xr,ag as jn,ah as Fi,ai as Mi,aj as Yr,ak as Sn,al as Rl,am as Dl,an as ka,ao as Nl,ap as za,aq as Pl,ar as Ll,as as Ul,at as Xe,au as Ol,av as Fl,aw as Bl,ax as wt,ay as sn,az as Bi,aA as kl,aB as En,aC as xi,aD as Ln,aE as zl,aF as jr,aG as qr,aH as Zr,aI as Wi,aJ as Kr,aK as Qr,aL as $r,aM as en,aN as Ki,aO as on,aP as Gl,aQ as Hl,aR as Vl,aS as Wl,aT as Jr,aU as Xl,aV as Yl,aW as jl,aX as sa,aY as ra,aZ as oa,a_ as la,a$ as gs,b0 as vs,b1 as _s,b2 as Ms,b3 as xs,b4 as Ss,b5 as Ts,b6 as Es,b7 as bs,b8 as ba,b9 as As,ba as ys,bb as ws,bc as Is,bd as Cs,be as Rs,bf as Ds,bg as Ns,bh as Ps,bi as Ls,bj as Us,bk as Os,bl as Fs,bm as Bs,bn as ks,bo as zs,bp as Gs,bq as Hs,br as Vs,bs as Ws,bt as Aa,bu as Xs,bv as ql,bw as Zl,bx as Kl,by as Ql,bz as $l,bA as Jl,bB as ec,bC as tc,bD as Ys,bE as nc,bF as ki,bG as ic,bH as js,bI as qs,bJ as ya,bK as eo,bL as ac,bM as Zs,bN as sc,bO as to,bP as wa,bQ as no,bR as rc,bS as io,bT as ao,bU as so,bV as Ga,bW as ro,bX as oo,bY as lo,bZ as Ks,b_ as co,b$ as ca,c0 as da,c1 as oc,c2 as lc,c3 as Qs,c4 as kt,c5 as cc,c6 as dc,c7 as fc,c8 as uc,c9 as hc,ca as pc,cb as Ia,cc as mc,cd as gc,ce as vc,cf as Tt,cg as Ti,ch as fo,ci as Ut,cj as Ei,ck as gt,cl as _c,cm as Mc,cn as $s,co as Js,cp as Ca,cq as We,cr as we,cs as xc,ct as Ra,cu as uo,cv as Sc,cw as bi,cx as ho,cy as ln,cz as Tc,cA as Ec,cB as Nn,cC as bc,cD as Ha,cE as Ac,cF as po,cG as Va,cH as yc,cI as wc,cJ as Ic,cK as fa,cL as Cc,cM as yt,cN as Rc,cO as Dc,cP as Nc,cQ as Pc,cR as Lc,cS as mo,cT as Pt,cU as gn,cV as Uc,cW as Oc,cX as Fc,cY as Bc,cZ as go,c_ as kc,c$ as er,d0 as tr,d1 as nr,d2 as zc,d3 as nn,d4 as Gc,d5 as hi,d6 as Ci,d7 as Xi,d8 as Ot,d9 as Pn,da as Hc,db as Ai,dc as Wa,dd as Jt,de as Vc,df as Wc,dg as ir,dh as Li,di as vo,dj as Yi,dk as Nt,dl as ar,dm as sr,dn as Xc,dp as rr,dq as Yc,dr as jc,ds as qc,dt as Zc,du as _o,dv as Kc,dw as Mo,dx as xo,dy as Qi,dz as Qc,dA as So,dB as Xa,dC as $c,dD as Jc,dE as ed,dF as td,dG as To,dH as nd,dI as Eo,dJ as id,dK as ad}from"./urlState-BdQfqgZ2.js";import{l as sd}from"./lake-CxvLT5tk.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bo(){let n=null,e=!1,t=null,i=null;function a(s,r){t(s,r),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function rd(n){const e=new WeakMap;function t(o,l){const d=o.array,h=o.usage,u=d.byteLength,c=n.createBuffer();n.bindBuffer(l,c),n.bufferData(l,d,h),o.onUploadCallback();let p;if(d instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)p=n.HALF_FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)p=n.SHORT;else if(d instanceof Uint32Array)p=n.UNSIGNED_INT;else if(d instanceof Int32Array)p=n.INT;else if(d instanceof Int8Array)p=n.BYTE;else if(d instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:c,type:p,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,d){const h=l.array,u=l.updateRanges;if(n.bindBuffer(d,o),u.length===0)n.bufferSubData(d,0,h);else{u.sort((p,M)=>p.start-M.start);let c=0;for(let p=1;p<u.length;p++){const M=u[c],b=u[p];b.start<=M.start+M.count+1?M.count=Math.max(M.count,b.start+b.count-M.start):(++c,u[c]=b)}u.length=c+1;for(let p=0,M=u.length;p<M;p++){const b=u[p];n.bufferSubData(d,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const d=e.get(o);if(d===void 0)e.set(o,t(o,l));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,o,l),d.version=o.version}}return{get:a,remove:s,update:r}}var od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rd=`#define PI 3.141592653589793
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
} // validated`,Dd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nd=`vec3 transformedNormal = objectNormal;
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
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jd=`#ifdef USE_ENVMAP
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
#endif`,ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sf=`PhysicalMaterial material;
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
#endif`,rf=`uniform sampler2D dfgLUT;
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
}`,of=`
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
#endif`,lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_f=`#if defined( USE_POINTS_UV )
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
#endif`,Mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`#ifdef USE_MORPHTARGETS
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
#endif`,Af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Df=`#ifdef USE_NORMALMAP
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jf=`float getShadowMask() {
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
}`,qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,Kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,$f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nu=`#ifdef USE_TRANSMISSION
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
#endif`,iu=`#ifdef USE_TRANSMISSION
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
#endif`,au=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ou=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cu=`uniform sampler2D t2D;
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
}`,du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pu=`#include <common>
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
}`,mu=`#if DEPTH_PACKING == 3200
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
}`,gu=`#define DISTANCE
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
}`,vu=`#define DISTANCE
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
}`,_u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xu=`uniform float scale;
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
}`,Su=`uniform vec3 diffuse;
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
}`,Tu=`#include <common>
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
}`,Eu=`uniform vec3 diffuse;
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
}`,bu=`#define LAMBERT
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
}`,Au=`#define LAMBERT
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
}`,yu=`#define MATCAP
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
}`,wu=`#define MATCAP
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
}`,Iu=`#define NORMAL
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
}`,Cu=`#define NORMAL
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
}`,Ru=`#define PHONG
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
}`,Du=`#define PHONG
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
}`,Nu=`#define STANDARD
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
}`,Pu=`#define STANDARD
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
}`,Lu=`#define TOON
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
}`,Uu=`#define TOON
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
}`,Ou=`uniform float size;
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
}`,Fu=`uniform vec3 diffuse;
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
}`,Bu=`#include <common>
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
}`,ku=`uniform vec3 color;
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
}`,zu=`uniform float rotation;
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
}`,Gu=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:od,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:ud,aomap_fragment:hd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:vd,beginnormal_vertex:_d,bsdfs:Md,iridescence_fragment:xd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:Td,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Ad,color_fragment:yd,color_pars_fragment:wd,color_pars_vertex:Id,color_vertex:Cd,common:Rd,cube_uv_reflection_fragment:Dd,defaultnormal_vertex:Nd,displacementmap_pars_vertex:Pd,displacementmap_vertex:Ld,emissivemap_fragment:Ud,emissivemap_pars_fragment:Od,colorspace_fragment:Fd,colorspace_pars_fragment:Bd,envmap_fragment:kd,envmap_common_pars_fragment:zd,envmap_pars_fragment:Gd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:Jd,envmap_vertex:Vd,fog_vertex:Wd,fog_pars_vertex:Xd,fog_fragment:Yd,fog_pars_fragment:jd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Zd,lights_lambert_fragment:Kd,lights_lambert_pars_fragment:Qd,lights_pars_begin:$d,lights_toon_fragment:ef,lights_toon_pars_fragment:tf,lights_phong_fragment:nf,lights_phong_pars_fragment:af,lights_physical_fragment:sf,lights_physical_pars_fragment:rf,lights_fragment_begin:of,lights_fragment_maps:lf,lights_fragment_end:cf,lightprobes_pars_fragment:df,logdepthbuf_fragment:ff,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:hf,logdepthbuf_vertex:pf,map_fragment:mf,map_pars_fragment:gf,map_particle_fragment:vf,map_particle_pars_fragment:_f,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:xf,morphinstance_vertex:Sf,morphcolor_vertex:Tf,morphnormal_vertex:Ef,morphtarget_pars_vertex:bf,morphtarget_vertex:Af,normal_fragment_begin:yf,normal_fragment_maps:wf,normal_pars_fragment:If,normal_pars_vertex:Cf,normal_vertex:Rf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:Pf,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:Uf,opaque_fragment:Of,packing:Ff,premultiplied_alpha_fragment:Bf,project_vertex:kf,dithering_fragment:zf,dithering_pars_fragment:Gf,roughnessmap_fragment:Hf,roughnessmap_pars_fragment:Vf,shadowmap_pars_fragment:Wf,shadowmap_pars_vertex:Xf,shadowmap_vertex:Yf,shadowmask_pars_fragment:jf,skinbase_vertex:qf,skinning_pars_vertex:Zf,skinning_vertex:Kf,skinnormal_vertex:Qf,specularmap_fragment:$f,specularmap_pars_fragment:Jf,tonemapping_fragment:eu,tonemapping_pars_fragment:tu,transmission_fragment:nu,transmission_pars_fragment:iu,uv_pars_fragment:au,uv_pars_vertex:su,uv_vertex:ru,worldpos_vertex:ou,background_vert:lu,background_frag:cu,backgroundCube_vert:du,backgroundCube_frag:fu,cube_vert:uu,cube_frag:hu,depth_vert:pu,depth_frag:mu,distance_vert:gu,distance_frag:vu,equirect_vert:_u,equirect_frag:Mu,linedashed_vert:xu,linedashed_frag:Su,meshbasic_vert:Tu,meshbasic_frag:Eu,meshlambert_vert:bu,meshlambert_frag:Au,meshmatcap_vert:yu,meshmatcap_frag:wu,meshnormal_vert:Iu,meshnormal_frag:Cu,meshphong_vert:Ru,meshphong_frag:Du,meshphysical_vert:Nu,meshphysical_frag:Pu,meshtoon_vert:Lu,meshtoon_frag:Uu,points_vert:Ou,points_frag:Fu,shadow_vert:Bu,shadow_frag:ku,sprite_vert:zu,sprite_frag:Gu},fe={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},hn={basic:{uniforms:kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:kt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:kt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:kt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:kt([fe.points,fe.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:kt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:kt([fe.common,fe.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:kt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:kt([fe.sprite,fe.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:kt([fe.common,fe.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:kt([fe.lights,fe.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};hn.physical={uniforms:kt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Ui={r:0,b:0,g:0},Hu=new Bt,Ao=new Xe;Ao.set(-1,0,0,0,1,0,0,0,1);function Vu(n,e,t,i,a,s){const r=new Ee(0);let o=a===!0?0:1,l,d,h=null,u=0,c=null;function p(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){const w=E.backgroundBlurriness>0;y=e.get(y,w)}return y}function M(E){let y=!1;const w=p(E);w===null?f(r,o):w&&w.isColor&&(f(w,1),y=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(E,y){const w=p(y);w&&(w.isCubeTexture||w.mapping===Ki)?(d===void 0&&(d=new je(new Tn(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:wa(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(I,A,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=w,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Hu.makeRotationFromEuler(y.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Ao),d.material.toneMapped=dt.getTransfer(w.colorSpace)!==rt,(h!==w||u!==w.version||c!==n.toneMapping)&&(d.material.needsUpdate=!0,h=w,u=w.version,c=n.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new je(new en(2,2),new wt({name:"BackgroundMaterial",uniforms:wa(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(w.colorSpace)!==rt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||c!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,c=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function f(E,y){E.getRGB(Ui,to(n)),t.buffers.color.setClear(Ui.r,Ui.g,Ui.b,y,s)}function m(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(E,y=1){r.set(E),o=y,f(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,f(r,o)},render:M,addToRenderList:b,dispose:m}}function Wu(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=c(null);let s=a,r=!1;function o(R,U,X,V,O){let B=!1;const G=u(R,V,X,U);s!==G&&(s=G,d(s.object)),B=p(R,V,X,O),B&&M(R,V,X,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,w(R,U,X,V),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function d(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,U,X,V){const O=V.wireframe===!0;let B=i[U.id];B===void 0&&(B={},i[U.id]=B);const G=R.isInstancedMesh===!0?R.id:0;let K=B[G];K===void 0&&(K={},B[G]=K);let le=K[X.id];le===void 0&&(le={},K[X.id]=le);let xe=le[O];return xe===void 0&&(xe=c(l()),le[O]=xe),xe}function c(R){const U=[],X=[],V=[];for(let O=0;O<t;O++)U[O]=0,X[O]=0,V[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:V,object:R,attributes:{},index:null}}function p(R,U,X,V){const O=s.attributes,B=U.attributes;let G=0;const K=X.getAttributes();for(const le in K)if(K[le].location>=0){const Ie=O[le];let Se=B[le];if(Se===void 0&&(le==="instanceMatrix"&&R.instanceMatrix&&(Se=R.instanceMatrix),le==="instanceColor"&&R.instanceColor&&(Se=R.instanceColor)),Ie===void 0||Ie.attribute!==Se||Se&&Ie.data!==Se.data)return!0;G++}return s.attributesNum!==G||s.index!==V}function M(R,U,X,V){const O={},B=U.attributes;let G=0;const K=X.getAttributes();for(const le in K)if(K[le].location>=0){let Ie=B[le];Ie===void 0&&(le==="instanceMatrix"&&R.instanceMatrix&&(Ie=R.instanceMatrix),le==="instanceColor"&&R.instanceColor&&(Ie=R.instanceColor));const Se={};Se.attribute=Ie,Ie&&Ie.data&&(Se.data=Ie.data),O[le]=Se,G++}s.attributes=O,s.attributesNum=G,s.index=V}function b(){const R=s.newAttributes;for(let U=0,X=R.length;U<X;U++)R[U]=0}function f(R){m(R,0)}function m(R,U){const X=s.newAttributes,V=s.enabledAttributes,O=s.attributeDivisors;X[R]=1,V[R]===0&&(n.enableVertexAttribArray(R),V[R]=1),O[R]!==U&&(n.vertexAttribDivisor(R,U),O[R]=U)}function E(){const R=s.newAttributes,U=s.enabledAttributes;for(let X=0,V=U.length;X<V;X++)U[X]!==R[X]&&(n.disableVertexAttribArray(X),U[X]=0)}function y(R,U,X,V,O,B,G){G===!0?n.vertexAttribIPointer(R,U,X,O,B):n.vertexAttribPointer(R,U,X,V,O,B)}function w(R,U,X,V){b();const O=V.attributes,B=X.getAttributes(),G=U.defaultAttributeValues;for(const K in B){const le=B[K];if(le.location>=0){let xe=O[K];if(xe===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(xe=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(xe=R.instanceColor)),xe!==void 0){const Ie=xe.normalized,Se=xe.itemSize,De=e.get(xe);if(De===void 0)continue;const $e=De.buffer,ke=De.type,Z=De.bytesPerElement,pe=ke===n.INT||ke===n.UNSIGNED_INT||xe.gpuType===Jr;if(xe.isInterleavedBufferAttribute){const ae=xe.data,Ce=ae.stride,Pe=xe.offset;if(ae.isInstancedInterleavedBuffer){for(let Re=0;Re<le.locationSize;Re++)m(le.location+Re,ae.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Re=0;Re<le.locationSize;Re++)f(le.location+Re);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let Re=0;Re<le.locationSize;Re++)y(le.location+Re,Se/le.locationSize,ke,Ie,Ce*Z,(Pe+Se/le.locationSize*Re)*Z,pe)}else{if(xe.isInstancedBufferAttribute){for(let ae=0;ae<le.locationSize;ae++)m(le.location+ae,xe.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let ae=0;ae<le.locationSize;ae++)f(le.location+ae);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let ae=0;ae<le.locationSize;ae++)y(le.location+ae,Se/le.locationSize,ke,Ie,Se*Z,Se/le.locationSize*ae*Z,pe)}}else if(G!==void 0){const Ie=G[K];if(Ie!==void 0)switch(Ie.length){case 2:n.vertexAttrib2fv(le.location,Ie);break;case 3:n.vertexAttrib3fv(le.location,Ie);break;case 4:n.vertexAttrib4fv(le.location,Ie);break;default:n.vertexAttrib1fv(le.location,Ie)}}}}E()}function I(){x();for(const R in i){const U=i[R];for(const X in U){const V=U[X];for(const O in V){const B=V[O];for(const G in B)h(B[G].object),delete B[G];delete V[O]}}delete i[R]}}function A(R){if(i[R.id]===void 0)return;const U=i[R.id];for(const X in U){const V=U[X];for(const O in V){const B=V[O];for(const G in B)h(B[G].object),delete B[G];delete V[O]}}delete i[R.id]}function N(R){for(const U in i){const X=i[U];for(const V in X){const O=X[V];if(O[R.id]===void 0)continue;const B=O[R.id];for(const G in B)h(B[G].object),delete B[G];delete O[R.id]}}}function _(R){for(const U in i){const X=i[U],V=R.isInstancedMesh===!0?R.id:0,O=X[V];if(O!==void 0){for(const B in O){const G=O[B];for(const K in G)h(G[K].object),delete G[K];delete O[B]}delete X[V],Object.keys(X).length===0&&delete i[U]}}}function x(){C(),r=!0,s!==a&&(s=a,d(s.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:x,resetDefaultState:C,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:N,initAttributes:b,enableAttribute:f,disableUnusedAttributes:E}}function Xu(n,e,t){let i;function a(l){i=l}function s(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function r(l,d,h){h!==0&&(n.drawArraysInstanced(i,l,d,h),t.update(d,i,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,h);let c=0;for(let p=0;p<h;p++)c+=d[p];t.update(c,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Yu(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(N){return!(N!==xn&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){const _=N===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==pn&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Ln&&!_)}function l(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const h=l(d);h!==d&&(Ze("WebGLRenderer:",d,"not supported, using",h,"instead."),d=h);const u=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&c===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:u,reversedDepthBuffer:c,maxTextures:p,maxVertexTextures:M,maxTextureSize:b,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:w,maxSamples:I,samples:A}}function ju(n){const e=this;let t=null,i=0,a=!1,s=!1;const r=new Ol,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){const p=u.length!==0||c||i!==0||a;return a=c,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,c){t=h(u,c,0)},this.setState=function(u,c,p){const M=u.clippingPlanes,b=u.clipIntersection,f=u.clipShadows,m=n.get(u);if(!a||M===null||M.length===0||s&&!f)s?h(null):d();else{const E=s?0:i,y=E*4;let w=m.clippingState||null;l.value=w,w=h(M,c,y,p);for(let I=0;I!==y;++I)w[I]=t[I];m.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function d(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,c,p,M){const b=u!==null?u.length:0;let f=null;if(b!==0){if(f=l.value,M!==!0||f===null){const m=p+b*4,E=c.matrixWorldInverse;o.getNormalMatrix(E),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,w=p;y!==b;++y,w+=4)r.copy(u[y]).applyMatrix4(E,o),r.normal.toArray(f,w),f[w+3]=r.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,f}}const Un=4,or=[.125,.215,.35,.446,.526,.582],Vn=20,qu=256,gi=new Zi,lr=new Ee;let ua=null,ha=0,pa=0,ma=!1;const Zu=new J;class Da{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){const{size:r=256,position:o=Zu}=s;ua=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,a,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ua,ha,pa),this._renderer.xr.enabled=ma,e.scissorTest=!1,ei(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ii||e.mapping===ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ua=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:On,format:xn,colorSpace:on,depthBuffer:!1},a=cr(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cr(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ku(s)),this._blurMaterial=$u(s,e,t),this._ggxMaterial=Qu(s,e,t)}return a}_compileMaterial(e){const t=new je(new ui,e);this._renderer.compile(t,gi)}_sceneToCubeUV(e,t,i,a,s){const l=new ii(90,1,t,i),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,c=u.autoClear,p=u.toneMapping;u.getClearColor(lr),u.toneMapping=mn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(a),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new je(new Tn,new $t({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,f=b.material;let m=!1;const E=e.background;E?E.isColor&&(f.color.copy(E),e.background=null,m=!0):(f.color.copy(lr),m=!0);for(let y=0;y<6;y++){const w=y%3;w===0?(l.up.set(0,d[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):w===1?(l.up.set(0,0,d[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,d[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const I=this._cubeSize;ei(a,w*I,y>2?I:0,I,I),u.setRenderTarget(a),m&&u.render(b,l),u.render(e,l)}u.toneMapping=p,u.autoClear=c,e.background=E}_textureToCubeUV(e,t){const i=this._renderer,a=e.mapping===Ii||e.mapping===ci;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=fr()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dr());const s=a?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;ei(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,gi)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let s=1;s<a;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const a=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;const l=r.uniforms,d=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(d*d-h*h),c=0+d*1.25,p=u*c,{_lodMax:M}=this,b=this._sizeLods[i],f=3*b*(i>M-Un?i-M+Un:0),m=4*(this._cubeSize-b);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=M-t,ei(s,f,m,3*b,2*b),a.setRenderTarget(s),a.render(o,gi),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=M-i,ei(e,f,m,3*b,2*b),a.setRenderTarget(e),a.render(o,gi)}_blur(e,t,i,a,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,a,"latitudinal",s),this._halfBlur(r,e,i,i,a,"longitudinal",s)}_halfBlur(e,t,i,a,s,r,o){const l=this._renderer,d=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&ot("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[a];u.material=d;const c=d.uniforms,p=this._sizeLods[i]-1,M=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Vn-1),b=s/M,f=isFinite(s)?1+Math.floor(h*b):Vn;f>Vn&&Ze(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Vn}`);const m=[];let E=0;for(let N=0;N<Vn;++N){const _=N/b,x=Math.exp(-_*_/2);m.push(x),N===0?E+=x:N<f&&(E+=2*x)}for(let N=0;N<m.length;N++)m[N]=m[N]/E;c.envMap.value=e.texture,c.samples.value=f,c.weights.value=m,c.latitudinal.value=r==="latitudinal",o&&(c.poleAxis.value=o);const{_lodMax:y}=this;c.dTheta.value=M,c.mipInt.value=y-i;const w=this._sizeLods[a],I=3*w*(a>y-Un?a-y+Un:0),A=4*(this._cubeSize-w);ei(t,I,A,3*w,2*w),l.setRenderTarget(t),l.render(u,gi)}}function Ku(n){const e=[],t=[],i=[];let a=n;const s=n-Un+1+or.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);e.push(o);let l=1/o;r>n-Un?l=or[r-n+Un-1]:r===0&&(l=0),t.push(l);const d=1/(o-2),h=-d,u=1+d,c=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,M=6,b=3,f=2,m=1,E=new Float32Array(b*M*p),y=new Float32Array(f*M*p),w=new Float32Array(m*M*p);for(let A=0;A<p;A++){const N=A%3*2/3-1,_=A>2?0:-1,x=[N,_,0,N+2/3,_,0,N+2/3,_+1,0,N,_,0,N+2/3,_+1,0,N,_+1,0];E.set(x,b*M*A),y.set(c,f*M*A);const C=[A,A,A,A,A,A];w.set(C,m*M*A)}const I=new ui;I.setAttribute("position",new sn(E,b)),I.setAttribute("uv",new sn(y,f)),I.setAttribute("faceIndex",new sn(w,m)),i.push(new je(I,null)),a>Un&&a--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function cr(n,e,t){const i=new rn(n,e,t);return i.texture.mapping=Ki,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ei(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function Qu(n,e,t){return new wt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:qu,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$i(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function $u(n,e,t){const i=new Float32Array(Vn),a=new J(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Vn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:$i(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function dr(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$i(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function fr(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$i(),fragmentShader:`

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
	`}class yo extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new no(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Tn(5,5,5),s=new wt({name:"CubemapFromEquirect",uniforms:wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:En});s.uniforms.tEquirect.value=t;const r=new je(a,s),o=t.minFilter;return t.minFilter===an&&(t.minFilter=Dt),new rc(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}}function Ju(n){let e=new WeakMap,t=new WeakMap,i=null;function a(c,p=!1){return c==null?null:p?r(c):s(c)}function s(c){if(c&&c.isTexture){const p=c.mapping;if(p===ca||p===da)if(e.has(c)){const M=e.get(c).texture;return o(M,c.mapping)}else{const M=c.image;if(M&&M.height>0){const b=new yo(M.height);return b.fromEquirectangularTexture(n,c),e.set(c,b),c.addEventListener("dispose",d),o(b.texture,c.mapping)}else return null}}return c}function r(c){if(c&&c.isTexture){const p=c.mapping,M=p===ca||p===da,b=p===Ii||p===ci;if(M||b){let f=t.get(c);const m=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return i===null&&(i=new Da(n)),f=M?i.fromEquirectangular(c,f):i.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),f.texture;if(f!==void 0)return f.texture;{const E=c.image;return M&&E&&E.height>0||b&&E&&l(E)?(i===null&&(i=new Da(n)),f=M?i.fromEquirectangular(c):i.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),c.addEventListener("dispose",h),f.texture):null}}}return c}function o(c,p){return p===ca?c.mapping=Ii:p===da&&(c.mapping=ci),c}function l(c){let p=0;const M=6;for(let b=0;b<M;b++)c[b]!==void 0&&p++;return p===M}function d(c){const p=c.target;p.removeEventListener("dispose",d);const M=e.get(p);M!==void 0&&(e.delete(p),M.dispose())}function h(c){const p=c.target;p.removeEventListener("dispose",h);const M=t.get(p);M!==void 0&&(t.delete(p),M.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:u}}function eh(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&ul("WebGLRenderer: "+i+" extension not supported."),a}}}function th(n,e,t,i){const a={},s=new WeakMap;function r(u){const c=u.target;c.index!==null&&e.remove(c.index);for(const M in c.attributes)e.remove(c.attributes[M]);c.removeEventListener("dispose",r),delete a[c.id];const p=s.get(c);p&&(e.remove(p),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(u,c){return a[c.id]===!0||(c.addEventListener("dispose",r),a[c.id]=!0,t.memory.geometries++),c}function l(u){const c=u.attributes;for(const p in c)e.update(c[p],n.ARRAY_BUFFER)}function d(u){const c=[],p=u.index,M=u.attributes.position;let b=0;if(M===void 0)return;if(p!==null){const E=p.array;b=p.version;for(let y=0,w=E.length;y<w;y+=3){const I=E[y+0],A=E[y+1],N=E[y+2];c.push(I,A,A,N,N,I)}}else{const E=M.array;b=M.version;for(let y=0,w=E.length/3-1;y<w;y+=3){const I=y+0,A=y+1,N=y+2;c.push(I,A,A,N,N,I)}}const f=new(M.count>=65535?oc:lc)(c,1);f.version=b;const m=s.get(u);m&&e.remove(m),s.set(u,f)}function h(u){const c=s.get(u);if(c){const p=u.index;p!==null&&c.version<p.version&&d(u)}else d(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function nh(n,e,t){let i;function a(u){i=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,c){n.drawElements(i,c,s,u*r),t.update(c,i,1)}function d(u,c,p){p!==0&&(n.drawElementsInstanced(i,c,s,u*r,p),t.update(c,i,p))}function h(u,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,u,0,p);let b=0;for(let f=0;f<p;f++)b+=c[f];t.update(b,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=d,this.renderMultiDraw=h}function ih(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:ot("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function ah(n,e,t){const i=new WeakMap,a=new Et;function s(r,o,l){const d=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let c=i.get(o);if(c===void 0||c.count!==u){let x=function(){N.dispose(),i.delete(o),o.removeEventListener("dispose",x)};c!==void 0&&c.texture.dispose();const p=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),M===!0&&(y=2),b===!0&&(y=3);let w=o.attributes.position.count*y,I=1;w>e.maxTextureSize&&(I=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const A=new Float32Array(w*I*4*u),N=new eo(A,w,I,u);N.type=Ln,N.needsUpdate=!0;const _=y*4;for(let C=0;C<u;C++){const R=f[C],U=m[C],X=E[C],V=w*I*4*C;for(let O=0;O<R.count;O++){const B=O*_;p===!0&&(a.fromBufferAttribute(R,O),A[V+B+0]=a.x,A[V+B+1]=a.y,A[V+B+2]=a.z,A[V+B+3]=0),M===!0&&(a.fromBufferAttribute(U,O),A[V+B+4]=a.x,A[V+B+5]=a.y,A[V+B+6]=a.z,A[V+B+7]=0),b===!0&&(a.fromBufferAttribute(X,O),A[V+B+8]=a.x,A[V+B+9]=a.y,A[V+B+10]=a.z,A[V+B+11]=X.itemSize===4?a.w:1)}}c={count:u,texture:N,size:new Qe(w,I)},i.set(o,c),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let b=0;b<d.length;b++)p+=d[b];const M=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",d)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:s}}function sh(n,e,t,i,a){let s=new WeakMap;function r(d){const h=a.render.frame,u=d.geometry,c=e.get(d,u);if(s.get(c)!==h&&(e.update(c),s.set(c,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),s.get(d)!==h&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),s.set(d,h))),d.isSkinnedMesh){const p=d.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return c}function o(){s=new WeakMap}function l(d){const h=d.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const rh={[lo]:"LINEAR_TONE_MAPPING",[oo]:"REINHARD_TONE_MAPPING",[ro]:"CINEON_TONE_MAPPING",[Ga]:"ACES_FILMIC_TONE_MAPPING",[so]:"AGX_TONE_MAPPING",[ao]:"NEUTRAL_TONE_MAPPING",[io]:"CUSTOM_TONE_MAPPING"};function oh(n,e,t,i,a){const s=new rn(e,t,{type:n,depthBuffer:i,stencilBuffer:a,depthTexture:i?new ri(e,t):void 0}),r=new rn(e,t,{type:On,depthBuffer:!1,stencilBuffer:!1}),o=new ui;o.setAttribute("position",new ps([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ps([0,2,0,0,2,0],2));const l=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(o,l),h=new Zi(-1,1,1,-1,0,1);let u=null,c=null,p=!1,M,b=null,f=[],m=!1;this.setSize=function(E,y){s.setSize(E,y),r.setSize(E,y);for(let w=0;w<f.length;w++){const I=f[w];I.setSize&&I.setSize(E,y)}},this.setEffects=function(E){f=E,m=f.length>0&&f[0].isRenderPass===!0;const y=s.width,w=s.height;for(let I=0;I<f.length;I++){const A=f[I];A.setSize&&A.setSize(y,w)}},this.begin=function(E,y){if(p||E.toneMapping===mn&&f.length===0)return!1;if(b=y,y!==null){const w=y.width,I=y.height;(s.width!==w||s.height!==I)&&this.setSize(w,I)}return m===!1&&E.setRenderTarget(s),M=E.toneMapping,E.toneMapping=mn,!0},this.hasRenderPass=function(){return m},this.end=function(E,y){E.toneMapping=M,p=!0;let w=s,I=r;for(let A=0;A<f.length;A++){const N=f[A];if(N.enabled!==!1&&(N.render(E,I,w,y),N.needsSwap!==!1)){const _=w;w=I,I=_}}if(u!==E.outputColorSpace||c!==E.toneMapping){u=E.outputColorSpace,c=E.toneMapping,l.defines={},dt.getTransfer(u)===rt&&(l.defines.SRGB_TRANSFER="");const A=rh[c];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=w.texture,E.setRenderTarget(b),E.render(d,h),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),r.dispose(),o.dispose(),l.dispose()}}const wo=new Ia,Na=new ri(1,1),Io=new eo,Co=new dc,Ro=new no,ur=[],hr=[],pr=new Float32Array(16),mr=new Float32Array(9),gr=new Float32Array(4);function pi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let s=ur[a];if(s===void 0&&(s=new Float32Array(a),ur[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ct(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ji(n,e){let t=hr[e];t===void 0&&(t=new Int32Array(e),hr[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ch(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Ct(t,e)}}function dh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Ct(t,e)}}function fh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Ct(t,e)}}function uh(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(It(t,i))return;gr.set(i),n.uniformMatrix2fv(this.addr,!1,gr),Ct(t,i)}}function hh(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(It(t,i))return;mr.set(i),n.uniformMatrix3fv(this.addr,!1,mr),Ct(t,i)}}function ph(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(It(t,i))return;pr.set(i),n.uniformMatrix4fv(this.addr,!1,pr),Ct(t,i)}}function mh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Ct(t,e)}}function vh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Ct(t,e)}}function _h(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Ct(t,e)}}function Mh(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Ct(t,e)}}function Sh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Ct(t,e)}}function Th(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Ct(t,e)}}function Eh(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?(Na.compareFunction=t.isReversedDepthBuffer()?ka:za,s=Na):s=wo,t.setTexture2D(e||s,a)}function bh(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Co,a)}function Ah(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||Ro,a)}function yh(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Io,a)}function wh(n){switch(n){case 5126:return lh;case 35664:return ch;case 35665:return dh;case 35666:return fh;case 35674:return uh;case 35675:return hh;case 35676:return ph;case 5124:case 35670:return mh;case 35667:case 35671:return gh;case 35668:case 35672:return vh;case 35669:case 35673:return _h;case 5125:return Mh;case 36294:return xh;case 36295:return Sh;case 36296:return Th;case 35678:case 36198:case 36298:case 36306:case 35682:return Eh;case 35679:case 36299:case 36307:return bh;case 35680:case 36300:case 36308:case 36293:return Ah;case 36289:case 36303:case 36311:case 36292:return yh}}function Ih(n,e){n.uniform1fv(this.addr,e)}function Ch(n,e){const t=pi(e,this.size,2);n.uniform2fv(this.addr,t)}function Rh(n,e){const t=pi(e,this.size,3);n.uniform3fv(this.addr,t)}function Dh(n,e){const t=pi(e,this.size,4);n.uniform4fv(this.addr,t)}function Nh(n,e){const t=pi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ph(n,e){const t=pi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lh(n,e){const t=pi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Uh(n,e){n.uniform1iv(this.addr,e)}function Oh(n,e){n.uniform2iv(this.addr,e)}function Fh(n,e){n.uniform3iv(this.addr,e)}function Bh(n,e){n.uniform4iv(this.addr,e)}function kh(n,e){n.uniform1uiv(this.addr,e)}function zh(n,e){n.uniform2uiv(this.addr,e)}function Gh(n,e){n.uniform3uiv(this.addr,e)}function Hh(n,e){n.uniform4uiv(this.addr,e)}function Vh(n,e,t){const i=this.cache,a=e.length,s=Ji(t,a);It(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=Na:r=wo;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function Wh(n,e,t){const i=this.cache,a=e.length,s=Ji(t,a);It(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Co,s[r])}function Xh(n,e,t){const i=this.cache,a=e.length,s=Ji(t,a);It(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));for(let r=0;r!==a;++r)t.setTextureCube(e[r]||Ro,s[r])}function Yh(n,e,t){const i=this.cache,a=e.length,s=Ji(t,a);It(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Io,s[r])}function jh(n){switch(n){case 5126:return Ih;case 35664:return Ch;case 35665:return Rh;case 35666:return Dh;case 35674:return Nh;case 35675:return Ph;case 35676:return Lh;case 5124:case 35670:return Uh;case 35667:case 35671:return Oh;case 35668:case 35672:return Fh;case 35669:case 35673:return Bh;case 5125:return kh;case 36294:return zh;case 36295:return Gh;case 36296:return Hh;case 35678:case 36198:case 36298:case 36306:case 35682:return Vh;case 35679:case 36299:case 36307:return Wh;case 35680:case 36300:case 36308:case 36293:return Xh;case 36289:case 36303:case 36311:case 36292:return Yh}}class qh{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wh(t.type)}}class Zh{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jh(t.type)}}class Kh{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],i)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function vr(n,e){n.seq.push(e),n.map[e.id]=e}function Qh(n,e,t){const i=n.name,a=i.length;for(ga.lastIndex=0;;){const s=ga.exec(i),r=ga.lastIndex;let o=s[1];const l=s[2]==="]",d=s[3];if(l&&(o=o|0),d===void 0||d==="["&&r+2===a){vr(t,d===void 0?new qh(o,n,e):new Zh(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Kh(o),vr(t,u)),t=u}}}class zi{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Qh(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&i.push(r)}return i}}function _r(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $h=37297;let Jh=0;function ep(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Mr=new Xe;function tp(n){dt._getMatrix(Mr,dt.workingColorSpace,n);const e=`mat3( ${Mr.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case co:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xr(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ep(n.getShaderSource(e),o)}else return s}function np(n,e){const t=tp(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const ip={[lo]:"Linear",[oo]:"Reinhard",[ro]:"Cineon",[Ga]:"ACESFilmic",[so]:"AgX",[ao]:"Neutral",[io]:"Custom"};function ap(n,e){const t=ip[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oi=new J;function sp(){dt.getLuminanceCoefficients(Oi);const n=Oi.x.toFixed(4),e=Oi.y.toFixed(4),t=Oi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Si).join(`
`)}function op(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lp(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(e,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Si(n){return n!==""}function Sr(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tr(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pa(n){return n.replace(cp,fp)}const dp=new Map;function fp(n,e){let t=Fe[e];if(t===void 0){const i=dp.get(e);if(i!==void 0)t=Fe[i],Ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Pa(t)}const up=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Er(n){return n.replace(up,hp)}function hp(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function br(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const pp={[Bi]:"SHADOWMAP_TYPE_PCF",[xi]:"SHADOWMAP_TYPE_VSM"};function mp(n){return pp[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const gp={[Ii]:"ENVMAP_TYPE_CUBE",[ci]:"ENVMAP_TYPE_CUBE",[Ki]:"ENVMAP_TYPE_CUBE_UV"};function vp(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":gp[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const _p={[ci]:"ENVMAP_MODE_REFRACTION"};function Mp(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":_p[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const xp={[pc]:"ENVMAP_BLENDING_MULTIPLY",[hc]:"ENVMAP_BLENDING_MIX",[uc]:"ENVMAP_BLENDING_ADD"};function Sp(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xp[n.combine]||"ENVMAP_BLENDING_NONE"}function Tp(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ep(n,e,t,i){const a=n.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=mp(t),d=vp(t),h=Mp(t),u=Sp(t),c=Tp(t),p=rp(t),M=op(s),b=a.createProgram();let f,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Si).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Si).join(`
`),m.length>0&&(m+=`
`)):(f=[br(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Si).join(`
`),m=[br(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==mn?ap("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,np("linearToOutputTexel",t.outputColorSpace),sp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Si).join(`
`)),r=Pa(r),r=Sr(r,t),r=Tr(r,t),o=Pa(o),o=Sr(o,t),o=Tr(o,t),r=Er(r),o=Er(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Qs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=E+f+r,w=E+m+o,I=_r(a,a.VERTEX_SHADER,y),A=_r(a,a.FRAGMENT_SHADER,w);a.attachShader(b,I),a.attachShader(b,A),t.index0AttributeName!==void 0?a.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(b,0,"position"),a.linkProgram(b);function N(R){if(n.debug.checkShaderErrors){const U=a.getProgramInfoLog(b)||"",X=a.getShaderInfoLog(I)||"",V=a.getShaderInfoLog(A)||"",O=U.trim(),B=X.trim(),G=V.trim();let K=!0,le=!0;if(a.getProgramParameter(b,a.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,b,I,A);else{const xe=xr(a,I,"vertex"),Ie=xr(a,A,"fragment");ot("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(b,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+xe+`
`+Ie)}else O!==""?Ze("WebGLProgram: Program Info Log:",O):(B===""||G==="")&&(le=!1);le&&(R.diagnostics={runnable:K,programLog:O,vertexShader:{log:B,prefix:f},fragmentShader:{log:G,prefix:m}})}a.deleteShader(I),a.deleteShader(A),_=new zi(a,b),x=lp(a,b)}let _;this.getUniforms=function(){return _===void 0&&N(this),_};let x;this.getAttributes=function(){return x===void 0&&N(this),x};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(b,$h)),C},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jh++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=I,this.fragmentShader=A,this}let bp=0;class Ap{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new yp(e),t.set(e,i)),i}}class yp{constructor(e){this.id=bp++,this.code=e,this.usedTimes=0}}function wp(n){return n===li||n===ba||n===Aa}function Ip(n,e,t,i,a,s){const r=new cc,o=new Ap,l=new Set,d=[],h=new Map,u=i.logarithmicDepthBuffer;let c=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(_){return l.add(_),_===0?"uv":`uv${_}`}function b(_,x,C,R,U,X){const V=R.fog,O=U.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,K=e.get(_.envMap||B,G),le=K&&K.mapping===Ki?K.image.height:null,xe=p[_.type];_.precision!==null&&(c=i.getMaxPrecision(_.precision),c!==_.precision&&Ze("WebGLProgram.getParameters:",_.precision,"not supported, using",c,"instead."));const Ie=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Se=Ie!==void 0?Ie.length:0;let De=0;O.morphAttributes.position!==void 0&&(De=1),O.morphAttributes.normal!==void 0&&(De=2),O.morphAttributes.color!==void 0&&(De=3);let $e,ke,Z,pe;if(xe){const Le=hn[xe];$e=Le.vertexShader,ke=Le.fragmentShader}else $e=_.vertexShader,ke=_.fragmentShader,o.update(_),Z=o.getVertexShaderID(_),pe=o.getFragmentShaderID(_);const ae=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Pe=U.isInstancedMesh===!0,Re=U.isBatchedMesh===!0,ft=!!_.map,He=!!_.matcap,Je=!!K,lt=!!_.aoMap,Ge=!!_.lightMap,bt=!!_.bumpMap,ut=!!_.normalMap,Ht=!!_.displacementMap,P=!!_.emissiveMap,At=!!_.metalnessMap,Ve=!!_.roughnessMap,at=_.anisotropy>0,de=_.clearcoat>0,pt=_.dispersion>0,T=_.iridescence>0,g=_.sheen>0,F=_.transmission>0,j=at&&!!_.anisotropyMap,$=de&&!!_.clearcoatMap,te=de&&!!_.clearcoatNormalMap,oe=de&&!!_.clearcoatRoughnessMap,W=T&&!!_.iridescenceMap,q=T&&!!_.iridescenceThicknessMap,me=g&&!!_.sheenColorMap,_e=g&&!!_.sheenRoughnessMap,se=!!_.specularMap,ne=!!_.specularColorMap,Ne=!!_.specularIntensityMap,Oe=F&&!!_.transmissionMap,qe=F&&!!_.thicknessMap,D=!!_.gradientMap,ie=!!_.alphaMap,Y=_.alphaTest>0,ge=!!_.alphaHash,re=!!_.extensions;let Q=mn;_.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Q=n.toneMapping);const be={shaderID:xe,shaderType:_.type,shaderName:_.name,vertexShader:$e,fragmentShader:ke,defines:_.defines,customVertexShaderID:Z,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:c,batching:Re,batchingColor:Re&&U._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&U.instanceColor!==null,instancingMorph:Pe&&U.morphTexture!==null,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ft,matcap:He,envMap:Je,envMapMode:Je&&K.mapping,envMapCubeUVHeight:le,aoMap:lt,lightMap:Ge,bumpMap:bt,normalMap:ut,displacementMap:Ht,emissiveMap:P,normalMapObjectSpace:ut&&_.normalMapType===sc,normalMapTangentSpace:ut&&_.normalMapType===Zs,packedNormalMap:ut&&_.normalMapType===Zs&&wp(_.normalMap.format),metalnessMap:At,roughnessMap:Ve,anisotropy:at,anisotropyMap:j,clearcoat:de,clearcoatMap:$,clearcoatNormalMap:te,clearcoatRoughnessMap:oe,dispersion:pt,iridescence:T,iridescenceMap:W,iridescenceThicknessMap:q,sheen:g,sheenColorMap:me,sheenRoughnessMap:_e,specularMap:se,specularColorMap:ne,specularIntensityMap:Ne,transmission:F,transmissionMap:Oe,thicknessMap:qe,gradientMap:D,opaque:_.transparent===!1&&_.blending===ki&&_.alphaToCoverage===!1,alphaMap:ie,alphaTest:Y,alphaHash:ge,combine:_.combine,mapUv:ft&&M(_.map.channel),aoMapUv:lt&&M(_.aoMap.channel),lightMapUv:Ge&&M(_.lightMap.channel),bumpMapUv:bt&&M(_.bumpMap.channel),normalMapUv:ut&&M(_.normalMap.channel),displacementMapUv:Ht&&M(_.displacementMap.channel),emissiveMapUv:P&&M(_.emissiveMap.channel),metalnessMapUv:At&&M(_.metalnessMap.channel),roughnessMapUv:Ve&&M(_.roughnessMap.channel),anisotropyMapUv:j&&M(_.anisotropyMap.channel),clearcoatMapUv:$&&M(_.clearcoatMap.channel),clearcoatNormalMapUv:te&&M(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&M(_.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&M(_.iridescenceMap.channel),iridescenceThicknessMapUv:q&&M(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&M(_.sheenColorMap.channel),sheenRoughnessMapUv:_e&&M(_.sheenRoughnessMap.channel),specularMapUv:se&&M(_.specularMap.channel),specularColorMapUv:ne&&M(_.specularColorMap.channel),specularIntensityMapUv:Ne&&M(_.specularIntensityMap.channel),transmissionMapUv:Oe&&M(_.transmissionMap.channel),thicknessMapUv:qe&&M(_.thicknessMap.channel),alphaMapUv:ie&&M(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ut||at),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(ft||ie),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&ut===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:De,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Q,decodeVideoTexture:ft&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===rt,decodeVideoTextureEmissive:P&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Kt,flipSided:_.side===Yt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function f(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)x.push(C),x.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(x,_),E(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function m(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function E(_,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),_.push(r.mask)}function y(_){const x=p[_.type];let C;if(x){const R=hn[x];C=ac.clone(R.uniforms)}else C=_.uniforms;return C}function w(_,x){let C=h.get(x);return C!==void 0?++C.usedTimes:(C=new Ep(n,x,_,a),d.push(C),h.set(x,C)),C}function I(_){if(--_.usedTimes===0){const x=d.indexOf(_);d[x]=d[d.length-1],d.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function N(){o.dispose()}return{getParameters:b,getProgramCacheKey:f,getUniforms:y,acquireProgram:w,releaseProgram:I,releaseShaderCache:A,programs:d,dispose:N}}function Cp(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function Rp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ar(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yr(){const n=[];let e=0;const t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function o(c,p,M,b,f,m){let E=n[e];return E===void 0?(E={id:c.id,object:c,geometry:p,material:M,materialVariant:r(c),groupOrder:b,renderOrder:c.renderOrder,z:f,group:m},n[e]=E):(E.id=c.id,E.object=c,E.geometry=p,E.material=M,E.materialVariant=r(c),E.groupOrder=b,E.renderOrder=c.renderOrder,E.z=f,E.group=m),e++,E}function l(c,p,M,b,f,m){const E=o(c,p,M,b,f,m);M.transmission>0?i.push(E):M.transparent===!0?a.push(E):t.push(E)}function d(c,p,M,b,f,m){const E=o(c,p,M,b,f,m);M.transmission>0?i.unshift(E):M.transparent===!0?a.unshift(E):t.unshift(E)}function h(c,p){t.length>1&&t.sort(c||Rp),i.length>1&&i.sort(p||Ar),a.length>1&&a.sort(p||Ar)}function u(){for(let c=e,p=n.length;c<p;c++){const M=n[c];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:l,unshift:d,finish:u,sort:h}}function Dp(){let n=new WeakMap;function e(i,a){const s=n.get(i);let r;return s===void 0?(r=new yr,n.set(i,[r])):a>=s.length?(r=new yr,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Np(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new Ee};break;case"SpotLight":t={position:new J,direction:new J,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function Pp(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Lp=0;function Up(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Op(n){const e=new Np,t=Pp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new J);const a=new J,s=new Bt,r=new Bt;function o(d){let h=0,u=0,c=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,M=0,b=0,f=0,m=0,E=0,y=0,w=0,I=0,A=0,N=0;d.sort(Up);for(let x=0,C=d.length;x<C;x++){const R=d[x],U=R.color,X=R.intensity,V=R.distance;let O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===li?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=U.r*X,u+=U.g*X,c+=U.b*X;else if(R.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(R.sh.coefficients[B],X);N++}else if(R.isDirectionalLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const G=R.shadow,K=t.get(R);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.directionalShadow[p]=K,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=R.shadow.matrix,E++}i.directional[p]=B,p++}else if(R.isSpotLight){const B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(U).multiplyScalar(X),B.distance=V,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,i.spot[b]=B;const G=R.shadow;if(R.map&&(i.spotLightMap[I]=R.map,I++,G.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[b]=G.matrix,R.castShadow){const K=t.get(R);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,i.spotShadow[b]=K,i.spotShadowMap[b]=O,w++}b++}else if(R.isRectAreaLight){const B=e.get(R);B.color.copy(U).multiplyScalar(X),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),i.rectArea[f]=B,f++}else if(R.isPointLight){const B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){const G=R.shadow,K=t.get(R);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,i.pointShadow[M]=K,i.pointShadowMap[M]=O,i.pointShadowMatrix[M]=R.shadow.matrix,y++}i.point[M]=B,M++}else if(R.isHemisphereLight){const B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(X),B.groundColor.copy(R.groundColor).multiplyScalar(X),i.hemi[m]=B,m++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=c;const _=i.hash;(_.directionalLength!==p||_.pointLength!==M||_.spotLength!==b||_.rectAreaLength!==f||_.hemiLength!==m||_.numDirectionalShadows!==E||_.numPointShadows!==y||_.numSpotShadows!==w||_.numSpotMaps!==I||_.numLightProbes!==N)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=f,i.point.length=M,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=w+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=N,_.directionalLength=p,_.pointLength=M,_.spotLength=b,_.rectAreaLength=f,_.hemiLength=m,_.numDirectionalShadows=E,_.numPointShadows=y,_.numSpotShadows=w,_.numSpotMaps=I,_.numLightProbes=N,i.version=Lp++)}function l(d,h){let u=0,c=0,p=0,M=0,b=0;const f=h.matrixWorldInverse;for(let m=0,E=d.length;m<E;m++){const y=d[m];if(y.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(f),u++}else if(y.isSpotLight){const w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(f),p++}else if(y.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),r.identity(),s.copy(y.matrixWorld),s.premultiply(f),r.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),M++}else if(y.isPointLight){const w=i.point[c];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),c++}else if(y.isHemisphereLight){const w=i.hemi[b];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),b++}}}return{setup:o,setupView:l,state:i}}function wr(n){const e=new Op(n),t=[],i=[],a=[];function s(c){u.camera=c,t.length=0,i.length=0,a.length=0}function r(c){t.push(c)}function o(c){i.push(c)}function l(c){a.push(c)}function d(){e.setup(t)}function h(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:d,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function Fp(n){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new wr(n),e.set(a,[o])):s>=r.length?(o=new wr(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Bp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kp=`uniform sampler2D shadow_pass;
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
}`,zp=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Gp=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Ir=new Bt,vi=new J,va=new J;function Hp(n,e,t){let i=new Vr;const a=new Qe,s=new Qe,r=new Et,o=new Fl,l=new Bl,d={},h=t.maxTextureSize,u={[Qt]:Yt,[Yt]:Qt,[Kt]:Kt},c=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:Bp,fragmentShader:kp}),p=c.clone();p.defines.HORIZONTAL_PASS=1;const M=new ui;M.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new je(M,c),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bi;let m=this.type;this.render=function(A,N,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===kl&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Bi);const x=n.getRenderTarget(),C=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(En),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const X=m!==this.type;X&&N.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(O=>O.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,O=A.length;V<O;V++){const B=A[V],G=B.shadow;if(G===void 0){Ze("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const K=G.getFrameExtents();a.multiply(K),s.copy(G.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/K.x),a.x=s.x*K.x,G.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/K.y),a.y=s.y*K.y,G.mapSize.y=s.y));const le=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=le,G.map===null||X===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===xi){if(B.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new rn(a.x,a.y,{format:li,type:On,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new ri(a.x,a.y,Ln),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=oi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Sn,G.map.depthTexture.magFilter=Sn}else B.isPointLight?(G.map=new yo(a.x),G.map.depthTexture=new zl(a.x,Yn)):(G.map=new rn(a.x,a.y),G.map.depthTexture=new ri(a.x,a.y,Yn)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=oi,this.type===Bi?(G.map.depthTexture.compareFunction=le?ka:za,G.map.depthTexture.minFilter=Dt,G.map.depthTexture.magFilter=Dt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Sn,G.map.depthTexture.magFilter=Sn);G.camera.updateProjectionMatrix()}const xe=G.map.isWebGLCubeRenderTarget?6:1;for(let Ie=0;Ie<xe;Ie++){if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Ie),n.clear();else{Ie===0&&(n.setRenderTarget(G.map),n.clear());const Se=G.getViewport(Ie);r.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),U.viewport(r)}if(B.isPointLight){const Se=G.camera,De=G.matrix,$e=B.distance||Se.far;$e!==Se.far&&(Se.far=$e,Se.updateProjectionMatrix()),vi.setFromMatrixPosition(B.matrixWorld),Se.position.copy(vi),va.copy(Se.position),va.add(zp[Ie]),Se.up.copy(Gp[Ie]),Se.lookAt(va),Se.updateMatrixWorld(),De.makeTranslation(-vi.x,-vi.y,-vi.z),Ir.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ir,Se.coordinateSystem,Se.reversedDepth)}else G.updateMatrices(B);i=G.getFrustum(),w(N,_,G.camera,B,this.type)}G.isPointLightShadow!==!0&&this.type===xi&&E(G,_),G.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(x,C,R)};function E(A,N){const _=e.update(b);c.defines.VSM_SAMPLES!==A.blurSamples&&(c.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new rn(a.x,a.y,{format:li,type:On})),c.uniforms.shadow_pass.value=A.map.depthTexture,c.uniforms.resolution.value=A.mapSize,c.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(N,null,_,c,b,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(N,null,_,p,b,null)}function y(A,N,_,x){let C=null;const R=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)C=R;else if(C=_.isPointLight===!0?l:o,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const U=C.uuid,X=N.uuid;let V=d[U];V===void 0&&(V={},d[U]=V);let O=V[X];O===void 0&&(O=C.clone(),V[X]=O,N.addEventListener("dispose",I)),C=O}if(C.visible=N.visible,C.wireframe=N.wireframe,x===xi?C.side=N.shadowSide!==null?N.shadowSide:N.side:C.side=N.shadowSide!==null?N.shadowSide:u[N.side],C.alphaMap=N.alphaMap,C.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,C.map=N.map,C.clipShadows=N.clipShadows,C.clippingPlanes=N.clippingPlanes,C.clipIntersection=N.clipIntersection,C.displacementMap=N.displacementMap,C.displacementScale=N.displacementScale,C.displacementBias=N.displacementBias,C.wireframeLinewidth=N.wireframeLinewidth,C.linewidth=N.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const U=n.properties.get(C);U.light=_}return C}function w(A,N,_,x,C){if(A.visible===!1)return;if(A.layers.test(N.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&C===xi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);const X=e.update(A),V=A.material;if(Array.isArray(V)){const O=X.groups;for(let B=0,G=O.length;B<G;B++){const K=O[B],le=V[K.materialIndex];if(le&&le.visible){const xe=y(A,le,x,C);A.onBeforeShadow(n,A,N,_,X,xe,K),n.renderBufferDirect(_,null,X,xe,A,K),A.onAfterShadow(n,A,N,_,X,xe,K)}}}else if(V.visible){const O=y(A,V,x,C);A.onBeforeShadow(n,A,N,_,X,O,null),n.renderBufferDirect(_,null,X,O,A,null),A.onAfterShadow(n,A,N,_,X,O,null)}}const U=A.children;for(let X=0,V=U.length;X<V;X++)w(U[X],N,_,x,C)}function I(A){A.target.removeEventListener("dispose",I);for(const _ in d){const x=d[_],C=A.target.uuid;C in x&&(x[C].dispose(),delete x[C])}}}function Vp(n,e){function t(){let D=!1;const ie=new Et;let Y=null;const ge=new Et(0,0,0,0);return{setMask:function(re){Y!==re&&!D&&(n.colorMask(re,re,re,re),Y=re)},setLocked:function(re){D=re},setClear:function(re,Q,be,Le,vt){vt===!0&&(re*=Le,Q*=Le,be*=Le),ie.set(re,Q,be,Le),ge.equals(ie)===!1&&(n.clearColor(re,Q,be,Le),ge.copy(ie))},reset:function(){D=!1,Y=null,ge.set(-1,0,0,0)}}}function i(){let D=!1,ie=!1,Y=null,ge=null,re=null;return{setReversed:function(Q){if(ie!==Q){const be=e.get("EXT_clip_control");Q?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ie=Q;const Le=re;re=null,this.setClear(Le)}},getReversed:function(){return ie},setTest:function(Q){Q?ae(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(Q){Y!==Q&&!D&&(n.depthMask(Q),Y=Q)},setFunc:function(Q){if(ie&&(Q=mc[Q]),ge!==Q){switch(Q){case ec:n.depthFunc(n.NEVER);break;case Jl:n.depthFunc(n.ALWAYS);break;case $l:n.depthFunc(n.LESS);break;case ms:n.depthFunc(n.LEQUAL);break;case Ql:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case Zl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Q}},setLocked:function(Q){D=Q},setClear:function(Q){re!==Q&&(re=Q,ie&&(Q=1-Q),n.clearDepth(Q))},reset:function(){D=!1,Y=null,ge=null,re=null,ie=!1}}}function a(){let D=!1,ie=null,Y=null,ge=null,re=null,Q=null,be=null,Le=null,vt=null;return{setTest:function(et){D||(et?ae(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(et){ie!==et&&!D&&(n.stencilMask(et),ie=et)},setFunc:function(et,_n,cn){(Y!==et||ge!==_n||re!==cn)&&(n.stencilFunc(et,_n,cn),Y=et,ge=_n,re=cn)},setOp:function(et,_n,cn){(Q!==et||be!==_n||Le!==cn)&&(n.stencilOp(et,_n,cn),Q=et,be=_n,Le=cn)},setLocked:function(et){D=et},setClear:function(et){vt!==et&&(n.clearStencil(et),vt=et)},reset:function(){D=!1,ie=null,Y=null,ge=null,re=null,Q=null,be=null,Le=null,vt=null}}}const s=new t,r=new i,o=new a,l=new WeakMap,d=new WeakMap;let h={},u={},c={},p=new WeakMap,M=[],b=null,f=!1,m=null,E=null,y=null,w=null,I=null,A=null,N=null,_=new Ee(0,0,0),x=0,C=!1,R=null,U=null,X=null,V=null,O=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const le=n.getParameter(n.VERSION);le.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(le)[1]),G=K>=1):le.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),G=K>=2);let xe=null,Ie={};const Se=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),$e=new Et().fromArray(Se),ke=new Et().fromArray(De);function Z(D,ie,Y,ge){const re=new Uint8Array(4),Q=n.createTexture();n.bindTexture(D,Q),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<Y;be++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(ie+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return Q}const pe={};pe[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),r.setFunc(ms),bt(!1),ut(Ys),ae(n.CULL_FACE),lt(En);function ae(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Ce(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Pe(D,ie){return c[D]!==ie?(n.bindFramebuffer(D,ie),c[D]=ie,D===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=ie),D===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Re(D,ie){let Y=M,ge=!1;if(D){Y=p.get(ie),Y===void 0&&(Y=[],p.set(ie,Y));const re=D.textures;if(Y.length!==re.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,be=re.length;Q<be;Q++)Y[Q]=n.COLOR_ATTACHMENT0+Q;Y.length=re.length,ge=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,ge=!0);ge&&n.drawBuffers(Y)}function ft(D){return b!==D?(n.useProgram(D),b=D,!0):!1}const He={[mi]:n.FUNC_ADD,[pl]:n.FUNC_SUBTRACT,[hl]:n.FUNC_REVERSE_SUBTRACT};He[gc]=n.MIN,He[vc]=n.MAX;const Je={[Cl]:n.ZERO,[Il]:n.ONE,[wl]:n.SRC_COLOR,[yl]:n.SRC_ALPHA,[Al]:n.SRC_ALPHA_SATURATE,[bl]:n.DST_COLOR,[El]:n.DST_ALPHA,[Tl]:n.ONE_MINUS_SRC_COLOR,[Sl]:n.ONE_MINUS_SRC_ALPHA,[xl]:n.ONE_MINUS_DST_COLOR,[Ml]:n.ONE_MINUS_DST_ALPHA,[_l]:n.CONSTANT_COLOR,[vl]:n.ONE_MINUS_CONSTANT_COLOR,[gl]:n.CONSTANT_ALPHA,[ml]:n.ONE_MINUS_CONSTANT_ALPHA};function lt(D,ie,Y,ge,re,Q,be,Le,vt,et){if(D===En){f===!0&&(Ce(n.BLEND),f=!1);return}if(f===!1&&(ae(n.BLEND),f=!0),D!==ic){if(D!==m||et!==C){if((E!==mi||I!==mi)&&(n.blendEquation(n.FUNC_ADD),E=mi,I=mi),et)switch(D){case ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ya:n.blendFunc(n.ONE,n.ONE);break;case qs:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case js:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ot("WebGLState: Invalid blending: ",D);break}else switch(D){case ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qs:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case js:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",D);break}y=null,w=null,A=null,N=null,_.set(0,0,0),x=0,m=D,C=et}return}re=re||ie,Q=Q||Y,be=be||ge,(ie!==E||re!==I)&&(n.blendEquationSeparate(He[ie],He[re]),E=ie,I=re),(Y!==y||ge!==w||Q!==A||be!==N)&&(n.blendFuncSeparate(Je[Y],Je[ge],Je[Q],Je[be]),y=Y,w=ge,A=Q,N=be),(Le.equals(_)===!1||vt!==x)&&(n.blendColor(Le.r,Le.g,Le.b,vt),_.copy(Le),x=vt),m=D,C=!1}function Ge(D,ie){D.side===Kt?Ce(n.CULL_FACE):ae(n.CULL_FACE);let Y=D.side===Yt;ie&&(Y=!Y),bt(Y),D.blending===ki&&D.transparent===!1?lt(En):lt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);const ge=D.stencilWrite;o.setTest(ge),ge&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),P(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(D){R!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),R=D)}function ut(D){D!==tc?(ae(n.CULL_FACE),D!==U&&(D===Ys?n.cullFace(n.BACK):D===nc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),U=D}function Ht(D){D!==X&&(G&&n.lineWidth(D),X=D)}function P(D,ie,Y){D?(ae(n.POLYGON_OFFSET_FILL),(V!==ie||O!==Y)&&(V=ie,O=Y,r.getReversed()&&(ie=-ie),n.polygonOffset(ie,Y))):Ce(n.POLYGON_OFFSET_FILL)}function At(D){D?ae(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function Ve(D){D===void 0&&(D=n.TEXTURE0+B-1),xe!==D&&(n.activeTexture(D),xe=D)}function at(D,ie,Y){Y===void 0&&(xe===null?Y=n.TEXTURE0+B-1:Y=xe);let ge=Ie[Y];ge===void 0&&(ge={type:void 0,texture:void 0},Ie[Y]=ge),(ge.type!==D||ge.texture!==ie)&&(xe!==Y&&(n.activeTexture(Y),xe=Y),n.bindTexture(D,ie||pe[D]),ge.type=D,ge.texture=ie)}function de(){const D=Ie[xe];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pt(){try{n.compressedTexImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function T(){try{n.compressedTexImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function g(){try{n.texSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function F(){try{n.texSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function te(){try{n.texStorage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function oe(){try{n.texStorage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function W(){try{n.texImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function q(){try{n.texImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function me(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function _e(D,ie){u[D]!==ie&&(n.pixelStorei(D,ie),u[D]=ie)}function se(D){$e.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),$e.copy(D))}function ne(D){ke.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ke.copy(D))}function Ne(D,ie){let Y=d.get(ie);Y===void 0&&(Y=new WeakMap,d.set(ie,Y));let ge=Y.get(D);ge===void 0&&(ge=n.getUniformBlockIndex(ie,D.name),Y.set(D,ge))}function Oe(D,ie){const ge=d.get(ie).get(D);l.get(ie)!==ge&&(n.uniformBlockBinding(ie,ge,D.__bindingPointIndex),l.set(ie,ge))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},xe=null,Ie={},c={},p=new WeakMap,M=[],b=null,f=!1,m=null,E=null,y=null,w=null,I=null,A=null,N=null,_=new Ee(0,0,0),x=0,C=!1,R=null,U=null,X=null,V=null,O=null,$e.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ae,disable:Ce,bindFramebuffer:Pe,drawBuffers:Re,useProgram:ft,setBlending:lt,setMaterial:Ge,setFlipSided:bt,setCullFace:ut,setLineWidth:Ht,setPolygonOffset:P,setScissorTest:At,activeTexture:Ve,bindTexture:at,unbindTexture:de,compressedTexImage2D:pt,compressedTexImage3D:T,texImage2D:W,texImage3D:q,pixelStorei:_e,getParameter:me,updateUBOMapping:Ne,uniformBlockBinding:Oe,texStorage2D:te,texStorage3D:oe,texSubImage2D:g,texSubImage3D:F,compressedTexSubImage2D:j,compressedTexSubImage3D:$,scissor:se,viewport:ne,reset:qe}}function Wp(n,e,t,i,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Qe,h=new WeakMap,u=new Set;let c;const p=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(T,g){return M?new OffscreenCanvas(T,g):fc("canvas")}function f(T,g,F){let j=1;const $=pt(T);if(($.width>F||$.height>F)&&(j=F/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const te=Math.floor(j*$.width),oe=Math.floor(j*$.height);c===void 0&&(c=b(te,oe));const W=g?b(te,oe):c;return W.width=te,W.height=oe,W.getContext("2d").drawImage(T,0,0,te,oe),Ze("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+te+"x"+oe+")."),W}else return"data"in T&&Ze("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function m(T){return T.generateMipmaps}function E(T){n.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(T,g,F,j,$,te=!1){if(T!==null){if(n[T]!==void 0)return n[T];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let oe;j&&(oe=e.get("EXT_texture_norm16"),oe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=g;if(g===n.RED&&(F===n.FLOAT&&(W=n.R32F),F===n.HALF_FLOAT&&(W=n.R16F),F===n.UNSIGNED_BYTE&&(W=n.R8),F===n.UNSIGNED_SHORT&&oe&&(W=oe.R16_EXT),F===n.SHORT&&oe&&(W=oe.R16_SNORM_EXT)),g===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.R8UI),F===n.UNSIGNED_SHORT&&(W=n.R16UI),F===n.UNSIGNED_INT&&(W=n.R32UI),F===n.BYTE&&(W=n.R8I),F===n.SHORT&&(W=n.R16I),F===n.INT&&(W=n.R32I)),g===n.RG&&(F===n.FLOAT&&(W=n.RG32F),F===n.HALF_FLOAT&&(W=n.RG16F),F===n.UNSIGNED_BYTE&&(W=n.RG8),F===n.UNSIGNED_SHORT&&oe&&(W=oe.RG16_EXT),F===n.SHORT&&oe&&(W=oe.RG16_SNORM_EXT)),g===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RG8UI),F===n.UNSIGNED_SHORT&&(W=n.RG16UI),F===n.UNSIGNED_INT&&(W=n.RG32UI),F===n.BYTE&&(W=n.RG8I),F===n.SHORT&&(W=n.RG16I),F===n.INT&&(W=n.RG32I)),g===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RGB8UI),F===n.UNSIGNED_SHORT&&(W=n.RGB16UI),F===n.UNSIGNED_INT&&(W=n.RGB32UI),F===n.BYTE&&(W=n.RGB8I),F===n.SHORT&&(W=n.RGB16I),F===n.INT&&(W=n.RGB32I)),g===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),F===n.UNSIGNED_INT&&(W=n.RGBA32UI),F===n.BYTE&&(W=n.RGBA8I),F===n.SHORT&&(W=n.RGBA16I),F===n.INT&&(W=n.RGBA32I)),g===n.RGB&&(F===n.UNSIGNED_SHORT&&oe&&(W=oe.RGB16_EXT),F===n.SHORT&&oe&&(W=oe.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),g===n.RGBA){const q=te?co:dt.getTransfer($);F===n.FLOAT&&(W=n.RGBA32F),F===n.HALF_FLOAT&&(W=n.RGBA16F),F===n.UNSIGNED_BYTE&&(W=q===rt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&oe&&(W=oe.RGBA16_EXT),F===n.SHORT&&oe&&(W=oe.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function I(T,g){let F;return T?g===null||g===Yn||g===wi?F=n.DEPTH24_STENCIL8:g===Ln?F=n.DEPTH32F_STENCIL8:g===Wi&&(F=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Yn||g===wi?F=n.DEPTH_COMPONENT24:g===Ln?F=n.DEPTH_COMPONENT32F:g===Wi&&(F=n.DEPTH_COMPONENT16),F}function A(T,g){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Sn&&T.minFilter!==Dt?Math.log2(Math.max(g.width,g.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?g.mipmaps.length:1}function N(T){const g=T.target;g.removeEventListener("dispose",N),x(g),g.isVideoTexture&&h.delete(g),g.isHTMLTexture&&u.delete(g)}function _(T){const g=T.target;g.removeEventListener("dispose",_),R(g)}function x(T){const g=i.get(T);if(g.__webglInit===void 0)return;const F=T.source,j=p.get(F);if(j){const $=j[g.__cacheKey];$.usedTimes--,$.usedTimes===0&&C(T),Object.keys(j).length===0&&p.delete(F)}i.remove(T)}function C(T){const g=i.get(T);n.deleteTexture(g.__webglTexture);const F=T.source,j=p.get(F);delete j[g.__cacheKey],r.memory.textures--}function R(T){const g=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(g.__webglFramebuffer[j]))for(let $=0;$<g.__webglFramebuffer[j].length;$++)n.deleteFramebuffer(g.__webglFramebuffer[j][$]);else n.deleteFramebuffer(g.__webglFramebuffer[j]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[j])}else{if(Array.isArray(g.__webglFramebuffer))for(let j=0;j<g.__webglFramebuffer.length;j++)n.deleteFramebuffer(g.__webglFramebuffer[j]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let j=0;j<g.__webglColorRenderbuffer.length;j++)g.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[j]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const F=T.textures;for(let j=0,$=F.length;j<$;j++){const te=i.get(F[j]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),r.memory.textures--),i.remove(F[j])}i.remove(T)}let U=0;function X(){U=0}function V(){return U}function O(T){U=T}function B(){const T=U;return T>=a.maxTextures&&Ze("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures),U+=1,T}function G(T){const g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function K(T,g){const F=i.get(T);if(T.isVideoTexture&&at(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){const j=T.image;if(j===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(F,T,g);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+g)}function le(T,g){const F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Ce(F,T,g);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+g)}function xe(T,g){const F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Ce(F,T,g);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+g)}function Ie(T,g){const F=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&F.__version!==T.version){Pe(F,T,g);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+g)}const Se={[jn]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[Xr]:n.MIRRORED_REPEAT},De={[Sn]:n.NEAREST,[Yr]:n.NEAREST_MIPMAP_NEAREST,[Mi]:n.NEAREST_MIPMAP_LINEAR,[Dt]:n.LINEAR,[Fi]:n.LINEAR_MIPMAP_NEAREST,[an]:n.LINEAR_MIPMAP_LINEAR},$e={[Ul]:n.NEVER,[Ll]:n.ALWAYS,[Pl]:n.LESS,[za]:n.LEQUAL,[Nl]:n.EQUAL,[ka]:n.GEQUAL,[Dl]:n.GREATER,[Rl]:n.NOTEQUAL};function ke(T,g){if(g.type===Ln&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===Dt||g.magFilter===Fi||g.magFilter===Mi||g.magFilter===an||g.minFilter===Dt||g.minFilter===Fi||g.minFilter===Mi||g.minFilter===an)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Se[g.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Se[g.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Se[g.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,De[g.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,De[g.minFilter]),g.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,$e[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Sn||g.minFilter!==Mi&&g.minFilter!==an||g.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,a.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Z(T,g){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,g.addEventListener("dispose",N));const j=g.source;let $=p.get(j);$===void 0&&($={},p.set(j,$));const te=G(g);if(te!==T.__cacheKey){$[te]===void 0&&($[te]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,F=!0),$[te].usedTimes++;const oe=$[T.__cacheKey];oe!==void 0&&($[T.__cacheKey].usedTimes--,oe.usedTimes===0&&C(g)),T.__cacheKey=te,T.__webglTexture=$[te].texture}return F}function pe(T,g,F){return Math.floor(Math.floor(T/F)/g)}function ae(T,g,F,j){const te=T.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,g.width,g.height,F,j,g.data);else{te.sort((_e,se)=>_e.start-se.start);let oe=0;for(let _e=1;_e<te.length;_e++){const se=te[oe],ne=te[_e],Ne=se.start+se.count,Oe=pe(ne.start,g.width,4),qe=pe(se.start,g.width,4);ne.start<=Ne+1&&Oe===qe&&pe(ne.start+ne.count-1,g.width,4)===Oe?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++oe,te[oe]=ne)}te.length=oe+1;const W=t.getParameter(n.UNPACK_ROW_LENGTH),q=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,g.width);for(let _e=0,se=te.length;_e<se;_e++){const ne=te[_e],Ne=Math.floor(ne.start/4),Oe=Math.ceil(ne.count/4),qe=Ne%g.width,D=Math.floor(Ne/g.width),ie=Oe,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,qe,D,ie,Y,F,j,g.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,W),t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Ce(T,g,F){let j=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(j=n.TEXTURE_3D);const $=Z(T,g),te=g.source;t.bindTexture(j,T.__webglTexture,n.TEXTURE0+F);const oe=i.get(te);if(te.version!==oe.__version||$===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const Y=dt.getPrimaries(dt.workingColorSpace),ge=g.colorSpace===Hn?null:dt.getPrimaries(g.colorSpace),re=g.colorSpace===Hn||Y===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}t.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment);let q=f(g.image,!1,a.maxTextureSize);q=de(g,q);const me=s.convert(g.format,g.colorSpace),_e=s.convert(g.type);let se=w(g.internalFormat,me,_e,g.normalized,g.colorSpace,g.isVideoTexture);ke(j,g);let ne;const Ne=g.mipmaps,Oe=g.isVideoTexture!==!0,qe=oe.__version===void 0||$===!0,D=te.dataReady,ie=A(g,q);if(g.isDepthTexture)se=I(g.format===ni,g.type),qe&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,se,q.width,q.height):t.texImage2D(n.TEXTURE_2D,0,se,q.width,q.height,0,me,_e,null));else if(g.isDataTexture)if(Ne.length>0){Oe&&qe&&t.texStorage2D(n.TEXTURE_2D,ie,se,Ne[0].width,Ne[0].height);for(let Y=0,ge=Ne.length;Y<ge;Y++)ne=Ne[Y],Oe?D&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ne.width,ne.height,me,_e,ne.data):t.texImage2D(n.TEXTURE_2D,Y,se,ne.width,ne.height,0,me,_e,ne.data);g.generateMipmaps=!1}else Oe?(qe&&t.texStorage2D(n.TEXTURE_2D,ie,se,q.width,q.height),D&&ae(g,q,me,_e)):t.texImage2D(n.TEXTURE_2D,0,se,q.width,q.height,0,me,_e,q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Oe&&qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ie,se,Ne[0].width,Ne[0].height,q.depth);for(let Y=0,ge=Ne.length;Y<ge;Y++)if(ne=Ne[Y],g.format!==xn)if(me!==null)if(Oe){if(D)if(g.layerUpdates.size>0){const re=Ks(ne.width,ne.height,g.format,g.type);for(const Q of g.layerUpdates){const be=ne.data.subarray(Q*re/ne.data.BYTES_PER_ELEMENT,(Q+1)*re/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,Q,ne.width,ne.height,1,me,be)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ne.width,ne.height,q.depth,me,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,se,ne.width,ne.height,q.depth,0,ne.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ne.width,ne.height,q.depth,me,_e,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,se,ne.width,ne.height,q.depth,0,me,_e,ne.data)}else{Oe&&qe&&t.texStorage2D(n.TEXTURE_2D,ie,se,Ne[0].width,Ne[0].height);for(let Y=0,ge=Ne.length;Y<ge;Y++)ne=Ne[Y],g.format!==xn?me!==null?Oe?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ne.width,ne.height,me,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,se,ne.width,ne.height,0,ne.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?D&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ne.width,ne.height,me,_e,ne.data):t.texImage2D(n.TEXTURE_2D,Y,se,ne.width,ne.height,0,me,_e,ne.data)}else if(g.isDataArrayTexture)if(Oe){if(qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ie,se,q.width,q.height,q.depth),D)if(g.layerUpdates.size>0){const Y=Ks(q.width,q.height,g.format,g.type);for(const ge of g.layerUpdates){const re=q.data.subarray(ge*Y/q.data.BYTES_PER_ELEMENT,(ge+1)*Y/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,q.width,q.height,1,me,_e,re)}g.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,me,_e,q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,q.width,q.height,q.depth,0,me,_e,q.data);else if(g.isData3DTexture)Oe?(qe&&t.texStorage3D(n.TEXTURE_3D,ie,se,q.width,q.height,q.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,me,_e,q.data)):t.texImage3D(n.TEXTURE_3D,0,se,q.width,q.height,q.depth,0,me,_e,q.data);else if(g.isFramebufferTexture){if(qe)if(Oe)t.texStorage2D(n.TEXTURE_2D,ie,se,q.width,q.height);else{let Y=q.width,ge=q.height;for(let re=0;re<ie;re++)t.texImage2D(n.TEXTURE_2D,re,se,Y,ge,0,me,_e,null),Y>>=1,ge>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),q.parentNode!==Y){Y.appendChild(q),u.add(g),Y.onpaint=Le=>{const vt=Le.changedElements;for(const et of u)vt.includes(et.image)&&(et.needsUpdate=!0)},Y.requestPaint();return}const ge=0,re=n.RGBA,Q=n.RGBA,be=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,ge,re,Q,be,q),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Oe&&qe){const Y=pt(Ne[0]);t.texStorage2D(n.TEXTURE_2D,ie,se,Y.width,Y.height)}for(let Y=0,ge=Ne.length;Y<ge;Y++)ne=Ne[Y],Oe?D&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,me,_e,ne):t.texImage2D(n.TEXTURE_2D,Y,se,me,_e,ne);g.generateMipmaps=!1}else if(Oe){if(qe){const Y=pt(q);t.texStorage2D(n.TEXTURE_2D,ie,se,Y.width,Y.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,_e,q)}else t.texImage2D(n.TEXTURE_2D,0,se,me,_e,q);m(g)&&E(j),oe.__version=te.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function Pe(T,g,F){if(g.image.length!==6)return;const j=Z(T,g),$=g.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+F);const te=i.get($);if($.version!==te.__version||j===!0){t.activeTexture(n.TEXTURE0+F);const oe=dt.getPrimaries(dt.workingColorSpace),W=g.colorSpace===Hn?null:dt.getPrimaries(g.colorSpace),q=g.colorSpace===Hn||oe===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const me=g.isCompressedTexture||g.image[0].isCompressedTexture,_e=g.image[0]&&g.image[0].isDataTexture,se=[];for(let Q=0;Q<6;Q++)!me&&!_e?se[Q]=f(g.image[Q],!0,a.maxCubemapSize):se[Q]=_e?g.image[Q].image:g.image[Q],se[Q]=de(g,se[Q]);const ne=se[0],Ne=s.convert(g.format,g.colorSpace),Oe=s.convert(g.type),qe=w(g.internalFormat,Ne,Oe,g.normalized,g.colorSpace),D=g.isVideoTexture!==!0,ie=te.__version===void 0||j===!0,Y=$.dataReady;let ge=A(g,ne);ke(n.TEXTURE_CUBE_MAP,g);let re;if(me){D&&ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,qe,ne.width,ne.height);for(let Q=0;Q<6;Q++){re=se[Q].mipmaps;for(let be=0;be<re.length;be++){const Le=re[be];g.format!==xn?Ne!==null?D?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,Le.width,Le.height,Ne,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,qe,Le.width,Le.height,0,Le.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,0,0,Le.width,Le.height,Ne,Oe,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be,qe,Le.width,Le.height,0,Ne,Oe,Le.data)}}}else{if(re=g.mipmaps,D&&ie){re.length>0&&ge++;const Q=pt(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,qe,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(_e){D?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,se[Q].width,se[Q].height,Ne,Oe,se[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qe,se[Q].width,se[Q].height,0,Ne,Oe,se[Q].data);for(let be=0;be<re.length;be++){const vt=re[be].image[Q].image;D?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,vt.width,vt.height,Ne,Oe,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,qe,vt.width,vt.height,0,Ne,Oe,vt.data)}}else{D?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ne,Oe,se[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qe,Ne,Oe,se[Q]);for(let be=0;be<re.length;be++){const Le=re[be];D?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,0,0,Ne,Oe,Le.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,be+1,qe,Ne,Oe,Le.image[Q])}}}m(g)&&E(n.TEXTURE_CUBE_MAP),te.__version=$.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function Re(T,g,F,j,$,te){const oe=s.convert(F.format,F.colorSpace),W=s.convert(F.type),q=w(F.internalFormat,oe,W,F.normalized,F.colorSpace),me=i.get(g),_e=i.get(F);if(_e.__renderTarget=g,!me.__hasExternalTextures){const se=Math.max(1,g.width>>te),ne=Math.max(1,g.height>>te);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,te,q,se,ne,g.depth,0,oe,W,null):t.texImage2D($,te,q,se,ne,0,oe,W,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ve(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,$,_e.__webglTexture,0,At(g)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,$,_e.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(T,g,F){if(n.bindRenderbuffer(n.RENDERBUFFER,T),g.depthBuffer){const j=g.depthTexture,$=j&&j.isDepthTexture?j.type:null,te=I(g.stencilBuffer,$),oe=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ve(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(g),te,g.width,g.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(g),te,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,te,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,T)}else{const j=g.textures;for(let $=0;$<j.length;$++){const te=j[$],oe=s.convert(te.format,te.colorSpace),W=s.convert(te.type),q=w(te.internalFormat,oe,W,te.normalized,te.colorSpace);Ve(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(g),q,g.width,g.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(g),q,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,q,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(T,g,F){const j=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(g.depthTexture);if($.__renderTarget=g,(!$.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),j){if($.__webglInit===void 0&&($.__webglInit=!0,g.depthTexture.addEventListener("dispose",N)),$.__webglTexture===void 0){$.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ke(n.TEXTURE_CUBE_MAP,g.depthTexture);const me=s.convert(g.depthTexture.format),_e=s.convert(g.depthTexture.type);let se;g.depthTexture.format===oi?se=n.DEPTH_COMPONENT24:g.depthTexture.format===ni&&(se=n.DEPTH24_STENCIL8);for(let ne=0;ne<6;ne++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,se,g.width,g.height,0,me,_e,null)}}else K(g.depthTexture,0);const te=$.__webglTexture,oe=At(g),W=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,q=g.depthTexture.format===ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(g.depthTexture.format===oi)Ve(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,W,te,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,q,W,te,0);else if(g.depthTexture.format===ni)Ve(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,W,te,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,q,W,te,0);else throw new Error("Unknown depthTexture format")}function Je(T){const g=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),j){const $=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),g.__depthDisposeCallback=$}g.__boundDepthTexture=j}if(T.depthTexture&&!g.__autoAllocateDepthBuffer)if(F)for(let j=0;j<6;j++)He(g.__webglFramebuffer[j],T,j);else{const j=T.texture.mipmaps;j&&j.length>0?He(g.__webglFramebuffer[0],T,0):He(g.__webglFramebuffer,T,0)}else if(F){g.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[j]),g.__webglDepthbuffer[j]===void 0)g.__webglDepthbuffer[j]=n.createRenderbuffer(),ft(g.__webglDepthbuffer[j],T,!1);else{const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=g.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,te)}}else{const j=T.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),ft(g.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(T,g,F){const j=i.get(T);g!==void 0&&Re(j.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Je(T)}function Ge(T){const g=T.texture,F=i.get(T),j=i.get(g);T.addEventListener("dispose",_);const $=T.textures,te=T.isWebGLCubeRenderTarget===!0,oe=$.length>1;if(oe||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=g.version,r.memory.textures++),te){F.__webglFramebuffer=[];for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[W]=[];for(let q=0;q<g.mipmaps.length;q++)F.__webglFramebuffer[W][q]=n.createFramebuffer()}else F.__webglFramebuffer[W]=n.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let W=0;W<g.mipmaps.length;W++)F.__webglFramebuffer[W]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(oe)for(let W=0,q=$.length;W<q;W++){const me=i.get($[W]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),r.memory.textures++)}if(T.samples>0&&Ve(T)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let W=0;W<$.length;W++){const q=$[W];F.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[W]);const me=s.convert(q.format,q.colorSpace),_e=s.convert(q.type),se=w(q.internalFormat,me,_e,q.normalized,q.colorSpace,T.isXRRenderTarget===!0),ne=At(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,se,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,F.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ke(n.TEXTURE_CUBE_MAP,g);for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0)for(let q=0;q<g.mipmaps.length;q++)Re(F.__webglFramebuffer[W][q],T,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,q);else Re(F.__webglFramebuffer[W],T,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);m(g)&&E(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let W=0,q=$.length;W<q;W++){const me=$[W],_e=i.get(me);let se=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,_e.__webglTexture),ke(se,me),Re(F.__webglFramebuffer,T,me,n.COLOR_ATTACHMENT0+W,se,0),m(me)&&E(se)}t.unbindTexture()}else{let W=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(W=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,j.__webglTexture),ke(W,g),g.mipmaps&&g.mipmaps.length>0)for(let q=0;q<g.mipmaps.length;q++)Re(F.__webglFramebuffer[q],T,g,n.COLOR_ATTACHMENT0,W,q);else Re(F.__webglFramebuffer,T,g,n.COLOR_ATTACHMENT0,W,0);m(g)&&E(W),t.unbindTexture()}T.depthBuffer&&Je(T)}function bt(T){const g=T.textures;for(let F=0,j=g.length;F<j;F++){const $=g[F];if(m($)){const te=y(T),oe=i.get($).__webglTexture;t.bindTexture(te,oe),E(te),t.unbindTexture()}}}const ut=[],Ht=[];function P(T){if(T.samples>0){if(Ve(T)===!1){const g=T.textures,F=T.width,j=T.height;let $=n.COLOR_BUFFER_BIT;const te=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(T),W=g.length>1;if(W)for(let me=0;me<g.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);const q=T.texture.mipmaps;q&&q.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let me=0;me<g.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[me]);const _e=i.get(g[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,F,j,0,0,F,j,$,n.NEAREST),l===!0&&(ut.length=0,Ht.length=0,ut.push(n.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ut.push(te),Ht.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ht)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let me=0;me<g.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,oe.__webglColorRenderbuffer[me]);const _e=i.get(g[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const g=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function At(T){return Math.min(a.maxSamples,T.samples)}function Ve(T){const g=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function at(T){const g=r.render.frame;h.get(T)!==g&&(h.set(T,g),T.update())}function de(T,g){const F=T.colorSpace,j=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==on&&F!==Hn&&(dt.getTransfer(F)===rt?(j!==xn||$!==pn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",F)),g}function pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(d.width=T.naturalWidth||T.width,d.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(d.width=T.displayWidth,d.height=T.displayHeight):(d.width=T.width,d.height=T.height),d}this.allocateTextureUnit=B,this.resetTextureUnits=X,this.getTextureUnits=V,this.setTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=le,this.setTexture3D=xe,this.setTextureCube=Ie,this.rebindTextures=lt,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=P,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Xp(n,e){function t(i,a=Hn){let s;const r=dt.getTransfer(a);if(i===pn)return n.UNSIGNED_BYTE;if(i===Kr)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vl)return n.BYTE;if(i===Wl)return n.SHORT;if(i===Wi)return n.UNSIGNED_SHORT;if(i===Jr)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===Xl)return n.ALPHA;if(i===Yl)return n.RGB;if(i===xn)return n.RGBA;if(i===oi)return n.DEPTH_COMPONENT;if(i===ni)return n.DEPTH_STENCIL;if(i===jl)return n.RED;if(i===Zr)return n.RED_INTEGER;if(i===li)return n.RG;if(i===qr)return n.RG_INTEGER;if(i===jr)return n.RGBA_INTEGER;if(i===sa||i===ra||i===oa||i===la)if(r===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gs||i===vs||i===_s||i===Ms)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===gs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vs)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_s)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ms)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xs||i===Ss||i===Ts||i===Es||i===bs||i===ba||i===As)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===xs||i===Ss)return r===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ts)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Es)return s.COMPRESSED_R11_EAC;if(i===bs)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ba)return s.COMPRESSED_RG11_EAC;if(i===As)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ys||i===ws||i===Is||i===Cs||i===Rs||i===Ds||i===Ns||i===Ps||i===Ls||i===Us||i===Os||i===Fs||i===Bs||i===ks)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ys)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ws)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Is)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cs)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rs)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ds)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ns)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ps)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ls)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Us)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Os)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fs)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bs)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ks)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zs||i===Gs||i===Hs)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===zs)return r===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gs)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hs)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vs||i===Ws||i===Aa||i===Xs)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Vs)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ws)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xs)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Yp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jp=`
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

}`;class qp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new wt({vertexShader:Yp,fragmentShader:jp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new en(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zp extends cl{constructor(e,t){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,d=null,h=null,u=null,c=null,p=null,M=null;const b=typeof XRWebGLBinding<"u",f=new qp,m={},E=t.getContextAttributes();let y=null,w=null;const I=[],A=[],N=new Qe;let _=null;const x=new ii;x.viewport=new Et;const C=new ii;C.viewport=new Et;const R=[x,C],U=new dl;let X=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=I[Z];return pe===void 0&&(pe=new aa,I[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=I[Z];return pe===void 0&&(pe=new aa,I[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=I[Z];return pe===void 0&&(pe=new aa,I[Z]=pe),pe.getHandSpace()};function O(Z){const pe=A.indexOf(Z.inputSource);if(pe===-1)return;const ae=I[pe];ae!==void 0&&(ae.update(Z.inputSource,Z.frame,d||r),ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){a.removeEventListener("select",O),a.removeEventListener("selectstart",O),a.removeEventListener("selectend",O),a.removeEventListener("squeeze",O),a.removeEventListener("squeezestart",O),a.removeEventListener("squeezeend",O),a.removeEventListener("end",B),a.removeEventListener("inputsourceschange",G);for(let Z=0;Z<I.length;Z++){const pe=A[Z];pe!==null&&(A[Z]=null,I[Z].disconnect(pe))}X=null,V=null,f.reset();for(const Z in m)delete m[Z];e.setRenderTarget(y),p=null,c=null,u=null,a=null,w=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||r},this.setReferenceSpace=function(Z){d=Z},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(a,t)),u},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(y=e.getRenderTarget(),a.addEventListener("select",O),a.addEventListener("selectstart",O),a.addEventListener("selectend",O),a.addEventListener("squeeze",O),a.addEventListener("squeezestart",O),a.addEventListener("squeezeend",O),a.addEventListener("end",B),a.addEventListener("inputsourceschange",G),E.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(N),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ce=null,Pe=null;E.depth&&(Pe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=E.stencil?ni:oi,Ce=E.stencil?wi:Yn);const Re={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};u=this.getBinding(),c=u.createProjectionLayer(Re),a.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),w=new rn(c.textureWidth,c.textureHeight,{format:xn,type:pn,depthTexture:new ri(c.textureWidth,c.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const ae={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,ae),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new rn(p.framebufferWidth,p.framebufferHeight,{format:xn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),d=null,r=await a.requestReferenceSpace(o),ke.setContext(a),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function G(Z){for(let pe=0;pe<Z.removed.length;pe++){const ae=Z.removed[pe],Ce=A.indexOf(ae);Ce>=0&&(A[Ce]=null,I[Ce].disconnect(ae))}for(let pe=0;pe<Z.added.length;pe++){const ae=Z.added[pe];let Ce=A.indexOf(ae);if(Ce===-1){for(let Re=0;Re<I.length;Re++)if(Re>=A.length){A.push(ae),Ce=Re;break}else if(A[Re]===null){A[Re]=ae,Ce=Re;break}if(Ce===-1)break}const Pe=I[Ce];Pe&&Pe.connect(ae)}}const K=new J,le=new J;function xe(Z,pe,ae){K.setFromMatrixPosition(pe.matrixWorld),le.setFromMatrixPosition(ae.matrixWorld);const Ce=K.distanceTo(le),Pe=pe.projectionMatrix.elements,Re=ae.projectionMatrix.elements,ft=Pe[14]/(Pe[10]-1),He=Pe[14]/(Pe[10]+1),Je=(Pe[9]+1)/Pe[5],lt=(Pe[9]-1)/Pe[5],Ge=(Pe[8]-1)/Pe[0],bt=(Re[8]+1)/Re[0],ut=ft*Ge,Ht=ft*bt,P=Ce/(-Ge+bt),At=P*-Ge;if(pe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(At),Z.translateZ(P),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Pe[10]===-1)Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Ve=ft+P,at=He+P,de=ut-At,pt=Ht+(Ce-At),T=Je*He/at*Ve,g=lt*He/at*Ve;Z.projectionMatrix.makePerspective(de,pt,T,g,Ve,at),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Ie(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let pe=Z.near,ae=Z.far;f.texture!==null&&(f.depthNear>0&&(pe=f.depthNear),f.depthFar>0&&(ae=f.depthFar)),U.near=C.near=x.near=pe,U.far=C.far=x.far=ae,(X!==U.near||V!==U.far)&&(a.updateRenderState({depthNear:U.near,depthFar:U.far}),X=U.near,V=U.far),U.layers.mask=Z.layers.mask|6,x.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;const Ce=Z.parent,Pe=U.cameras;Ie(U,Ce);for(let Re=0;Re<Pe.length;Re++)Ie(Pe[Re],Ce);Pe.length===2?xe(U,x,C):U.projectionMatrix.copy(x.projectionMatrix),Se(Z,U,Ce)};function Se(Z,pe,ae){ae===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=fl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(c===null&&p===null))return l},this.setFoveation=function(Z){l=Z,c!==null&&(c.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(Z){return m[Z]};let De=null;function $e(Z,pe){if(h=pe.getViewerPose(d||r),M=pe,h!==null){const ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let Ce=!1;ae.length!==U.cameras.length&&(U.cameras.length=0,Ce=!0);for(let He=0;He<ae.length;He++){const Je=ae[He];let lt=null;if(p!==null)lt=p.getViewport(Je);else{const bt=u.getViewSubImage(c,Je);lt=bt.viewport,He===0&&(e.setRenderTargetTextures(w,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(w))}let Ge=R[He];Ge===void 0&&(Ge=new ii,Ge.layers.enable(He),Ge.viewport=new Et,R[He]=Ge),Ge.matrix.fromArray(Je.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Je.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(lt.x,lt.y,lt.width,lt.height),He===0&&(U.matrix.copy(Ge.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ce===!0&&U.cameras.push(Ge)}const Pe=a.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&b){u=i.getBinding();const He=u.getDepthInformation(ae[0]);He&&He.isValid&&He.texture&&f.init(He,a.renderState)}if(Pe&&Pe.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let He=0;He<ae.length;He++){const Je=ae[He].camera;if(Je){let lt=m[Je];lt||(lt=new $r,m[Je]=lt);const Ge=u.getCameraImage(Je);lt.sourceTexture=Ge}}}}for(let ae=0;ae<I.length;ae++){const Ce=A[ae],Pe=I[ae];Ce!==null&&Pe!==void 0&&Pe.update(Ce,pe,d||r)}De&&De(Z,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),M=null}const ke=new bo;ke.setAnimationLoop($e),this.setAnimationLoop=function(Z){De=Z},this.dispose=function(){}}}const Kp=new Bt,Do=new Xe;Do.set(-1,0,0,0,1,0,0,0,1);function Qp(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,to(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function a(f,m,E,y,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(f,m):m.isMeshLambertMaterial?(s(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(f,m),u(f,m)):m.isMeshPhongMaterial?(s(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(f,m),c(f,m),m.isMeshPhysicalMaterial&&p(f,m,w)):m.isMeshMatcapMaterial?(s(f,m),M(f,m)):m.isMeshDepthMaterial?s(f,m):m.isMeshDistanceMaterial?(s(f,m),b(f,m)):m.isMeshNormalMaterial?s(f,m):m.isLineBasicMaterial?(r(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,E,y):m.isSpriteMaterial?d(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Yt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Yt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const E=e.get(m),y=E.envMap,w=E.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(w)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Do),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function r(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,E,y){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*E,f.scale.value=y*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function d(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function c(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,E){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function M(f,m){m.matcap&&(f.matcap.value=m.matcap)}function b(f,m){const E=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function $p(n,e,t,i){let a={},s={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,y){const w=y.program;i.uniformBlockBinding(E,w)}function d(E,y){let w=a[E.id];w===void 0&&(M(E),w=h(E),a[E.id]=w,E.addEventListener("dispose",f));const I=y.program;i.updateUBOMapping(E,I);const A=e.render.frame;s[E.id]!==A&&(c(E),s[E.id]=A)}function h(E){const y=u();E.__bindingPointIndex=y;const w=n.createBuffer(),I=E.__size,A=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,w),w}function u(){for(let E=0;E<o;E++)if(r.indexOf(E)===-1)return r.push(E),E;return ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(E){const y=a[E.id],w=E.uniforms,I=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,N=w.length;A<N;A++){const _=Array.isArray(w[A])?w[A]:[w[A]];for(let x=0,C=_.length;x<C;x++){const R=_[x];if(p(R,A,x,I)===!0){const U=R.__offset,X=Array.isArray(R.value)?R.value:[R.value];let V=0;for(let O=0;O<X.length;O++){const B=X[O],G=b(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,U+V,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):ArrayBuffer.isView(B)?R.__data.set(new B.constructor(B.buffer,B.byteOffset,R.__data.length)):(B.toArray(R.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,y,w,I){const A=E.value,N=y+"_"+w;if(I[N]===void 0)return typeof A=="number"||typeof A=="boolean"?I[N]=A:ArrayBuffer.isView(A)?I[N]=A.slice():I[N]=A.clone(),!0;{const _=I[N];if(typeof A=="number"||typeof A=="boolean"){if(_!==A)return I[N]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(_.equals(A)===!1)return _.copy(A),!0}}return!1}function M(E){const y=E.uniforms;let w=0;const I=16;for(let N=0,_=y.length;N<_;N++){const x=Array.isArray(y[N])?y[N]:[y[N]];for(let C=0,R=x.length;C<R;C++){const U=x[C],X=Array.isArray(U.value)?U.value:[U.value];for(let V=0,O=X.length;V<O;V++){const B=X[V],G=b(B),K=w%I,le=K%G.boundary,xe=K+le;w+=le,xe!==0&&I-xe<G.storage&&(w+=I-xe),U.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=w,w+=G.storage}}}const A=w%I;return A>0&&(w+=I-A),E.__size=w,E.__cache={},this}function b(E){const y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(y.boundary=16,y.storage=E.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",E),y}function f(E){const y=E.target;y.removeEventListener("dispose",f);const w=r.indexOf(y.__bindingPointIndex);r.splice(w,1),n.deleteBuffer(a[y.id]),delete a[y.id],delete s[y.id]}function m(){for(const E in a)n.deleteBuffer(a[E]);r=[],a={},s={}}return{bind:l,update:d,dispose:m}}const Jp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let fn=null;function em(){return fn===null&&(fn=new Wr(Jp,16,16,li,On),fn.name="DFG_LUT",fn.minFilter=Dt,fn.magFilter=Dt,fn.wrapS=Vi,fn.wrapT=Vi,fn.generateMipmaps=!1,fn.needsUpdate=!0),fn}class tm{constructor(e={}){const{canvas:t=sl(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:c=!1,outputBufferType:p=pn}=e;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=r;const b=p,f=new Set([jr,qr,Zr]),m=new Set([pn,Yn,Wi,wi,Kr,Qr]),E=new Uint32Array(4),y=new Int32Array(4),w=new J;let I=null,A=null;const N=[],_=[];let x=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let R=!1,U=null;this._outputColorSpace=tn;let X=0,V=0,O=null,B=-1,G=null;const K=new Et,le=new Et;let xe=null;const Ie=new Ee(0);let Se=0,De=t.width,$e=t.height,ke=1,Z=null,pe=null;const ae=new Et(0,0,De,$e),Ce=new Et(0,0,De,$e);let Pe=!1;const Re=new Vr;let ft=!1,He=!1;const Je=new Bt,lt=new J,Ge=new Et,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function Ht(){return O===null?ke:1}let P=i;function At(v,L){return t.getContext(v,L)}try{const v={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rl}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Le,!1),P===null){const L="webgl2";if(P=At(L,v),P===null)throw At(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw ot("WebGLRenderer: "+v.message),v}let Ve,at,de,pt,T,g,F,j,$,te,oe,W,q,me,_e,se,ne,Ne,Oe,qe,D,ie,Y;function ge(){Ve=new eh(P),Ve.init(),D=new Xp(P,Ve),at=new Yu(P,Ve,e,D),de=new Vp(P,Ve),at.reversedDepthBuffer&&c&&de.buffers.depth.setReversed(!0),pt=new ih(P),T=new Cp,g=new Wp(P,Ve,de,T,at,D,pt),F=new Ju(C),j=new rd(P),ie=new Wu(P,j),$=new th(P,j,pt,ie),te=new sh(P,$,j,ie,pt),Ne=new ah(P,at,g),_e=new ju(T),oe=new Ip(C,F,Ve,at,ie,_e),W=new Qp(C,T),q=new Dp,me=new Fp(Ve),ne=new Vu(C,F,de,te,M,l),se=new Hp(C,te,at),Y=new $p(P,pt,at,de),Oe=new Xu(P,Ve,pt),qe=new nh(P,Ve,pt),pt.programs=oe.programs,C.capabilities=at,C.extensions=Ve,C.properties=T,C.renderLists=q,C.shadowMap=se,C.state=de,C.info=pt}ge(),b!==pn&&(x=new oh(b,t.width,t.height,a,s));const re=new Zp(C,P);this.xr=re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const v=Ve.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=Ve.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ke},this.setPixelRatio=function(v){v!==void 0&&(ke=v,this.setSize(De,$e,!1))},this.getSize=function(v){return v.set(De,$e)},this.setSize=function(v,L,H=!0){if(re.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}De=v,$e=L,t.width=Math.floor(v*ke),t.height=Math.floor(L*ke),H===!0&&(t.style.width=v+"px",t.style.height=L+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(De*ke,$e*ke).floor()},this.setDrawingBufferSize=function(v,L,H){De=v,$e=L,ke=H,t.width=Math.floor(v*H),t.height=Math.floor(L*H),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(b===pn){ot("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){Ze("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(K)},this.getViewport=function(v){return v.copy(ae)},this.setViewport=function(v,L,H,k){v.isVector4?ae.set(v.x,v.y,v.z,v.w):ae.set(v,L,H,k),de.viewport(K.copy(ae).multiplyScalar(ke).round())},this.getScissor=function(v){return v.copy(Ce)},this.setScissor=function(v,L,H,k){v.isVector4?Ce.set(v.x,v.y,v.z,v.w):Ce.set(v,L,H,k),de.scissor(le.copy(Ce).multiplyScalar(ke).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(v){de.setScissorTest(Pe=v)},this.setOpaqueSort=function(v){Z=v},this.setTransparentSort=function(v){pe=v},this.getClearColor=function(v){return v.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,H=!0){let k=0;if(v){let z=!1;if(O!==null){const he=O.texture.format;z=f.has(he)}if(z){const he=O.texture.type,Me=m.has(he),ue=ne.getClearColor(),Te=ne.getClearAlpha(),Ae=ue.r,Ue=ue.g,Be=ue.b;Me?(E[0]=Ae,E[1]=Ue,E[2]=Be,E[3]=Te,P.clearBufferuiv(P.COLOR,0,E)):(y[0]=Ae,y[1]=Ue,y[2]=Be,y[3]=Te,P.clearBufferiv(P.COLOR,0,y))}else k|=P.COLOR_BUFFER_BIT}L&&(k|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(k|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&P.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ne.dispose(),q.dispose(),me.dispose(),T.dispose(),F.dispose(),te.dispose(),ie.dispose(),Y.dispose(),oe.dispose(),re.dispose(),re.removeEventListener("sessionstart",as),re.removeEventListener("sessionend",ss),Bn.stop()};function Q(v){v.preventDefault(),us("WebGLRenderer: Context Lost."),R=!0}function be(){us("WebGLRenderer: Context Restored."),R=!1;const v=pt.autoReset,L=se.enabled,H=se.autoUpdate,k=se.needsUpdate,z=se.type;ge(),pt.autoReset=v,se.enabled=L,se.autoUpdate=H,se.needsUpdate=k,se.type=z}function Le(v){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function vt(v){const L=v.target;L.removeEventListener("dispose",vt),et(L)}function et(v){_n(v),T.remove(v)}function _n(v){const L=T.get(v).programs;L!==void 0&&(L.forEach(function(H){oe.releaseProgram(H)}),v.isShaderMaterial&&oe.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,H,k,z,he){L===null&&(L=bt);const Me=z.isMesh&&z.matrixWorld.determinant()<0,ue=Jo(v,L,H,k,z);de.setMaterial(k,Me);let Te=H.index,Ae=1;if(k.wireframe===!0){if(Te=$.getWireframeAttribute(H),Te===void 0)return;Ae=2}const Ue=H.drawRange,Be=H.attributes.position;let ye=Ue.start*Ae,tt=(Ue.start+Ue.count)*Ae;he!==null&&(ye=Math.max(ye,he.start*Ae),tt=Math.min(tt,(he.start+he.count)*Ae)),Te!==null?(ye=Math.max(ye,0),tt=Math.min(tt,Te.count)):Be!=null&&(ye=Math.max(ye,0),tt=Math.min(tt,Be.count));const _t=tt-ye;if(_t<0||_t===1/0)return;ie.setup(z,k,ue,H,Te);let mt,nt=Oe;if(Te!==null&&(mt=j.get(Te),nt=qe,nt.setIndex(mt)),z.isMesh)k.wireframe===!0?(de.setLineWidth(k.wireframeLinewidth*Ht()),nt.setMode(P.LINES)):nt.setMode(P.TRIANGLES);else if(z.isLine){let Lt=k.linewidth;Lt===void 0&&(Lt=1),de.setLineWidth(Lt*Ht()),z.isLineSegments?nt.setMode(P.LINES):z.isLineLoop?nt.setMode(P.LINE_LOOP):nt.setMode(P.LINE_STRIP)}else z.isPoints?nt.setMode(P.POINTS):z.isSprite&&nt.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))nt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Lt=z._multiDrawStarts,ve=z._multiDrawCounts,Vt=z._multiDrawCount,Ye=Te?j.get(Te).bytesPerElement:1,jt=T.get(k).currentProgram.getUniforms();for(let dn=0;dn<Vt;dn++)jt.setValue(P,"_gl_DrawID",dn),nt.render(Lt[dn]/Ye,ve[dn])}else if(z.isInstancedMesh)nt.renderInstances(ye,_t,z.count);else if(H.isInstancedBufferGeometry){const Lt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ve=Math.min(H.instanceCount,Lt);nt.renderInstances(ye,_t,ve)}else nt.render(ye,_t)};function cn(v,L,H){v.transparent===!0&&v.side===Kt&&v.forceSinglePass===!1?(v.side=Yt,v.needsUpdate=!0,Pi(v,L,H),v.side=Qt,v.needsUpdate=!0,Pi(v,L,H),v.side=Kt):Pi(v,L,H)}this.compile=function(v,L,H=null){H===null&&(H=v),A=me.get(H),A.init(L),_.push(A),H.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),v!==H&&v.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights();const k=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const he=z.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){const ue=he[Me];cn(ue,H,z),k.add(ue)}else cn(he,H,z),k.add(he)}),A=_.pop(),k},this.compileAsync=function(v,L,H=null){const k=this.compile(v,L,H);return new Promise(z=>{function he(){if(k.forEach(function(Me){T.get(Me).currentProgram.isReady()&&k.delete(Me)}),k.size===0){z(v);return}setTimeout(he,10)}Ve.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let na=null;function Qo(v){na&&na(v)}function as(){Bn.stop()}function ss(){Bn.start()}const Bn=new bo;Bn.setAnimationLoop(Qo),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(v){na=v,re.setAnimationLoop(v),v===null?Bn.stop():Bn.start()},re.addEventListener("sessionstart",as),re.addEventListener("sessionend",ss),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(v,L);const H=re.enabled===!0&&re.isPresenting===!0,k=x!==null&&(O===null||H)&&x.begin(C,O);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,L,O),A=me.get(v,_.length),A.init(L),A.state.textureUnits=g.getTextureUnits(),_.push(A),Je.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Re.setFromProjectionMatrix(Je,hs,L.reversedDepth),He=this.localClippingEnabled,ft=_e.init(this.clippingPlanes,He),I=q.get(v,N.length),I.init(),N.push(I),re.enabled===!0&&re.isPresenting===!0){const Me=C.xr.getDepthSensingMesh();Me!==null&&ia(Me,L,-1/0,C.sortObjects)}ia(v,L,0,C.sortObjects),I.finish(),C.sortObjects===!0&&I.sort(Z,pe),ut=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ut&&ne.addToRenderList(I,v),this.info.render.frame++,ft===!0&&_e.beginShadows();const z=A.state.shadowsArray;if(se.render(z,v,L),ft===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(k&&x.hasRenderPass())===!1){const Me=I.opaque,ue=I.transmissive;if(A.setupLights(),L.isArrayCamera){const Te=L.cameras;if(ue.length>0)for(let Ae=0,Ue=Te.length;Ae<Ue;Ae++){const Be=Te[Ae];os(Me,ue,v,Be)}ut&&ne.render(v);for(let Ae=0,Ue=Te.length;Ae<Ue;Ae++){const Be=Te[Ae];rs(I,v,Be,Be.viewport)}}else ue.length>0&&os(Me,ue,v,L),ut&&ne.render(v),rs(I,v,L)}O!==null&&V===0&&(g.updateMultisampleRenderTarget(O),g.updateRenderTargetMipmap(O)),k&&x.end(C),v.isScene===!0&&v.onAfterRender(C,v,L),ie.resetDefaultState(),B=-1,G=null,_.pop(),_.length>0?(A=_[_.length-1],g.setTextureUnits(A.state.textureUnits),ft===!0&&_e.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,N.pop(),N.length>0?I=N[N.length-1]:I=null,U!==null&&U.renderEnd()};function ia(v,L,H,k){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLightProbeGrid)A.pushLightProbeGrid(v);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Re.intersectsSprite(v)){k&&Ge.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Je);const Me=te.update(v),ue=v.material;ue.visible&&I.push(v,Me,ue,H,Ge.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Re.intersectsObject(v))){const Me=te.update(v),ue=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ge.copy(v.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ge.copy(Me.boundingSphere.center)),Ge.applyMatrix4(v.matrixWorld).applyMatrix4(Je)),Array.isArray(ue)){const Te=Me.groups;for(let Ae=0,Ue=Te.length;Ae<Ue;Ae++){const Be=Te[Ae],ye=ue[Be.materialIndex];ye&&ye.visible&&I.push(v,Me,ye,H,Ge.z,Be)}}else ue.visible&&I.push(v,Me,ue,H,Ge.z,null)}}const he=v.children;for(let Me=0,ue=he.length;Me<ue;Me++)ia(he[Me],L,H,k)}function rs(v,L,H,k){const{opaque:z,transmissive:he,transparent:Me}=v;A.setupLightsView(H),ft===!0&&_e.setGlobalState(C.clippingPlanes,H),k&&de.viewport(K.copy(k)),z.length>0&&Ni(z,L,H),he.length>0&&Ni(he,L,H),Me.length>0&&Ni(Me,L,H),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function os(v,L,H,k){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){const ye=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new rn(1,1,{generateMipmaps:!0,type:ye?On:pn,minFilter:an,samples:Math.max(4,at.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const he=A.state.transmissionRenderTarget[k.id],Me=k.viewport||K;he.setSize(Me.z*C.transmissionResolutionScale,Me.w*C.transmissionResolutionScale);const ue=C.getRenderTarget(),Te=C.getActiveCubeFace(),Ae=C.getActiveMipmapLevel();C.setRenderTarget(he),C.getClearColor(Ie),Se=C.getClearAlpha(),Se<1&&C.setClearColor(16777215,.5),C.clear(),ut&&ne.render(H);const Ue=C.toneMapping;C.toneMapping=mn;const Be=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),ft===!0&&_e.setGlobalState(C.clippingPlanes,k),Ni(v,H,k),g.updateMultisampleRenderTarget(he),g.updateRenderTargetMipmap(he),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let tt=0,_t=L.length;tt<_t;tt++){const mt=L[tt],{object:nt,geometry:Lt,material:ve,group:Vt}=mt;if(ve.side===Kt&&nt.layers.test(k.layers)){const Ye=ve.side;ve.side=Yt,ve.needsUpdate=!0,ls(nt,H,k,Lt,ve,Vt),ve.side=Ye,ve.needsUpdate=!0,ye=!0}}ye===!0&&(g.updateMultisampleRenderTarget(he),g.updateRenderTargetMipmap(he))}C.setRenderTarget(ue,Te,Ae),C.setClearColor(Ie,Se),Be!==void 0&&(k.viewport=Be),C.toneMapping=Ue}function Ni(v,L,H){const k=L.isScene===!0?L.overrideMaterial:null;for(let z=0,he=v.length;z<he;z++){const Me=v[z],{object:ue,geometry:Te,group:Ae}=Me;let Ue=Me.material;Ue.allowOverride===!0&&k!==null&&(Ue=k),ue.layers.test(H.layers)&&ls(ue,L,H,Te,Ue,Ae)}}function ls(v,L,H,k,z,he){v.onBeforeRender(C,L,H,k,z,he),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(C,L,H,k,v,he),z.transparent===!0&&z.side===Kt&&z.forceSinglePass===!1?(z.side=Yt,z.needsUpdate=!0,C.renderBufferDirect(H,L,k,z,v,he),z.side=Qt,z.needsUpdate=!0,C.renderBufferDirect(H,L,k,z,v,he),z.side=Kt):C.renderBufferDirect(H,L,k,z,v,he),v.onAfterRender(C,L,H,k,z,he)}function Pi(v,L,H){L.isScene!==!0&&(L=bt);const k=T.get(v),z=A.state.lights,he=A.state.shadowsArray,Me=z.state.version,ue=oe.getParameters(v,z.state,he,L,H,A.state.lightProbeGridArray),Te=oe.getProgramCacheKey(ue);let Ae=k.programs;k.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;const Ue=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;k.envMap=F.get(v.envMap||k.environment,Ue),k.envMapRotation=k.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Ae===void 0&&(v.addEventListener("dispose",vt),Ae=new Map,k.programs=Ae);let Be=Ae.get(Te);if(Be!==void 0){if(k.currentProgram===Be&&k.lightsStateVersion===Me)return ds(v,ue),Be}else ue.uniforms=oe.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,H,ue),v.onBeforeCompile(ue,C),Be=oe.acquireProgram(ue,Te),Ae.set(Te,Be),k.uniforms=ue.uniforms;const ye=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(ye.clippingPlanes=_e.uniform),ds(v,ue),k.needsLights=tl(v),k.lightsStateVersion=Me,k.needsLights&&(ye.ambientLightColor.value=z.state.ambient,ye.lightProbe.value=z.state.probe,ye.directionalLights.value=z.state.directional,ye.directionalLightShadows.value=z.state.directionalShadow,ye.spotLights.value=z.state.spot,ye.spotLightShadows.value=z.state.spotShadow,ye.rectAreaLights.value=z.state.rectArea,ye.ltc_1.value=z.state.rectAreaLTC1,ye.ltc_2.value=z.state.rectAreaLTC2,ye.pointLights.value=z.state.point,ye.pointLightShadows.value=z.state.pointShadow,ye.hemisphereLights.value=z.state.hemi,ye.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ye.spotLightMatrix.value=z.state.spotLightMatrix,ye.spotLightMap.value=z.state.spotLightMap,ye.pointShadowMatrix.value=z.state.pointShadowMatrix),k.lightProbeGrid=A.state.lightProbeGridArray.length>0,k.currentProgram=Be,k.uniformsList=null,Be}function cs(v){if(v.uniformsList===null){const L=v.currentProgram.getUniforms();v.uniformsList=zi.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function ds(v,L){const H=T.get(v);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function $o(v,L){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;w.setFromMatrixPosition(L.matrixWorld);for(let H=0,k=v.length;H<k;H++){const z=v[H];if(z.texture!==null&&z.boundingBox.containsPoint(w))return z}return null}function Jo(v,L,H,k,z){L.isScene!==!0&&(L=bt),g.resetTextureUnits();const he=L.fog,Me=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,ue=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:dt.workingColorSpace,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ae=F.get(k.envMap||Me,Te),Ue=k.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Be=!!H.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),ye=!!H.morphAttributes.position,tt=!!H.morphAttributes.normal,_t=!!H.morphAttributes.color;let mt=mn;k.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(mt=C.toneMapping);const nt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Lt=nt!==void 0?nt.length:0,ve=T.get(k),Vt=A.state.lights;if(ft===!0&&(He===!0||v!==G)){const st=v===G&&k.id===B;_e.setState(k,v,st)}let Ye=!1;k.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==Vt.state.version||ve.outputColorSpace!==ue||z.isBatchedMesh&&ve.batching===!1||!z.isBatchedMesh&&ve.batching===!0||z.isBatchedMesh&&ve.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&ve.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&ve.instancing===!1||!z.isInstancedMesh&&ve.instancing===!0||z.isSkinnedMesh&&ve.skinning===!1||!z.isSkinnedMesh&&ve.skinning===!0||z.isInstancedMesh&&ve.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ve.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ve.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ve.instancingMorph===!1&&z.morphTexture!==null||ve.envMap!==Ae||k.fog===!0&&ve.fog!==he||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==_e.numPlanes||ve.numIntersection!==_e.numIntersection)||ve.vertexAlphas!==Ue||ve.vertexTangents!==Be||ve.morphTargets!==ye||ve.morphNormals!==tt||ve.morphColors!==_t||ve.toneMapping!==mt||ve.morphTargetsCount!==Lt||!!ve.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,ve.__version=k.version);let jt=ve.currentProgram;Ye===!0&&(jt=Pi(k,L,z),U&&k.isNodeMaterial&&U.onUpdateProgram(k,jt,ve));let dn=!1,yn=!1,$n=!1;const it=jt.getUniforms(),Mt=ve.uniforms;if(de.useProgram(jt.program)&&(dn=!0,yn=!0,$n=!0),k.id!==B&&(B=k.id,yn=!0),ve.needsLights){const st=$o(A.state.lightProbeGridArray,z);ve.lightProbeGrid!==st&&(ve.lightProbeGrid=st,yn=!0)}if(dn||G!==v){de.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),it.setValue(P,"projectionMatrix",v.projectionMatrix),it.setValue(P,"viewMatrix",v.matrixWorldInverse);const In=it.map.cameraPosition;In!==void 0&&In.setValue(P,lt.setFromMatrixPosition(v.matrixWorld)),at.logarithmicDepthBuffer&&it.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&it.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),G!==v&&(G=v,yn=!0,$n=!0)}if(ve.needsLights&&(Vt.state.directionalShadowMap.length>0&&it.setValue(P,"directionalShadowMap",Vt.state.directionalShadowMap,g),Vt.state.spotShadowMap.length>0&&it.setValue(P,"spotShadowMap",Vt.state.spotShadowMap,g),Vt.state.pointShadowMap.length>0&&it.setValue(P,"pointShadowMap",Vt.state.pointShadowMap,g)),z.isSkinnedMesh){it.setOptional(P,z,"bindMatrix"),it.setOptional(P,z,"bindMatrixInverse");const st=z.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),it.setValue(P,"boneTexture",st.boneTexture,g))}z.isBatchedMesh&&(it.setOptional(P,z,"batchingTexture"),it.setValue(P,"batchingTexture",z._matricesTexture,g),it.setOptional(P,z,"batchingIdTexture"),it.setValue(P,"batchingIdTexture",z._indirectTexture,g),it.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&it.setValue(P,"batchingColorTexture",z._colorsTexture,g));const wn=H.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Ne.update(z,H,jt),(yn||ve.receiveShadow!==z.receiveShadow)&&(ve.receiveShadow=z.receiveShadow,it.setValue(P,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(Mt.envMapIntensity.value=L.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=em()),yn){if(it.setValue(P,"toneMappingExposure",C.toneMappingExposure),ve.needsLights&&el(Mt,$n),he&&k.fog===!0&&W.refreshFogUniforms(Mt,he),W.refreshMaterialUniforms(Mt,k,ke,$e,A.state.transmissionRenderTarget[v.id]),ve.needsLights&&ve.lightProbeGrid){const st=ve.lightProbeGrid;Mt.probesSH.value=st.texture,Mt.probesMin.value.copy(st.boundingBox.min),Mt.probesMax.value.copy(st.boundingBox.max),Mt.probesResolution.value.copy(st.resolution)}zi.upload(P,cs(ve),Mt,g)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(zi.upload(P,cs(ve),Mt,g),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&it.setValue(P,"center",z.center),it.setValue(P,"modelViewMatrix",z.modelViewMatrix),it.setValue(P,"normalMatrix",z.normalMatrix),it.setValue(P,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){const st=k.uniformsGroups;for(let In=0,Jn=st.length;In<Jn;In++){const fs=st[In];Y.update(fs,jt),Y.bind(fs,jt)}}return jt}function el(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function tl(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(v,L,H){const k=T.get(v);k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),T.get(v.texture).__webglTexture=L,T.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:H,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){const H=T.get(v);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0};const nl=P.createFramebuffer();this.setRenderTarget=function(v,L=0,H=0){O=v,X=L,V=H;let k=null,z=!1,he=!1;if(v){const ue=T.get(v);if(ue.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(P.FRAMEBUFFER,ue.__webglFramebuffer),K.copy(v.viewport),le.copy(v.scissor),xe=v.scissorTest,de.viewport(K),de.scissor(le),de.setScissorTest(xe),B=-1;return}else if(ue.__webglFramebuffer===void 0)g.setupRenderTarget(v);else if(ue.__hasExternalTextures)g.rebindTextures(v,T.get(v.texture).__webglTexture,T.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Ue=v.depthTexture;if(ue.__boundDepthTexture!==Ue){if(Ue!==null&&T.has(Ue)&&(v.width!==Ue.image.width||v.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(v)}}const Te=v.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(he=!0);const Ae=T.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ae[L])?k=Ae[L][H]:k=Ae[L],z=!0):v.samples>0&&g.useMultisampledRTT(v)===!1?k=T.get(v).__webglMultisampledFramebuffer:Array.isArray(Ae)?k=Ae[H]:k=Ae,K.copy(v.viewport),le.copy(v.scissor),xe=v.scissorTest}else K.copy(ae).multiplyScalar(ke).floor(),le.copy(Ce).multiplyScalar(ke).floor(),xe=Pe;if(H!==0&&(k=nl),de.bindFramebuffer(P.FRAMEBUFFER,k)&&de.drawBuffers(v,k),de.viewport(K),de.scissor(le),de.setScissorTest(xe),z){const ue=T.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,H)}else if(he){const ue=L;for(let Te=0;Te<v.textures.length;Te++){const Ae=T.get(v.textures[Te]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Te,Ae.__webglTexture,H,ue)}}else if(v!==null&&H!==0){const ue=T.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ue.__webglTexture,H)}B=-1},this.readRenderTargetPixels=function(v,L,H,k,z,he,Me,ue=0){if(!(v&&v.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=T.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){de.bindFramebuffer(P.FRAMEBUFFER,Te);try{const Ae=v.textures[ue],Ue=Ae.format,Be=Ae.type;if(v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ue),!at.textureFormatReadable(Ue)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Be)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-k&&H>=0&&H<=v.height-z&&P.readPixels(L,H,k,z,D.convert(Ue),D.convert(Be),he)}finally{const Ae=O!==null?T.get(O).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(v,L,H,k,z,he,Me,ue=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=T.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te)if(L>=0&&L<=v.width-k&&H>=0&&H<=v.height-z){de.bindFramebuffer(P.FRAMEBUFFER,Te);const Ae=v.textures[ue],Ue=Ae.format,Be=Ae.type;if(v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ue),!at.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ye),P.bufferData(P.PIXEL_PACK_BUFFER,he.byteLength,P.STREAM_READ),P.readPixels(L,H,k,z,D.convert(Ue),D.convert(Be),0);const tt=O!==null?T.get(O).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,tt);const _t=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ol(P,_t,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ye),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,he),P.deleteBuffer(ye),P.deleteSync(_t),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,H=0){const k=Math.pow(2,-H),z=Math.floor(v.image.width*k),he=Math.floor(v.image.height*k),Me=L!==null?L.x:0,ue=L!==null?L.y:0;g.setTexture2D(v,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,Me,ue,z,he),de.unbindTexture()};const il=P.createFramebuffer(),al=P.createFramebuffer();this.copyTextureToTexture=function(v,L,H=null,k=null,z=0,he=0){let Me,ue,Te,Ae,Ue,Be,ye,tt,_t;const mt=v.isCompressedTexture?v.mipmaps[he]:v.image;if(H!==null)Me=H.max.x-H.min.x,ue=H.max.y-H.min.y,Te=H.isBox3?H.max.z-H.min.z:1,Ae=H.min.x,Ue=H.min.y,Be=H.isBox3?H.min.z:0;else{const Mt=Math.pow(2,-z);Me=Math.floor(mt.width*Mt),ue=Math.floor(mt.height*Mt),v.isDataArrayTexture?Te=mt.depth:v.isData3DTexture?Te=Math.floor(mt.depth*Mt):Te=1,Ae=0,Ue=0,Be=0}k!==null?(ye=k.x,tt=k.y,_t=k.z):(ye=0,tt=0,_t=0);const nt=D.convert(L.format),Lt=D.convert(L.type);let ve;L.isData3DTexture?(g.setTexture3D(L,0),ve=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(g.setTexture2DArray(L,0),ve=P.TEXTURE_2D_ARRAY):(g.setTexture2D(L,0),ve=P.TEXTURE_2D),de.activeTexture(P.TEXTURE0),de.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),de.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),de.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);const Vt=de.getParameter(P.UNPACK_ROW_LENGTH),Ye=de.getParameter(P.UNPACK_IMAGE_HEIGHT),jt=de.getParameter(P.UNPACK_SKIP_PIXELS),dn=de.getParameter(P.UNPACK_SKIP_ROWS),yn=de.getParameter(P.UNPACK_SKIP_IMAGES);de.pixelStorei(P.UNPACK_ROW_LENGTH,mt.width),de.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt.height),de.pixelStorei(P.UNPACK_SKIP_PIXELS,Ae),de.pixelStorei(P.UNPACK_SKIP_ROWS,Ue),de.pixelStorei(P.UNPACK_SKIP_IMAGES,Be);const $n=v.isDataArrayTexture||v.isData3DTexture,it=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){const Mt=T.get(v),wn=T.get(L),st=T.get(Mt.__renderTarget),In=T.get(wn.__renderTarget);de.bindFramebuffer(P.READ_FRAMEBUFFER,st.__webglFramebuffer),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let Jn=0;Jn<Te;Jn++)$n&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,T.get(v).__webglTexture,z,Be+Jn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,T.get(L).__webglTexture,he,_t+Jn)),P.blitFramebuffer(Ae,Ue,Me,ue,ye,tt,Me,ue,P.DEPTH_BUFFER_BIT,P.NEAREST);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||T.has(v)){const Mt=T.get(v),wn=T.get(L);de.bindFramebuffer(P.READ_FRAMEBUFFER,il),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,al);for(let st=0;st<Te;st++)$n?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.__webglTexture,z,Be+st):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mt.__webglTexture,z),it?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wn.__webglTexture,he,_t+st):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wn.__webglTexture,he),z!==0?P.blitFramebuffer(Ae,Ue,Me,ue,ye,tt,Me,ue,P.COLOR_BUFFER_BIT,P.NEAREST):it?P.copyTexSubImage3D(ve,he,ye,tt,_t+st,Ae,Ue,Me,ue):P.copyTexSubImage2D(ve,he,ye,tt,Ae,Ue,Me,ue);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else it?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(ve,he,ye,tt,_t,Me,ue,Te,nt,Lt,mt.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(ve,he,ye,tt,_t,Me,ue,Te,nt,mt.data):P.texSubImage3D(ve,he,ye,tt,_t,Me,ue,Te,nt,Lt,mt):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,he,ye,tt,Me,ue,nt,Lt,mt.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,he,ye,tt,mt.width,mt.height,nt,mt.data):P.texSubImage2D(P.TEXTURE_2D,he,ye,tt,Me,ue,nt,Lt,mt);de.pixelStorei(P.UNPACK_ROW_LENGTH,Vt),de.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ye),de.pixelStorei(P.UNPACK_SKIP_PIXELS,jt),de.pixelStorei(P.UNPACK_SKIP_ROWS,dn),de.pixelStorei(P.UNPACK_SKIP_IMAGES,yn),he===0&&L.generateMipmaps&&P.generateMipmap(ve),de.unbindTexture()},this.initRenderTarget=function(v){T.get(v).__webglFramebuffer===void 0&&g.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?g.setTextureCube(v,0):v.isData3DTexture?g.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?g.setTexture2DArray(v,0):g.setTexture2D(v,0),de.unbindTexture()},this.resetState=function(){X=0,V=0,O=null,de.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const nm={wastescape:{year:["2025 至今","2025〜現在"],category:["硕士论文项目","修士研究"],caption:["用 Unity 独立开发的挖掘类 Roguelite 游戏。","Unity で個人開発中の採掘ローグライト。"],summary:["我正在用 Unity 6.5 独立开发一款 2D 挖掘类 Roguelite 游戏。","Unity 6.5 で 2D 採掘ローグライトを一人で開発しています。"],detail:["我设计了可复现的地形生成器、网格移动系统和危险物之间的连锁反应，还为玩家挖出的文物做了档案库。","同じ条件で同じ地形を生成する仕組み、マス単位の移動、危険物の連鎖反応を実装しました。発掘した遺物を収める図鑑も作りました。"],imageAlt:["挖掘界面中的状态条、工具栏、背包和回收选项","採掘画面のステータスバー、道具、リュックと回収パネル"],tags:[["Unity","C#","程序化生成","HUD 设计"],["Unity","C#","自動生成","HUD デザイン"]],links:[["在浏览器中试玩（itch.io）","ブラウザで遊ぶ（itch.io）"]],gallery:[["野外仪表 · HUD","フィールド計器・HUD"],["背包","リュック"],["机器人系统 · HUD","ロボット OS・HUD"],["展览封面","展示用カバー"]]},"beaver-world":{year:["2026 至今","2026〜現在"],category:["UBC Okanagan · 勤工助学","UBC Okanagan・学内就労"],caption:["一款讲述奥肯那根河狸与水资源保护的 3D 游戏。","オカナガンのビーバーと水資源保全を描く 3D ゲーム。"],summary:["我在这款关注奥肯那根地区河狸与水资源保护的 3D 教育游戏中担任技术美术和开发者。","オカナガン地方のビーバーと水資源保全を扱う 3D 教育ゲームに、テクニカルアーティスト兼開発者として参加しました。"],detail:["我制作了一套植被生成工具，按各场景的生态规则，在五个面积各为 4 平方公里的场景中生成树木、灌木和草地。优化后，每帧的三角形数量从 2.55 亿降至约 4000 万，纹理内存从 3.5 GB 降至 1.7 GB。我还制作了山火和灾后植被恢复效果，并设计了主菜单及其实时 3D 背景。","各シーンの生態条件に合わせ、樹木や低木、草を自動配置するツールを開発しました。対象は各 4 km² の 5 シーンです。1 フレームの三角形数を 2 億 5500 万から約 4000 万に、テクスチャメモリを 3.5 GB から 1.7 GB に削減しました。山火事と植生の回復を表現し、メインメニューとリアルタイム 3D 背景も制作しました。"],tags:[["Unity HDRP","程序化生成","性能优化"],["Unity HDRP","自動生成","最適化"]],imageAlt:["夕阳下的河岸和实时渲染的 Beaver World 主菜单","夕暮れの川辺をリアルタイムで描画する Beaver World のメインメニュー"],links:[["项目网站","プロジェクトサイト"]],gallery:[["主菜单","メインメニュー"],["过火后的森林","焼け跡の森"],["01   烧焦的河岸","01   焼けた川岸"],["02   新芽初生","02   芽吹き"],["03   灌木回归","03   低木の再生"],["04   湿地","04   湿地"],["四个阶段对比","4 段階の比較"]]},"destination-imagination":{caption:["VR 游乐体验，虚拟驾驶舱与实体布景一一对应。","実物のセットと仮想の操縦席を重ねた VR ライド。"],summary:["这是学生团队为 2018 年 SCAD Day 展览用虚幻引擎开发的 VR 游乐体验。","2018 年の SCAD Day に向け、学生チームで Unreal Engine を使って制作した VR ライドです。"],detail:["作为场景美术，我按照舞台美术团队搭建的实体布景，在 VR 中还原了飞船驾驶舱。","背景アーティストとして、美術チームが組んだ実物のセットに合わせ、宇宙船の操縦席を VR 空間に再現しました。"],imageAlt:["2018 年 SCAD Day 展览现场的 VR 体验","SCAD Day 2018 での VR ライドの実演"],tags:[["Unreal Engine","VR","场景美术"],["Unreal Engine","VR","背景美術"]],links:[["虚幻引擎专题报道","Unreal Engine 特集記事"],["观看视频（YouTube）","動画を見る（YouTube）"]],gallery:[["舞台实景","舞台セット"],["舞台上的演员","舞台上の出演者"],["舞台灯光","舞台照明"],["展览入口","展示入口"],["头显内画面","ヘッドセット内の映像"]]},"material-transition-study":{title:["材质过渡研究","マテリアル遷移の研究"],caption:["实时着色器逐渐显露锈层下的金属表面。","さびの下の金属が現れるリアルタイムシェーダー。"],summary:["这款实时材质能让锈蚀的金属表面逐渐恢复如新。","さびた金属が徐々に新品へ変わるリアルタイムマテリアルです。"],detail:["我在虚幻引擎 4 中制作了程序化遮罩，用它控制材质变化时哪些区域先褪去铁锈，露出下方的金属。","Unreal Engine 4 でプロシージャルマスクを作り、さびが落ちて金属が現れる範囲を制御しました。"],imageAlt:["虚幻引擎中的材质过渡节点图","Unreal Engine のマテリアル遷移グラフ"],tags:[["材质","视觉特效"],["マテリアル","視覚効果"]],links:[["观看视频（YouTube）","動画を見る（YouTube）"]],gallery:[["模型对照图","モデル比較"],["锈蚀","さび"],["过渡中","変化の途中"],["崭新","新品"],["材质节点图","マテリアルグラフ"],["场景","シーン"]]}},Cr={"Design studies":["设计探索","デザインの検討"],"After the wildfire":["山火过后","山火事のあと"],"Vegetation and performance":["植被生成与性能优化","植生の生成と最適化"],"Surface study":["表面材质研究","表面の研究"],"Live show":["现场演出","実演"]},No=n=>Cr[n]?Ti(n,...Cr[n]):n;function Ya(n){const e=nm[n.id];if(Tt==="en"||!e)return n;const t={...n};for(const[i,a]of Object.entries(e))i==="links"||i==="gallery"||(t[i]=Ti(n[i],...a));return e.year&&(t.subtitle=t.category+" · "+t.year),t.links=n.links.map((i,a)=>({...i,label:e.links[a]?Ti(i.label,...e.links[a]):i.label})),t.gallery=n.gallery.map((i,a)=>({...i,caption:e.gallery[a]?Ti(i.caption,...e.gallery[a]):i.caption})),n.video&&(t.video={...n.video,ariaLabel:t.imageAlt}),t}function Po(n,e){return{preprinted:e!=="en",sticker:"textures/labels/"+(e==="en"?"":e+"/")+n+".svg"}}function im({works:n=[],publications:e=[]}={}){const t=[{id:"about",code:"SUN-01",title:"BIO",subtitle:"UBC Okanagan · MA IGS",category:"CORE",group:"core",year:"2026",accentColor:"#5B4FE8",shellTint:"#50525a",badge:"BIO",route:"#about",targetSection:"about",summary:"Zhehao Sun — Game Designer & HCI Researcher, supervised by Dr. Megan Smith."},{id:"research",code:"SUN-02",title:"RESEARCH",subtitle:`${e.length} Papers · 2026 DOI`,category:"CORE",group:"core",year:"2026",accentColor:"#1E6FE6",shellTint:"#184596",translucency:.77,badge:`${e.length} DOI`,route:"#research",targetSection:"research",summary:`Complete index of ${e.length} peer-reviewed 2026 publications with verified DOI links.`},{id:"cv",code:"SUN-03",title:"CV",subtitle:"CV · PDF · Contact",category:"CORE",group:"core",year:"2026",accentColor:"#0F8B78",shellTint:"#08794c",translucency:.82,badge:"PDF",route:"#cv",targetSection:"cv",summary:"Embedded CV preview, direct PDF download, and verified academic links."},{id:"works",code:"SUN-04",title:"WORKS",subtitle:`${n.length} Projects · Drawer`,category:"CORE",group:"core",year:"2018–26",accentColor:"#D96B27",shellTint:"#c53922",translucency:.45,badge:`${n.length} PRJ`,route:"#works",targetSection:"works",summary:`Extensible project shelf (${n.length} works). Projects populate the Works selector.`}],[i,a,s,r]=t,o={id:"contact",title:"CONTACT",badge:"MAIL",subtitle:"Contact & Profiles",category:"CORE",group:"core",year:"2026",accentColor:"#ffbb16",shellTint:"#50525a",route:"#contact",targetSection:"contact"};return[{...i,title:"ABOUT"},a,r,s,o].map((l,d)=>({...l,code:"SUN-0"+(d+1),title:Tt==="en"?l.title:fo(l.id),...Po(l.id,Tt),subtitle:Ti(l.subtitle,"掌机作品集","ポートフォリオ")}))}const Rt={source:"fallback-default",boot:{staticNoiseMs:650,logoDropMs:1150,holdLogoMs:1100,zoomIntoScreenMs:750,durationMs:3650,dropDurationMs:1150,holdMs:1100,zoomDurationMs:750,wordmark:"ZhehaoSun",subtitle:"GAME DESIGN",easing:"cubic-bezier(0.22, 1, 0.36, 1)"},rackSpring:{stiffness:340,damping:22,mass:1,overshoot:.097,settleMs:364},stagger:{neighborDelayMs:33,neighborShiftX:.08,maxAffectedNeighbors:3},hover:{pullOutZ:.26,liftY:.14,tiltXDeg:-6.5,scale:1.06},shelfHover:{focusScale:1.82,pullOutZ:.62,pullOutY:-.22,consoleTiltForwardDeg:54,consoleTiltMs:420,staggerMs:33},cartridgeInsert:{detachAndFlip180Ms:340,dropIntoSlotMs:390,seatSnapMs:120,tiltUprightMs:240,screenBootFlashMs:140,zoomToReadingMs:460,totalDurationMs:1690},transitionShutter220:{durationMs:205,scanlineIntensity:.42,rgbOffsetPx:2.5,sparkCount:64},transitionEject850:{durationMs:850,pullBackMs:220,insertMs:380,flashZoomMs:250},zzzArchiveFilter:{accentYellow:"#E8F700",backgroundDim:.34,scanlinePitchPx:3,scanlineOpacity:.06,grainOpacity:.04,unselectedDim:.42},scanline:{opacity:.04,pitchPx:3},chromaticAberration:{maxOffsetPx:2.5,peakAt:.35},palette:{shellGlacier:"#9CA3C4",shellWarmGrey:"#C9C4B8",accentAmber:"#F5B82E",accentYellow:"#E8F700",accentCyan:"#38BDF8",accentLime:"#A7E82B",paperBg:"#F4F5F8",paperInk:"#111622"},audioBootNotes:[{note:"C6",freqHz:1048.58,startMs:0,durationMs:70,gain:.16,wave:"square"},{note:"C7",freqHz:2080.51,startMs:70,durationMs:703,gain:.12,wave:"square"}]};function qt(n,e){return{...n,...e&&typeof e=="object"?e:{}}}async function am(){try{const n=await fetch("./data/motion-spec.json",{cache:"no-store"});if(!n.ok)return Rt;const e=await n.json();return!e||typeof e!="object"?Rt:{...Rt,...e,source:"data/motion-spec.json",boot:qt(Rt.boot,e.boot),rackSpring:qt(Rt.rackSpring,e.rackSpring),stagger:qt(Rt.stagger,e.stagger),hover:qt(Rt.hover,e.hover),shelfHover:qt(Rt.shelfHover,e.shelfHover),cartridgeInsert:qt(Rt.cartridgeInsert,e.cartridgeInsert),transitionShutter220:qt(Rt.transitionShutter220,e.transitionShutter220),transitionEject850:qt(Rt.transitionEject850,e.transitionEject850),zzzArchiveFilter:qt(Rt.zzzArchiveFilter,e.zzzArchiveFilter),scanline:qt(Rt.scanline,e.scanline),chromaticAberration:qt(Rt.chromaticAberration,e.chromaticAberration),palette:qt(Rt.palette,e.palette),audioBootNotes:Array.isArray(e.audioBootNotes)&&e.audioBootNotes.length?e.audioBootNotes:Rt.audioBootNotes}}catch{return Rt}}var sm={en:{male:"not-again",female:"not-again-female"},zh:{male:"not-again-zh",female:"not-again-zh-female"},ja:{male:"not-again-ja",female:"not-again-ja-female"}};class rm{constructor(e=null,t="male",i="en"){this.enabled=!1,this.ctx=null,this.masterGain=null,this.motionSpec=e,this.lastHoverAt=0,this.mechanical=null,this.samples=new Map,this.loading=new Map,this.previewId=0,this.setVoice(t,i)}setMotionSpec(e){this.motionSpec=e}setEnabled(e){return this.enabled=!!e,this.enabled?(this._ensureContext(),navigator.userActivation?.hasBeenActive&&this.unlock()):(this.previewId++,this.mechanical?.stop()),this.masterGain&&this.masterGain.gain.setTargetAtTime(this.enabled?.14:0,this.ctx.currentTime,.006),this.enabled}unlock(){if(!this.enabled)return;const e=this._ensureContext();e&&(e.state==="suspended"&&e.resume().catch(()=>{}),this._loadSample("cartridge"))}setVoice(e,t){this.cancelVoicePreview();const i=e==="female";this.breathSample=i?"breath":"breath-male",this.lineSample=sm[t]?.[i?"female":"male"]}async previewVoice(){if(!this.enabled)return;const e=++this.previewId,t=()=>e===this.previewId&&this.enabled&&this.ctx?.state==="running";if(await this.prepareRepair(),!t())return;const i=()=>{t()&&this._playSample(this.breathSample)};this._playSample(this.lineSample)?this.mechanical.addEventListener("ended",i,{once:!0}):i()}cancelVoicePreview(){this.previewId++,this.stopSample(this.lineSample),this.stopSample(this.breathSample)}prepareRepair(){return Promise.all([this.lineSample&&this._loadSample(this.lineSample),this._loadSample(this.breathSample)])}_loadSample(e){const{ctx:t,samples:i,loading:a}=this;if(!this.enabled||!t||i.has(e))return;if(a.has(e))return a.get(e);const s=fetch(`./audio/${e}.wav`).then(r=>{if(!r.ok)throw new Error(`Missing ${e} sample`);return r.arrayBuffer()}).then(r=>t.decodeAudioData(r)).then(r=>i.set(e,r)).catch(()=>{}).finally(()=>a.delete(e));return a.set(e,s),s}stopSample(e){this.mechanical&&this.mechanical.buffer===this.samples.get(e)&&this.mechanical.stop()}_ensureContext(){if(this.ctx)return this.ctx;const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;try{return this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.14,this.masterGain.connect(this.ctx.destination),this.ctx}catch{return null}}_tone({freqHz:e=440,endFreqHz:t=null,startOffsetSec:i=0,durationSec:a=.08,gain:s=.14,wave:r="square"}){const o=this._ensureContext();if(!o||!this.masterGain)return;const l=o.currentTime+Math.max(0,i),d=o.createOscillator(),h=o.createGain();d.type=r,d.frequency.setValueAtTime(e,l),t&&t>0&&d.frequency.exponentialRampToValueAtTime(t,l+a),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(s,l+.006),h.gain.exponentialRampToValueAtTime(1e-4,l+a),d.connect(h),h.connect(this.masterGain),d.start(l),d.stop(l+a+.02)}_noiseBurst({startOffsetSec:e=0,durationSec:t=.09,gain:i=.05,filterFreqHz:a=1800}){const s=this._ensureContext();if(!s||!this.masterGain)return;const r=Math.max(128,Math.floor(s.sampleRate*t)),o=s.createBuffer(1,r,s.sampleRate),l=o.getChannelData(0);for(let p=0;p<r;p+=1)l[p]=(Math.random()*2-1)*(1-p/r);const d=s.createBufferSource();d.buffer=o;const h=s.createBiquadFilter();h.type="bandpass",h.frequency.value=a,h.Q.value=1.4;const u=s.createGain(),c=s.currentTime+Math.max(0,e);u.gain.setValueAtTime(i,c),u.gain.exponentialRampToValueAtTime(1e-4,c+t),d.connect(h),h.connect(u),u.connect(this.masterGain),d.start(c),d.stop(c+t+.02)}_playSample(e,t=0,i,a=1){const s=this.samples.get(e);if(!s)return!1;this.mechanical?.stop();const r=this.ctx.createBufferSource(),o=this.ctx.createGain();return this.mechanical=r,r.buffer=s,o.gain.value=a,r.connect(o),o.connect(this.masterGain),r.onended=()=>{this.mechanical===r&&(this.mechanical=null)},r.start(0,t,i??s.duration),!0}play(e,t){const i=this.ctx;if(!(!this.enabled||!i||i.state!=="running")){if(e==="secret"||e.startsWith("star-")){(e==="secret"?[392,523.25,659.25,1046.5]:e==="star-5"?[1174.66,987.77,1174.66,1567.98,2093]:[[523.25,659.25,783.99,987.77,1174.66][Number(e.slice(-1))-1]]).forEach((r,o)=>{this._tone({freqHz:r,wave:"triangle",gain:.23,durationSec:.46,startOffsetSec:o*.098}),this._tone({freqHz:r*2.002,wave:"sine",gain:.053,durationSec:.23,startOffsetSec:o*.098})});return}switch(e){case"static":{this._noiseBurst({durationSec:.14,gain:.045,filterFreqHz:2200});break}case"boot":case"logo":{const a=e==="logo"?.24*(t??825)/825:1;if(i.state==="suspended")break;[698,880,1047,698,880,1047,466].forEach((s,r)=>{const o=r*.049*a,l=(r===6?2.1:.69)*a;this._tone({freqHz:s,startOffsetSec:o,durationSec:l,gain:.27,wave:"triangle"}),this._tone({freqHz:s*2.002,startOffsetSec:o,durationSec:l*.71,gain:.062,wave:"sine"})});break}case"confirm":if(i.state==="running")for(const[a,s]of[[2093,.29],[4186,.082],[6278,.023]])this._tone({freqHz:a,gain:s,durationSec:1.45,wave:"sine"});break;case"not-again":return this._playSample(this.lineSample)?this.samples.get(this.lineSample).duration*1e3:0;case"breath":if(this._playSample(this.breathSample))break;this._noiseBurst({durationSec:.42,gain:.115,filterFreqHz:1350});break;case"hover":{const a=performance.now();if(a-this.lastHoverAt<55)return;this.lastHoverAt=a,this._noiseBurst({durationSec:.022,gain:.04,filterFreqHz:3200}),this._tone({freqHz:720,endFreqHz:980,durationSec:.03,gain:.065,wave:"triangle"});break}case"select":{this._tone({freqHz:340,endFreqHz:620,durationSec:.075,gain:.09,wave:"triangle"}),this._noiseBurst({startOffsetSec:.02,durationSec:.04,gain:.03,filterFreqHz:1500});break}case"slide":{this._playSample("cartridge",0,.25,.59)||this._noiseBurst({durationSec:.11,gain:.07,filterFreqHz:1300});break}case"insert":{if(this._playSample("cartridge",.25,.25,.98))break;this._noiseBurst({durationSec:.055,gain:.05,filterFreqHz:950}),this._tone({freqHz:220,endFreqHz:110,startOffsetSec:.04,durationSec:.05,gain:.14,wave:"square"});break}case"seat":case"latch":{this._noiseBurst({durationSec:.035,gain:.09,filterFreqHz:1400}),this._tone({freqHz:160,endFreqHz:72,durationSec:.055,gain:.19,wave:"square"}),this._tone({freqHz:1320,endFreqHz:1760,startOffsetSec:.045,durationSec:.045,gain:.07,wave:"triangle"});break}case"eject":case"browse":{if(e==="eject"&&this._playSample("cartridge",.5,.56,.93))break;this._tone({freqHz:240,endFreqHz:520,durationSec:.065,gain:.09,wave:"triangle"}),this._noiseBurst({durationSec:.03,gain:.04,filterFreqHz:2400});break}case"shutter":{this._tone({freqHz:1240,endFreqHz:310,durationSec:.048,gain:.12,wave:"sawtooth"}),this._tone({freqHz:880,endFreqHz:1320,startOffsetSec:.05,durationSec:.055,gain:.08,wave:"triangle"});break}case"page":case"open":{this._tone({freqHz:880,endFreqHz:1318.5,durationSec:.055,gain:.1,wave:"triangle"});break}case"back":case"return":{this._tone({freqHz:587.33,endFreqHz:392,durationSec:.075,gain:.1,wave:"triangle"});break}case"toggle":case"switch":{this._tone({freqHz:760,durationSec:.032,gain:.07,wave:"square"});break}}}}dispose(){this.previewId++,this.ctx&&(this.samples=new Map,this.mechanical=null,this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null)}}function ct(n,e="",t=!1,i=null){if(!n?.src)return"";const a=i?.caption||n.caption,s=Tt!=="en"&&a&&e!=="Live show"?a:No(e||n.caption||"Image");return`<figure class="work-figure">
    <button type="button" class="frame" ${i?.src?`data-original="${Ut(Ei(i.src))}"`:""} data-frame="${Ut(s)}" aria-label="${Ut(gt("Enlarge {0}",s))}">
      <img src="${Ut(Ei(n.src))}" alt="${Ut(n.caption||s)}" loading="${t?"eager":"lazy"}" decoding="async">
    </button>
    <figcaption>${Ut(s)}</figcaption>
  </figure>`}const ti=n=>`<h2 class="chapter">${Ut(No(n))}</h2>`,Mn=(n,e="")=>`<div class="work-gallery-grid ${e}">${n.join("")}</div>`;function om(n,e,t,i){const{gallery:a=[],summary:s="",detail:r=""}=n,o={src:n.image||n.landscape,caption:n.imageAlt||n.title},l=`<div class="work-copy">
    <p class="summary">${Ut(s)}</p>
    ${i?`<p class="tag-row">${i}</p>`:""}
    ${t?`<div class="cta-row">${t}</div>`:""}
  </div>`,d=r&&r!==s?`<p class="explanation">${Ut(r)}</p>`:"";switch(n.id){case"wastescape":return`<div class="work-lead">
          ${ct(o,"Field Instrument · HUD",!0,a[0])}
          <div>${l}${d}</div>
        </div>
        ${ti("Design studies")}
        ${Mn([ct(a[2],"Robot OS · HUD"),ct(a[1],"Backpack"),ct(a[3],"Exhibition cover")],"studies")}`;case"beaver-world":return`<div class="work-lead">
          <div class="work-media">${e}</div>${l}
        </div>
        ${ti("After the wildfire")}
        ${Mn([ct(a[2],"01   Burned riverbank"),ct(a[3],"02   First regrowth"),ct(a[4],"03   Shrubs return"),ct(a[5],"04   Wetland")],"cycles")}
        ${ti("Vegetation and performance")}${d}
        ${Mn([ct(a[1],"Burnt forest"),ct(a[6],"All four cycles")])}
        ${ct(a[0],"Main menu")}`;case"destination-imagination":return`${Mn([ct(a[0],"On stage",!0),ct(a[4],"In the headset",!0)],"paired")}
        <div class="work-notes">${l}${d}</div>
        ${ti("SCAD Day 2018")}
        ${Mn([ct(a[3],"Exhibition entrance"),ct(a[1],"Performer on stage")])}
        ${Mn([ct(a[2],"Stage lighting"),ct(o,"Live show")],"inventory")}`;case"material-transition-study":return`${Mn([ct(a[1],"Rusted",!0),ct(a[2],"Transition",!0),ct(a[3],"New",!0)],"states")}
        <div class="work-notes">${l}${d}</div>
        ${ti("Surface study")}${Mn([ct(a[0],"Model sheet"),ct(a[5],"Scene")])}
        ${ti("Unreal Engine 4")}${ct(a[4],"Material graph")}`;default:return`<div class="work-lead"><div>${e||ct(o,n.title,!0)}</div>
        <div>${l}${d}</div></div>${Mn(a.map(h=>ct(h)))}`}}function lm(n,e){const t=[...e.querySelectorAll("[data-frame]")];if(!t.length)return null;const i=document.createElement("div");i.className="frame-viewer",i.hidden=!0,i.innerHTML=`<div class="viewer-stage"><button type="button" class="magnify" aria-label="${gt("Zoom in")}"><img alt=""></button></div>
    <div class="viewer-controls">
      <button class="previous" type="button" aria-label="${gt("Previous image")}"></button>
      <span aria-live="polite"></span>
      <button class="next" type="button" aria-label="${gt("Next image")}"></button>
      <button class="leave" type="button"><i>B</i> <span>${gt("Back")}</span></button>
    </div>`,e.append(i);const[a,s]=e.children,r=i.querySelector(".viewer-stage"),o=i.querySelector(".magnify"),l=o.querySelector("img");let d,h,u;function c(b){r.classList.toggle("zoomed",b),o.setAttribute("aria-label",gt(b?"Zoom out":"Zoom in")),r.scrollLeft=(r.scrollWidth-r.clientWidth)/2,r.scrollTop=(r.scrollHeight-r.clientHeight)/2}function p(b){if(i.hidden)return;d=(b+t.length)%t.length;const f=t[d],m=f.querySelector("img");l.src=f.dataset.original||m.src,l.alt=m.alt,i.querySelector("span").textContent=`${d+1} / ${t.length}   ${f.dataset.frame}`,c(!1),o.focus({preventScroll:!0})}function M(){i.hidden=!0,a.hidden=s.hidden=!1,n.scrollTop=u,h.focus({preventScroll:!0})}return t.forEach((b,f)=>{b.onclick=()=>{h=b,u=n.scrollTop,s.querySelector("video")?.pause(),a.hidden=s.hidden=!0,i.hidden=!1,n.scrollTop=0,p(f)}}),i.querySelector(".previous").onclick=()=>p(d-1),i.querySelector(".next").onclick=()=>p(d+1),i.querySelector(".leave").onclick=M,o.onclick=()=>c(!r.classList.contains("zoomed")),l.onload=()=>{i.hidden||c(r.classList.contains("zoomed"))},b=>{if(i.hidden)return!1;if(b==="BtnB")M();else if(b==="BtnA")o.click();else if(b==="Right"||b==="Left")p(d+(b==="Right"?1:-1));else if(b==="Down"||b==="Up")r.scrollBy({top:(b==="Down"?1:-1)*r.clientHeight*.5});else return!1;return!0}}class cm{constructor(e,t,{reducedMotion:i=!1,onClose:a}={}){this.dialog=e,this.shell=t,this.reducedMotion=i,this.onClose=a,this.currentWorkId=null,this.dialog.addEventListener("close",()=>{if(this.dialog.open)return;this._pauseAndClearMedia(),this.dialog.returnValue="";const s=this.currentWorkId;this.currentWorkId=null,this.onClose?.(s)})}setReducedMotion(e){this.reducedMotion=!!e}_pauseAndClearMedia(){this.viewer=null;const e=this.shell.querySelector("video");e&&(e.pause(),e.removeAttribute("src"),e.replaceChildren(),e.load()),this.shell.innerHTML=""}open(e,t=[]){if(!e)return;this._pauseAndClearMedia(),this.currentWorkId=e.id,this.dialog.scrollTop=0;const i=(e.tags||[]).map(d=>`<span>${Ut(d)}</span>`).join(" · "),a=t.map((d,h)=>d.workId===e.id?`<a class="btn-primary" href="#paper/${h}" data-related title="${Ut(d.title)}">${gt("Related paper")}</a>`:"").join(""),s=(e.links||[]).map(d=>`
        <a class="btn-primary" href="${Ei(d.href)}" target="_blank" rel="noopener">
          ${Ut(d.label)}
        </a>
      `).join("")+a,r=e.video?`<div class="work-video-wrap">
      <video controls muted playsinline loop preload="metadata" class="picked"
        width="${Number(e.video.width||1280)}" height="${Number(e.video.height||720)}"
        aria-label="${Ut(e.video.ariaLabel||e.title)}"
        poster="${Ei(e.video.poster||e.image||"")}"
        src="${Ei(e.video.src)}"></video></div>`:"";this.shell.dataset.project=e.id,this.shell.style.setProperty("--work-accent",e.accentColor||"#4c3fd4"),this.shell.innerHTML=`
      <div class="work-dialog-header">
        <div>
          <p class="section-eyebrow">${Ut(e.subtitle||e.category||"Selected Work")}</p>
          <h1 id="work-dialog-title" tabindex="-1">${Ut(e.title)}</h1>
        </div>
        ${_c()}
        <form method="dialog">
          <button type="submit" value="close" class="reader-close-btn" autofocus aria-label="${Ut(gt("Close {0} details",e.title))}">
            <i>B</i> <span>${gt("Back")}</span>
          </button>
        </form>
      </div>
      <div class="work-dialog-body">
        ${om(e,r,s,i)}
      </div>
    `,this.viewer=lm(this.dialog,this.shell);const o=this.shell.querySelectorAll(".frame,video,.btn-primary");for(const d of o)d.addEventListener("focus",()=>{for(const h of o)h.classList.toggle("picked",h===d)});if(!this.dialog.open){this.dialog.show(),this.dialog.scrollTop=0;const d=this.shell.querySelector(".frame,video,.btn-primary");(d?.matches("video")?this.shell.querySelector("h1"):d)?.focus({preventScroll:!0})}const l=this.shell.querySelector("video");l&&!this.reducedMotion&&(l.muted=!0,l.play().catch(()=>{}))}close(){this.dialog.open&&this.dialog.close()}}const _a="UUDDLRLRBABA",dm={Up:"U",Down:"D",Left:"L",Right:"R",BtnB:"B",BtnA:"A"},Rr=7e3;function fm({host:n,control:e,announce:t,audio:i,state:a}){const s=n.querySelector(".reader-surface");let r="",o=0,l=null;function d(){if(r="",!l)return;const{panel:c,game:p,focus:M}=l;l=null,p?.stop(),c.remove(),s.inert=!1,M?.isConnected&&M.focus({preventScroll:!0})}async function h(){const c=document.createElement("section");c.id="star-ferry",c.setAttribute("aria-label",gt("Star Ferry")),c.tabIndex=-1;const p=l={panel:c,focus:document.activeElement};i.play("secret");try{const{startFerry:M}=await Hr(async()=>{const{startFerry:b}=await import("./starFerry-11XPhrPI.js");return{startFerry:b}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);if(p!==l)return;s.inert=!0,n.append(c),p.game=M({panel:c,control:e,state:a,audio:i,announce:t}),c.focus({preventScroll:!0})}catch(M){if(p!==l)return;s.inert=!0,c.className="game ferry-error",c.innerHTML=`<p>${gt("Star Ferry couldn’t load.")}</p>
        <div class="commands"><button data-key="BtnA"><i>A</i><span>${gt("Reload page")}</span></button>
        <button data-key="BtnB"><i>B</i><span>${gt("Back")}</span></button></div>`,p.failed=!0;for(const b of c.querySelectorAll("button"))b.onclick=()=>e(b.dataset.key);n.append(c),c.focus({preventScroll:!0}),t(gt("Unable to load Star Ferry. A reloads the page, B returns to the menu.")),console.error(M)}}function u(c,p=!1){if(l)return c==="BtnB"||c==="BtnSelect"?(d(),i.play("return"),t(gt("Back to main menu."))):l.failed&&c==="BtnA"&&!p?location.reload():l.game?.press(c),!0;if(p)return!1;const M=performance.now();for(M-o>Rr&&(r=""),o=M,r+=dm[c]||"-";!_a.startsWith(r);)r=r.slice(1);return r===_a?(r="",h(),!0):r.length>=9?(i.play("hover"),!0):!1}return{press:u,reset:d,get active(){return!!l},get expectsA(){return _a[r.length]==="A"&&performance.now()-o<=Rr}}}const um={en:"EN",zh:"中文",ja:"日本語"};function hm({select:n,play:e,onExpand:t,preview:i,pressButton:a}){const s=document.createElement("div");s.id="language-rack",s.innerHTML=`
    <button type="button" class="handle" aria-expanded="false" aria-controls="language-tray">
      ${Mc("language")}<span aria-hidden="true" translate="no"></span>
    </button>
    <div id="language-tray" role="group" translate="no" inert>
      ${Object.entries($s).map(([x,C])=>`<button type="button" data-locale="${x}" lang="${Js(x)}">${C}</button>`).join("")}
    </div>`;const r=document.getElementById("stage-canvas");r.after(s);const o=s.querySelector(".handle"),l=s.querySelector("#language-tray"),d=o.querySelector("span"),h=[...l.children],u=()=>h.find(x=>x.dataset.locale===Tt);let c,p,M=!1,b=null;function f(){const{right:x,size:C,top:R,tray:U}=Ca();s.style.right=x+"px",s.style.top=R+"px",s.style.setProperty("--dial",C+"px"),s.style.setProperty("--tray",U+"px")}function m(x){d.lang=Js(x),d.textContent=um[x]}function E(){const x=gt("Language")+" · "+$s[Tt];o.title=x,o.setAttribute("aria-label",x),m(Tt),l.setAttribute("aria-label",gt("Language"));for(const C of h)C.setAttribute("aria-pressed",String(C.dataset.locale===Tt))}function y(x){if(x===b)return;b?.classList.remove("under"),b=x,x?.classList.add("under");const C=x?.dataset.locale;m(C||Tt),i(C===Tt?null:C||null),x&&C!==Tt&&e("hover")}function w(){!l.inert||o.disabled||(o.setAttribute("aria-expanded","true"),l.inert=!1,t(!0),e("hover"))}function I(){clearTimeout(p),c&&(M=!0),c=null,s.classList.remove("sliding"),!l.inert&&(y(null),o.setAttribute("aria-expanded","false"),l.inert=!0,t(!1))}function A(x,C=!1){x&&n(x.dataset.locale),I(),C?o.focus({preventScroll:!0}):s.contains(document.activeElement)&&document.activeElement.blur()}function N(x,C){const R=h.indexOf(b||u()),U=h[(R+x+h.length)%h.length];y(U),C&&U.focus({preventScroll:!0})}o.onclick=x=>{if(!(M&&x.detail)){if(!l.inert)return I();w(),x.detail||u().focus({preventScroll:!0})}};for(const x of h)x.onclick=C=>{!l.inert&&!(M&&C.detail)&&A(x,!C.detail)},x.onfocus=()=>{!c&&!l.inert&&y(x)};function _(x){const C=l.getBoundingClientRect();return l.inert||x.clientY<C.top-5||x.clientY>C.bottom+5||x.clientX<C.left||x.clientX>=C.right-4?null:h.find(R=>x.clientX<=R.getBoundingClientRect().right+3)||h.at(-1)}return s.onpointerdown=x=>{const C=x.target.closest("button");!C||C.disabled||!x.isPrimary||x.button!==0||(M=!1,c={id:x.pointerId,x:x.clientX,y:x.clientY,button:C},C.setPointerCapture(x.pointerId),C!==o?y(C):l.inert&&(p=setTimeout(()=>{M=!0,w()},260)))},s.onpointermove=x=>{if(!c){!l.inert&&x.pointerType==="mouse"&&y(_(x));return}c.id===x.pointerId&&(!c.moved&&Math.hypot(x.clientX-c.x,x.clientY-c.y)<7||(c.moved=M=!0,clearTimeout(p),x.clientX<c.x-6&&(s.classList.add("sliding"),w()),y(_(x))))},s.onpointerup=x=>{if(c?.id!==x.pointerId)return;clearTimeout(p);const{moved:C,button:R}=c;if(c=null,!C)return;const U=_(x);if(!U&&R===o&&document.elementFromPoint(x.clientX,x.clientY)?.closest(".handle")===o){s.classList.remove("sliding");return}A(U)},s.onpointercancel=s.onlostpointercapture=x=>{c?.id===x.pointerId&&I()},s.onpointerleave=x=>{!c&&x.pointerType==="mouse"&&y(null)},s.onfocusout=x=>{!c&&!s.contains(x.relatedTarget)&&I()},document.addEventListener("keydown",x=>{if(x.ctrlKey||x.metaKey||x.altKey||x.key==="Tab"||x.defaultPrevented)return;if(l.inert){x.target===o&&["Enter"," "].includes(x.key)&&x.stopPropagation();return}const C=x.key.toLowerCase(),R={arrowleft:-1,arrowup:-1,l:-1,arrowright:1,arrowdown:1,r:1};if(x.stopPropagation(),C==="home"||C==="end"){x.preventDefault();const U=C==="home"?h[0]:h.at(-1);y(U),U.focus({preventScroll:!0})}else Object.hasOwn(R,C)?(x.preventDefault(),N(R[C],!0)):["escape","backspace","b","enter"," ","a"].includes(C)&&(x.preventDefault(),x.repeat||A(["escape","backspace","b"].includes(C)?null:b||u(),!0))}),r.addEventListener("click",x=>{if(l.inert||c)return;const C=a(x);["Left","Up","BtnL"].includes(C)?N(-1,!1):["Right","Down","BtnR"].includes(C)?N(1,!1):A(C==="BtnA"||C==="BtnStart"?b||u():null)}),document.addEventListener("pointerdown",x=>{!l.inert&&x.target!==r&&!s.contains(x.target)&&I()},!0),window.addEventListener("blur",I),window.addEventListener("resize",()=>{c&&I(),f()}),f(),E(),{sync:E,get open(){return!l.inert},setBusy(x){x&&I(),o.disabled=x}}}function Lo(n,e,t,i){const s=new Float32Array(65),r=new J,o=new Float32Array(8),l=[e.min.x,e.max.x].flatMap(c=>[e.min.y,e.max.y].map(p=>[c,p]));for(let c=0;c<=64;c++){i(c/64),n.updateMatrix();let p=0,M=0;for(const[b,f]of l){r.set(b,f,0).applyMatrix4(n.matrix).project(t);const m=r.x*t.aspect;p+=(m-o[M])**2+(r.y-o[M+1])**2,o[M++]=m,o[M++]=r.y}c&&(s[c]=s[c-1]+Math.sqrt(p)*.25)}const d=s[64],h=We(1-d/1.25,.18,.5);function u(c){return c>.5?1-u(1-c):c>=h?(c-h*.5)/(1-h):.5*(c-h/Math.PI*Math.sin(Math.PI*c/h))/(1-h)}return c=>{const p=d*u(c);let M=1;for(;M<64&&s[M]<p;)M++;const b=(p-s[M-1])/Math.max(1e-6,s[M]-s[M-1]);i((M-1+b)/64)}}function Dr(n,e){const{shelf:t,camera:i,consoleRig:a}=n,s=t.flyingGroup,r=a.getSlotMount(),{seatedScale:o,seatedOffsetZ:l}=r.userData,d=new J(0,.155*o,l);a.root.worldToLocal(r.localToWorld(d)),d.multiplyScalar(n._targetConsoleScale).applyEuler(n._targetConsoleRot).add(n._targetConsolePos);const h=r.getWorldScale(new J).x/a.root.scale.x*n._targetConsoleScale*o,{startPos:u,startRot:c,startScale:p,consolePitchRad:M}=e;return Lo(s,t.cardBounds,i,b=>{const f=Math.sin(Math.PI*b);s.position.lerpVectors(u,d,b),s.position.z+=.31*f,s.rotation.set(we(c.x,M,b),we(c.y,Math.PI,b),c.z*(1-b)),s.scale.setScalar(we(p,h,b)),t._clearRail(s,We((s.position.z-.01)/.2,0,1))})}function Nr(n,e){if(e===xc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ra||e===uo){let t=n.getIndex();if(t===null){const r=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,a=[];if(e===Ra)for(let r=1;r<=i;r++)a.push(t.getX(0)),a.push(t.getX(r)),a.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(a.push(t.getX(r)),a.push(t.getX(r+1)),a.push(t.getX(r+2))):(a.push(t.getX(r+2)),a.push(t.getX(r+1)),a.push(t.getX(r)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(a),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function pm(n){const e=new Map,t=new Map,i=n.clone();return Uo(n,i,function(a,s){e.set(s,a),t.set(a,s)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const s=a,r=e.get(a),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function Uo(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Uo(n.children[i],e.children[i],t)}class ja extends Sc{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Mm(t)}),this.register(function(t){return new xm(t)}),this.register(function(t){return new Cm(t)}),this.register(function(t){return new Rm(t)}),this.register(function(t){return new Dm(t)}),this.register(function(t){return new Tm(t)}),this.register(function(t){return new Em(t)}),this.register(function(t){return new bm(t)}),this.register(function(t){return new Am(t)}),this.register(function(t){return new _m(t)}),this.register(function(t){return new ym(t)}),this.register(function(t){return new Sm(t)}),this.register(function(t){return new Im(t)}),this.register(function(t){return new wm(t)}),this.register(function(t){return new gm(t)}),this.register(function(t){return new Pr(t,ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pr(t,ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nm(t)})}load(e,t,i,a){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const d=bi.extractUrlBase(e);r=bi.resolveURL(d,this.path)}else r=bi.extractUrlBase(e);this.manager.itemStart(e);const o=function(d){a?a(d):console.error(d),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ho(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(d){try{s.parse(d,r,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,a){let s;const r={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Oo){try{r[ze.KHR_BINARY_GLTF]=new Pm(e)}catch(u){a&&a(u);return}s=JSON.parse(r[ze.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new Ym(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](d);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],c=s.extensionsRequired||[];switch(u){case ze.KHR_MATERIALS_UNLIT:r[u]=new vm;break;case ze.KHR_DRACO_MESH_COMPRESSION:r[u]=new Lm(s,this.dracoLoader);break;case ze.KHR_TEXTURE_TRANSFORM:r[u]=new Um;break;case ze.KHR_MESH_QUANTIZATION:r[u]=new Om;break;default:c.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}d.setExtensions(r),d.setPlugins(o),d.parse(i,a)}parseAsync(e,t){const i=this;return new Promise(function(a,s){i.parse(e,t,a,s)})}}function mm(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function xt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class gm{constructor(e){this.parser=e,this.name=ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let a=t.cache.get(i);if(a)return a;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let d;const h=new Ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],on);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":d=new Nn(h),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new Ec(h),d.distance=u;break;case"spot":d=new Tc(h),d.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,d.angle=l.spot.outerConeAngle,d.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return d.position.set(0,0,0),un(d,l),l.intensity!==void 0&&(d.intensity=l.intensity),d.name=t.createUniqueName(l.name||"light_"+e),a=Promise.resolve(d),t.cache.add(i,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class vm{constructor(){this.name=ze.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,i){const a=[];e.color=new Ee(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],on),e.opacity=r[3]}s.baseColorTexture!==void 0&&a.push(i.assignTexture(e,"map",s.baseColorTexture,tn))}return Promise.all(a)}}class _m{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class Mm{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(s,s)}return Promise.all(a)}}class xm{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Sm{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class Tm{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],on)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,tn)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class Em{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class bm{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const s=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(s[0],s[1],s[2],on),Promise.all(a)}}class Am{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_IOR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class ym{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const s=i.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(s[0],s[1],s[2],on),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,tn)),Promise.all(a)}}class wm{constructor(e){this.parser=e,this.name=ze.EXT_MATERIALS_BUMP}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class Im{constructor(e){this.parser=e,this.name=ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return xt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class Cm{constructor(e){this.parser=e,this.name=ze.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,a=i.textures[e];if(!a.extensions||!a.extensions[this.name])return null;const s=a.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class Rm{constructor(e){this.parser=e,this.name=ze.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=a.images[r.source];let l=i.textureLoader;if(o.uri){const d=i.options.manager.getHandler(o.uri);d!==null&&(l=d)}return i.loadTextureImage(e,r.source,l)}}class Dm{constructor(e){this.parser=e,this.name=ze.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=a.images[r.source];let l=i.textureLoader;if(o.uri){const d=i.options.manager.getHandler(o.uri);d!==null&&(l=d)}return i.loadTextureImage(e,r.source,l)}}class Pr{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=a.byteOffset||0,d=a.byteLength||0,h=a.count,u=a.byteStride,c=new Uint8Array(o,l,d);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,c,a.mode,a.filter).then(function(p){return p.buffer}):r.ready.then(function(){const p=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(p),h,u,c,a.mode,a.filter),p})})}else return null}}class Nm{constructor(e){this.name=ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const d of a.primitives)if(d.mode!==Zt.TRIANGLES&&d.mode!==Zt.TRIANGLE_STRIP&&d.mode!==Zt.TRIANGLE_FAN&&d.mode!==void 0)return null;const r=i.extensions[this.name].attributes,o=[],l={};for(const d in r)o.push(this.parser.getDependency("accessor",r[d]).then(h=>(l[d]=h,l[d])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(d=>{const h=d.pop(),u=h.isGroup?h.children:[h],c=d[0].count,p=[];for(const M of u){const b=new Bt,f=new J,m=new Ha,E=new J(1,1,1),y=new bc(M.geometry,M.material,c);for(let w=0;w<c;w++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&E.fromBufferAttribute(l.SCALE,w),y.setMatrixAt(w,b.compose(f,m,E));for(const w in l)if(w==="_COLOR_0"){const I=l[w];y.instanceColor=new Ac(I.array,I.itemSize,I.normalized)}else w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"&&M.geometry.setAttribute(w,l[w]);po.prototype.copy.call(y,M),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const Oo="glTF",_i=12,Lr={JSON:1313821514,BIN:5130562};class Pm{constructor(e){this.name=ze.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,_i),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Oo)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-_i,s=new DataView(e,_i);let r=0;for(;r<a;){const o=s.getUint32(r,!0);r+=4;const l=s.getUint32(r,!0);if(r+=4,l===Lr.JSON){const d=new Uint8Array(e,_i+r,o);this.content=i.decode(d)}else if(l===Lr.BIN){const d=_i+r;this.body=e.slice(d,d+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Lm{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},d={};for(const h in r){const u=La[h]||h.toLowerCase();o[u]=r[h]}for(const h in e.attributes){const u=La[h]||h.toLowerCase();if(r[h]!==void 0){const c=i.accessors[e.attributes[h]],p=ai[c.componentType];d[u]=p.name,l[u]=c.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,c){a.decodeDracoFile(h,function(p){for(const M in p.attributes){const b=p.attributes[M],f=l[M];f!==void 0&&(b.normalized=f)}u(p)},o,d,on,c)})})}}class Um{constructor(){this.name=ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Om{constructor(){this.name=ze.KHR_MESH_QUANTIZATION}}class Fo extends zc{constructor(e,t,i,a){super(e,t,i,a)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let r=0;r!==a;r++)t[r]=i[s+r];return t}interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,d=o*3,h=a-t,u=(i-t)/h,c=u*u,p=c*u,M=e*d,b=M-d,f=-2*p+3*c,m=p-c,E=1-f,y=m-c+u;for(let w=0;w!==o;w++){const I=r[b+w+o],A=r[b+w+l]*h,N=r[M+w+o],_=r[M+w]*h;s[w]=E*I+y*A+f*N+m*_}return s}}const Fm=new Ha;class Bm extends Fo{interpolate_(e,t,i,a){const s=super.interpolate_(e,t,i,a);return Fm.fromArray(s).normalize().toArray(s),s}}const Zt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ai={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ur={9728:Sn,9729:Dt,9984:Yr,9985:Fi,9986:Mi,9987:an},Or={33071:Vi,33648:Xr,10497:jn},Ma={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},La={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},km={CUBICSPLINE:void 0,LINEAR:go,STEP:Bc},xa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zm(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new yt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qt})),n.DefaultMaterial}function kn(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function un(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gm(n,e,t){let i=!1,a=!1,s=!1;for(let d=0,h=e.length;d<h;d++){const u=e[d];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(a=!0),u.COLOR_0!==void 0&&(s=!0),i&&a&&s)break}if(!i&&!a&&!s)return Promise.resolve(n);const r=[],o=[],l=[];for(let d=0,h=e.length;d<h;d++){const u=e[d];if(i){const c=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;r.push(c)}if(a){const c=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(c)}if(s){const c=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(c)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(d){const h=d[0],u=d[1],c=d[2];return i&&(n.morphAttributes.position=h),a&&(n.morphAttributes.normal=u),s&&(n.morphAttributes.color=c),n.morphTargetsRelative=!0,n})}function Hm(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vm(n){let e;const t=n.extensions&&n.extensions[ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sa(t.attributes):e=n.indices+":"+Sa(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,a=n.targets.length;i<a;i++)e+=":"+Sa(n.targets[i]);return e}function Sa(n){let e="";const t=Object.keys(n).sort();for(let i=0,a=t.length;i<a;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Ua(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Wm(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Xm=new Bt;class Ym{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);a=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||s&&r<98?this.textureLoader=new Va(this.options.manager):this.textureLoader=new yc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ho(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:i,userData:{}};return kn(s,o,a),un(o,a),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){const r=t[a].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let a=0,s=e.length;a<s;a++){const r=e[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const a=i.clone(),s=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[d,h]of r.children.entries())s(h,o.children[d])};return s(i,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=e(t[i]);if(a)return a}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const s=e(t[a]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let a=this.cache.get(i);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(i,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ze.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(s,r){i.load(bi.resolveURL(t.uri,a.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+a)})}loadAccessor(e){const t=this,i=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){const r=Ma[a.type],o=ai[a.componentType],l=a.normalized===!0,d=new o(a.count*r);return Promise.resolve(new sn(d,r,l))}const s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(r){const o=r[0],l=Ma[a.type],d=ai[a.componentType],h=d.BYTES_PER_ELEMENT,u=h*l,c=a.byteOffset||0,p=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,M=a.normalized===!0;let b,f;if(p&&p!==u){const m=Math.floor(c/p),E="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+m+":"+a.count;let y=t.cache.get(E);y||(b=new d(o,m*p,a.count*p/h),y=new wc(b,p/h),t.cache.add(E,y)),f=new kc(y,l,c%p/h,M)}else o===null?b=new d(a.count*l):b=new d(o,c,a.count*l),f=new sn(b,l,M);if(a.sparse!==void 0){const m=Ma.SCALAR,E=ai[a.sparse.indices.componentType],y=a.sparse.indices.byteOffset||0,w=a.sparse.values.byteOffset||0,I=new E(r[1],y,a.sparse.count*m),A=new d(r[2],w,a.sparse.count*l);o!==null&&(f=new sn(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let N=0,_=I.length;N<_;N++){const x=I[N];if(f.setX(x,A[N*l]),l>=2&&f.setY(x,A[N*l+1]),l>=3&&f.setZ(x,A[N*l+2]),l>=4&&f.setW(x,A[N*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=M}return f})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,r=t.images[s];let o=this.textureLoader;if(r.uri){const l=i.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const a=this,s=this.json,r=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const d=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const c=(s.samplers||{})[r.sampler]||{};return h.magFilter=Ur[c.magFilter]||Dt,h.minFilter=Ur[c.minFilter]||an,h.wrapS=Or[c.wrapS]||jn,h.wrapT=Or[c.wrapT]||jn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Sn&&h.minFilter!==Dt,a.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=d,d}loadImageSource(e,t){const i=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=a.images[e],o=self.URL||self.webkitURL;let l=r.uri||"",d=!1;if(r.bufferView!==void 0)l=i.getDependency("bufferView",r.bufferView).then(function(u){d=!0;const c=new Blob([u],{type:r.mimeType});return l=o.createObjectURL(c),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(c,p){let M=c;t.isImageBitmapLoader===!0&&(M=function(b){const f=new Ia(b);f.needsUpdate=!0,c(f)}),t.load(bi.resolveURL(u,s.path),M,void 0,p)})}).then(function(u){return d===!0&&o.revokeObjectURL(l),un(u,r),u.userData.mimeType=r.mimeType||Wm(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,a){const s=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),s.extensions[ze.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(r);r=s.extensions[ze.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,l)}}return a!==void 0&&(r.colorSpace=a),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Ic,fa.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Cc,fa.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(a||s||r){let o="ClonedMaterial:"+i.uuid+":";a&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),a&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return yt}loadMaterial(e){const t=this,i=this.json,a=this.extensions,s=i.materials[e];let r;const o={},l=s.extensions||{},d=[];if(l[ze.KHR_MATERIALS_UNLIT]){const u=a[ze.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),d.push(u.extendParams(o,s,t))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const c=u.baseColorFactor;o.color.setRGB(c[0],c[1],c[2],on),o.opacity=c[3]}u.baseColorTexture!==void 0&&d.push(t.assignTexture(o,"map",u.baseColorTexture,tn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(d.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),d.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(c){return c.getMaterialType&&c.getMaterialType(e)}),d.push(Promise.all(this._invokeAll(function(c){return c.extendMaterialParams&&c.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Kt);const h=s.alphaMode||xa.OPAQUE;if(h===xa.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===xa.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==$t&&(d.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Qe(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&r!==$t&&(d.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==$t){const u=s.emissiveFactor;o.emissive=new Ee().setRGB(u[0],u[1],u[2],on)}return s.emissiveTexture!==void 0&&r!==$t&&d.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,tn)),Promise.all(d).then(function(){const u=new r(o);return s.name&&(u.name=s.name),un(u,s),t.associations.set(u,{materials:e}),s.extensions&&kn(a,u,s),u})}createUniqueName(e){const t=Rc.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,a=this.primitiveCache;function s(o){return i[ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Fr(l,o,t)})}const r=[];for(let o=0,l=e.length;o<l;o++){const d=e[o],h=Vm(d),u=a[h];if(u)r.push(u.promise);else{let c;d.extensions&&d.extensions[ze.KHR_DRACO_MESH_COMPRESSION]?c=s(d):c=Fr(new ui,d,t),a[h]={primitive:d,promise:c},r.push(c)}}return Promise.all(r)}loadMesh(e){const t=this,i=this.json,a=this.extensions,s=i.meshes[e],r=s.primitives,o=[];for(let l=0,d=r.length;l<d;l++){const h=r[l].material===void 0?zm(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(l){const d=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,M=h.length;p<M;p++){const b=h[p],f=r[p];let m;const E=d[p];if(f.mode===Zt.TRIANGLES||f.mode===Zt.TRIANGLE_STRIP||f.mode===Zt.TRIANGLE_FAN||f.mode===void 0)m=s.isSkinnedMesh===!0?new Dc(b,E):new je(b,E),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===Zt.TRIANGLE_STRIP?m.geometry=Nr(m.geometry,uo):f.mode===Zt.TRIANGLE_FAN&&(m.geometry=Nr(m.geometry,Ra));else if(f.mode===Zt.LINES)m=new Nc(b,E);else if(f.mode===Zt.LINE_STRIP)m=new Pc(b,E);else if(f.mode===Zt.LINE_LOOP)m=new Lc(b,E);else if(f.mode===Zt.POINTS)m=new mo(b,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&Hm(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),un(m,s),f.extensions&&kn(a,m,f),t.assignFinalMaterial(m),u.push(m)}for(let p=0,M=u.length;p<M;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&kn(a,u[0],s),u[0];const c=new Pt;s.extensions&&kn(a,c,s),t.associations.set(c,{meshes:e});for(let p=0,M=u.length;p<M;p++)c.add(u[p]);return c})}loadCamera(e){let t;const i=this.json.cameras[e],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ii(gn.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new Zi(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),un(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let a=0,s=t.joints.length;a<s;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const s=a.pop(),r=a,o=[],l=[];for(let d=0,h=r.length;d<h;d++){const u=r[d];if(u){o.push(u);const c=new Bt;s!==null&&c.fromArray(s.array,d*16),l.push(c)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[d])}return new Uc(o,l)})}loadAnimation(e){const t=this.json,i=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,r=[],o=[],l=[],d=[],h=[];for(let u=0,c=a.channels.length;u<c;u++){const p=a.channels[u],M=a.samplers[p.sampler],b=p.target,f=b.node,m=a.parameters!==void 0?a.parameters[M.input]:M.input,E=a.parameters!==void 0?a.parameters[M.output]:M.output;b.node!==void 0&&(r.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",E)),d.push(M),h.push(b))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(d),Promise.all(h)]).then(function(u){const c=u[0],p=u[1],M=u[2],b=u[3],f=u[4],m=[];for(let y=0,w=c.length;y<w;y++){const I=c[y],A=p[y],N=M[y],_=b[y],x=f[y];if(I===void 0)continue;I.updateMatrix&&I.updateMatrix();const C=i._createAnimationTracks(I,A,N,_,x);if(C)for(let R=0;R<C.length;R++)m.push(C[R])}const E=new Oc(s,void 0,m);return un(E,a),E})}createNodeMesh(e){const t=this.json,i=this,a=t.nodes[e];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(s){const r=i._getNodeRef(i.meshCache,a.mesh,s);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,d=a.weights.length;l<d;l++)o.morphTargetInfluences[l]=a.weights[l]}),r})}loadNode(e){const t=this.json,i=this,a=t.nodes[e],s=i._loadNodeShallow(e),r=[],o=a.children||[];for(let d=0,h=o.length;d<h;d++)r.push(i.getDependency("node",o[d]));const l=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([s,Promise.all(r),l]).then(function(d){const h=d[0],u=d[1],c=d[2];c!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(c,Xm)});for(let p=0,M=u.length;p<M;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){const p=h.userData.pivot,M=u[0];h.pivot=new J().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],M.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?a.createUniqueName(s.name):"",o=[],l=a._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(a.getDependency("camera",s.camera).then(function(d){return a._getNodeRef(a.cameraCache,s.camera,d)})),a._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(e)}).forEach(function(d){o.push(d)}),this.nodeCache[e]=Promise.all(o).then(function(d){let h;if(s.isBone===!0?h=new Fc:d.length>1?h=new Pt:d.length===1?h=d[0]:h=new po,h!==d[0])for(let u=0,c=d.length;u<c;u++)h.add(d[u]);if(s.name&&(h.userData.name=s.name,h.name=r),un(h,s),s.extensions&&kn(i,h,s),s.matrix!==void 0){const u=new Bt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!a.associations.has(h))a.associations.set(h,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){const u=a.associations.get(h);a.associations.set(h,{...u})}return a.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],a=this,s=new Pt;i.name&&(s.name=a.createUniqueName(i.name)),un(s,i),i.extensions&&kn(t,s,i);const r=i.nodes||[],o=[];for(let l=0,d=r.length;l<d;l++)o.push(a.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const c=l[h];c.parent!==null?s.add(pm(c)):s.add(c)}const d=h=>{const u=new Map;for(const[c,p]of a.associations)(c instanceof fa||c instanceof Ia)&&u.set(c,p);return h.traverse(c=>{const p=a.associations.get(c);p!=null&&u.set(c,p)}),u};return a.associations=d(s),s})}_createAnimationTracks(e,t,i,a,s){const r=[],o=e.name?e.name:e.uuid,l=[];function d(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Cn[s.path]===Cn.weights?(d(e),e.isGroup&&e.children.forEach(d)):l.push(o);let h;switch(Cn[s.path]){case Cn.weights:h=tr;break;case Cn.rotation:h=nr;break;case Cn.translation:case Cn.scale:h=er;break;default:switch(i.itemSize){case 1:h=tr;break;case 2:case 3:default:h=er;break}break}const u=a.interpolation!==void 0?km[a.interpolation]:go,c=this._getArrayFromAccessor(i);for(let p=0,M=l.length;p<M;p++){const b=new h(l[p]+"."+Cn[s.path],t.array,c,u);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),r.push(b)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Ua(t.constructor),a=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)a[s]=t[s]*i;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const a=this instanceof nr?Bm:Fo;return new a(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function jm(n,e,t){const i=e.attributes,a=new nn;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,d=o.max;if(l!==void 0&&d!==void 0){if(a.set(new J(l[0],l[1],l[2]),new J(d[0],d[1],d[2])),o.normalized){const h=Ua(ai[o.componentType]);a.min.multiplyScalar(h),a.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new J,l=new J;for(let d=0,h=s.length;d<h;d++){const u=s[d];if(u.POSITION!==void 0){const c=t.json.accessors[u.POSITION],p=c.min,M=c.max;if(p!==void 0&&M!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(M[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(M[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(M[2]))),c.normalized){const b=Ua(ai[c.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}n.boundingBox=a;const r=new Gc;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,n.boundingSphere=r}function Fr(n,e,t){const i=e.attributes,a=[];function s(r,o){return t.getDependency("accessor",r).then(function(l){n.setAttribute(o,l)})}for(const r in i){const o=La[r]||r.toLowerCase();o in n.attributes||a.push(s(i[r],o))}if(e.indices!==void 0&&!n.index){const r=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});a.push(r)}return dt.workingColorSpace!==on&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),un(n,e),jm(n,e,t),Promise.all(a).then(function(){return e.targets!==void 0?Gm(n,e.targets,t):n})}class qm{constructor(e){this.onLoad=e,this.cache=new Map,this.width=512,this.height=256}getTexture(e,t){const i=this._makeKey(e),a=this.cache.get(i);if(a)return a;const s=document.createElement("canvas");s.width=this.width,s.height=this.height;const r=s.getContext("2d",{alpha:!1});t&&e.sticker?r.drawImage(t.image,0,0):this._drawLabel(r,e);const o=new hi(s);if(o.flipY=!1,o.colorSpace=tn,o.anisotropy=4,o.magFilter=Dt,o.minFilter=an,o.needsUpdate=!0,e.sticker||e.image){const l=new Image;l.onload=()=>{this.cache.get(i)===o&&(this._drawLabel(r,e,l),o.needsUpdate=!0,this.onLoad?.())},l.src=e.sticker?Ci(e.sticker):e.image}return this.cache.set(i,o),o}retainOnly(e){const t=new Set(e.map(i=>this._makeKey(i)));for(const[i,a]of this.cache.entries())t.has(i)||(a.dispose(),this.cache.delete(i))}_makeKey(e){return e.sticker?[e.id,e.sticker,e.code,e.preprinted].join("|"):[e.id||"",e.image||"",e.sticker||"",e.code||"",e.title||"",e.subtitle||"",e.category||"",e.year||"",e.accentColor||"",e.doiDisplay||"",e.badge||""].join("|")}_drawLabel(e,t,i){if(t.sticker&&i){if(e.drawImage(i,0,0,512,256),t.preprinted)return;e.save();const u=t.id==="contact"||t.id==="cv";e.fillStyle=u?"#071739":"#fff5d6",e.shadowColor=u?"#fffff0":"#171125",e.shadowBlur=2,e.font="italic 900 16px Arial Black, sans-serif",e.fillText("SUNAMI",13,19),e.textAlign="right",e.font="bold 16px Consolas, monospace",e.fillText(t.code,499,19),e.font="bold 13px Arial, sans-serif",e.fillText("© Z. SUN",499,247),e.restore();return}const a={about:["#ffb5bc","#a23f76"],research:["#9be4ff","#1553c8"],cv:["#abffbd","#068577"],works:["#ffd36d","#e44920"]},[s,r]=a[t.id]||["#ffeab0",t.accentColor],o="#16142b";if(e.save(),e.fillStyle=r,e.fillRect(0,0,512,256),i){const u=Math.max(512/i.width,256/i.height);e.drawImage(i,(512-i.width*u)/2,(256-i.height*u)/2,i.width*u,i.height*u)}else if(t.id==="about")e.save(),e.scale(1.72,1.45),sd(e.canvas),e.restore();else{e.strokeStyle=s,e.lineWidth=9,e.save(),e.translate(380,120),e.rotate(-.32);for(let u=0;u<10;u++)e.beginPath(),t.id==="research"?e.ellipse(0,0,58,164,u*.32,0,Math.PI*2):t.id==="cv"?e.rect(-110+u*13,-146+u*11,166,207):e.rect(-102,-102,204,204),e.stroke(),t.id!=="research"&&t.id!=="cv"&&(e.scale(.87,.87),e.rotate(.21));e.restore()}const l=e.createLinearGradient(0,0,0,256);l.addColorStop(0,"#09081811"),l.addColorStop(1,"#090818cc"),e.fillStyle=l,e.fillRect(0,0,512,256),e.fillStyle=s,e.fillRect(0,0,152,41),e.font="900 29px Consolas",e.fillStyle=o,e.fillText(t.code,14,30),e.transform(1,0,-.12,1,22,0);const d=t.title.replace(": "," ").split(" "),h=t.title.length>10&&d.length>1?[d.shift(),d.join(" ")]:[t.title];e.font="1000 "+(h.length===2?75:110)+"px Arial Black, sans-serif",e.lineWidth=13,e.lineJoin="round",h.forEach((u,c)=>{const p=209-73*(h.length-c-1);e.strokeStyle=o,e.strokeText(u,28,p,455),e.fillStyle="#fff6df",e.fillText(u,28,p,455)}),e.fillStyle=s,e.fillRect(30,228,454,9),e.restore()}dispose(){this.retainOnly([])}}const St=Object.freeze({id:"menu",title:"SUNAMI.TOP",code:"SUN-00",sticker:"textures/labels/menu-top.svg",prismatic:!0,shellTint:"#407d96",translucency:.95,accentColor:"#ffd879"});class Zm{constructor(e,t,i){this.finish=t,this.spec=e,this.inactiveDim=e.zzzArchiveFilter?.unselectedDimRatio??.42,this.root=new Pt,this.root.name="CartridgeShelfRoot",this.rowGroup=new Pt,this.rowGroup.name="ShelfRowGroup",this.root.add(this.rowGroup),this.loader=new ja,this.labelCache=new qm(i),this.sharedShellGeo=null,this.sharedShellAoMap=null,this.sharedLettering=null,this.sharedExtraParts=[],this.sharedLabelGeo=null,this.goldPinsMat=new yt({color:"#dfbc74",metalness:.76,roughness:.32}),this.railMat=new yt({color:"#191E2A",roughness:.45,metalness:.55}),this.railAccentMat=new $t({color:"#e9bf83"}),this.isFallback=!1,this.loaded=!1,this.modelFile="cartridge.glb",this.shelfY=1.15,this.railY=.965,this.spacingX=.51,this.span=4.36,this.baseScale=1,this.scrollX=0,this.targetScrollX=0,this.maxScrollX=0,this.slots=[],this.hitTargets=[],this.hoveredId=null,this.focusedId=null,this.insertedId=null,this.browseActive=!1,this.titlePreview=!1,this.railsGroup=new Pt,this.root.add(this.railsGroup),this._buildStaticRail(),this._buildShelfBackdropStrip(),this.flyingGroup=new Pt,this.flyingGroup.visible=!1,this.flyingShellMesh=null,this.flyingGoldMesh=null,this.flyingLabelMesh=null,this.flyingShellMat=new yt({color:"#333",roughness:.36,metalness:.14}),this.flyingLabelMat=t.label(),this.seatedGroup=new Pt,this.seatedGroup.visible=!1,this.seatedShellMesh=null,this.seatedGoldMesh=null,this.seatedLabelMesh=null,this.seatedShellMat=new yt({color:"#333",roughness:.36,metalness:.14}),this.seatedLabelMat=t.label(),this.seatedParent=null,t.install(this.flyingShellMat,"cart"),t.install(this.seatedShellMat,"cart"),this.insertAnim=null,this._tmpVec=new J,this._tmpColor=new Ee,this._whiteColor=new Ee("#ffffff"),this._dimColor=new Ee("#6a7080")}_buildStaticRail(){const e=new Tn(14,.052,.24),t=new je(e,this.railMat);t.position.set(0,this.railY,-.02),this.railsGroup.add(t);const i=new Tn(14,.008,.02),a=new je(i,this.railAccentMat);a.position.set(0,this.railY+.014,.105),this.railsGroup.add(a),this.railBounds=new nn().setFromObject(this.railsGroup),this.movingBounds=new nn}_buildShelfBackdropStrip(){const e=new en(14,.85),t=new wt({uniforms:{uTop:{value:new Ee("#090C12")},uBot:{value:new Ee("#040508")}},vertexShader:`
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
      `}),i=new je(e,t);i.position.set(0,this.railY+.425,-.22),i.visible=!0,this.root.add(i),this.backdropStrip=i}setMotionSpec(e){this.spec=e,this.railAccentMat.color.set("#e9bf83")}attachFlyingTo(e,t){this.bodyScene=t,this.topScene=e,e.add(this.flyingGroup)}async init(){if(this.loaded)return;const e=Ci(Hc);try{const t=await new Promise((i,a)=>{this.loader.load(e,i,void 0,a)});this._extractSharedGeometries(t.scene),this.isFallback=!1}catch{this._buildFallbackGeometries(),this.isFallback=!0}this.cardBounds=new nn;for(const t of[this.sharedShellGeo,this.sharedLabelGeo,...this.sharedExtraParts.map(i=>i.geo)])t&&(t.boundingBox||t.computeBoundingBox(),this.cardBounds.union(t.boundingBox));this._buildProxyMeshes(),this.loaded=!0}_extractSharedGeometries(e){e.updateMatrixWorld(!0);let t=null,i=null;const a=[];e.traverse(u=>{if(!u.isMesh)return;const c=String(u.material?.name||""),p=String(u.parent?.name||"");u.name==="CartLabel"||p==="CartLabel"||c.includes("Label")?i=u:c==="Mat_CartShell"||u.name==="CartShell"&&!t?t=u:a.push(u)});const s=new nn().setFromObject(e),r=s.getSize(new J),o=s.getCenter(new J),d=.475/Math.max(r.x,.01);this.finish.cardSpace.value.set(o.x,o.y,o.z,d);const h=u=>{const c=u.geometry.clone();return c.applyMatrix4(u.matrixWorld),c.translate(-o.x,-o.y,-o.z),c.scale(d,d,d),c.computeBoundingBox(),c};if(t&&(this.sharedShellGeo=h(t),this.sharedLettering=t.material.normalMap,this.sharedLettering&&(this.sharedLettering.channel=1,this.sharedLettering.anisotropy=4),t.material?.aoMap&&(this.sharedShellAoMap=t.material.aoMap,this.sharedShellAoMap.channel=0,this.sharedShellAoMap.flipY=!1,this.sharedShellAoMap.needsUpdate=!0)),this.sharedExtraParts=a.map(u=>{const c=String(u.material?.name||"");let p;c.includes("Gold")?p=this.goldPinsMat:(p=u.material.clone(),c==="Mat_CartCircuit"?(this.finish.circuit.value=p.map,p.map.anisotropy=4):c==="Mat_CartScrew"&&(p.envMapIntensity=1.65));const M=c==="Mat_CartCircuit"||c==="Mat_CartScrew"||c.includes("SlotCavity")||c.includes("Gold");return{geo:h(u),mat:p,ownedMat:p!==this.goldPinsMat,hiddenAtRest:M}}),i)this.sharedLabelGeo=h(i);else{const u=new en(.35,.175);u.translate(0,-.01,.02),this.sharedLabelGeo=u}this.sharedShellGeo||(this._buildFallbackGeometries(),this.isFallback=!0)}_buildFallbackGeometries(){this.sharedShellGeo=new Tn(.54,.32,.085);const e=new en(.4,.19);e.translate(0,.01,.044),this.sharedLabelGeo=e}_buildProxyMeshes(){for(const e of[this.flyingShellMat,this.seatedShellMat])e.normalMap=this.sharedLettering,e.normalScale.setScalar(.96);this.sharedShellAoMap&&(this.flyingShellMat.aoMap=this.sharedShellAoMap,this.flyingShellMat.aoMapIntensity=.72,this.flyingShellMat.needsUpdate=!0,this.seatedShellMat.aoMap=this.sharedShellAoMap,this.seatedShellMat.aoMapIntensity=.72,this.seatedShellMat.needsUpdate=!0),this.flyingShellMesh=new je(this.sharedShellGeo,this.flyingShellMat),this.flyingLabelMesh=new je(this.sharedLabelGeo,this.flyingLabelMat),this.flyingGroup.add(this.flyingShellMesh,this.flyingLabelMesh);for(const e of this.sharedExtraParts)this.flyingGroup.add(new je(e.geo,e.mat));this.seatedShellMesh=new je(this.sharedShellGeo,this.seatedShellMat),this.seatedLabelMesh=new je(this.sharedLabelGeo,this.seatedLabelMat),this.seatedGroup.add(this.seatedShellMesh,this.seatedLabelMesh);for(const e of this.sharedExtraParts)this.seatedGroup.add(new je(e.geo,e.mat))}resize(e){this.span=2.729*e;const t=Xi();this.rackFraction=t/innerHeight;const i=(a,s)=>2.729*(.5-a/innerHeight)*(1-s/4.2);this.phoneRow=t?i((t-9)/2,0):null,this.railsGroup.scale.set(1,t?.48:1,t?.25:1),this.railsGroup.position.y=t?i(t-5,.105*.25)-.48*(this.railY+.014):0,this.backdropStrip.position.y=.425+(t?i(t-3,-.22):this.railY),this.railBounds.setFromObject(this.railsGroup),this.slots.length&&this._layout(!0)}setCartridges(e){const t=[St,...e.filter(i=>i.id!==St.id)];if(t.length===this.slots.length&&t.every((i,a)=>i.id===this.slots[a].id)&&t.some((i,a)=>i.sticker!==this.slots[a].cartridge.sticker)){this.slots.forEach((i,a)=>{i.cartridge=t[a],i.labelMat.map=this.labelCache.getTexture(t[a],i.labelMat.map),i.id===this.insertedId&&this._copyLabel(this.seatedLabelMat,i.labelMat)}),this.labelCache.retainOnly(t),this.labelSweep=this.reducedMotion?null:performance.now();return}for(const i of this.slots)this.rowGroup.remove(i.pivot),i.shellMat.dispose(),i.labelMat.dispose();this.slots=[],this.hitTargets=[],this.labelCache.retainOnly(t);for(const[i,a]of t.entries()){const s=new Pt;s.name=`CartPivot_${a.id}`,s.visible=a.id!==this.insertedId;const r=new Ee(a.shellTint||"#50525a"),o=new yt({color:r.clone(),normalMap:this.sharedLettering,normalScale:new Qe(.96,.96),aoMap:this.sharedShellAoMap,aoMapIntensity:this.sharedShellAoMap?.72:0,roughness:.36,metalness:.12,emissive:new Ee(a.accentColor||"#E8F700"),emissiveIntensity:0});this.finish.install(o,"cart"),o.userData.resin.value=this.finish.circuit.value?a.translucency??0:0,o.userData.glitter.value=a.id===St.id?1:0;const l=this.labelCache.getTexture(a),d=this.finish.label(a.prismatic);d.map=l;let h=1;for(const M of a.id)h=Math.imul(16777619,h^M.charCodeAt(0));o.userData.offset.value=d.userData.offset.value=a.id===St.id?.798:(h>>>0)/2147483648-1;const u=new je(this.sharedShellGeo,o);u.userData.cartId=a.id,u.renderOrder=6,s.add(u);const c=[];for(const M of this.sharedExtraParts){const b=new je(M.geo,M.mat);b.userData.cartId=a.id,b.renderOrder=6,M.hiddenAtRest&&(b.visible=!1,c.push(b)),s.add(b)}const p=new je(this.sharedLabelGeo,d);p.userData.cartId=a.id,p.renderOrder=6,s.add(p),this.rowGroup.add(s),this.hitTargets.push(u,p),this.slots.push({id:a.id,cartridge:a,colIndex:i,pivot:s,shellMat:o,labelMat:d,hiddenDetailMeshes:c,baseShellColor:r,baseX:0,goalX:0,posX:0,velX:0,posY:0,velY:0,posZ:0,velZ:0,scl:1,velScl:0,rotX:0,velRotX:0,rotY:0,velRotY:0,rotZ:0,velRotZ:0,targetPosX:0,targetPosY:0,targetPosZ:0,targetScl:1,targetRotX:0,targetRotY:0,targetRotZ:0,delayRemainingMs:0,pendingTargets:null,dimFactor:1})}this._layout(!0)}get rackCards(){return this.slots.filter(e=>e.pivot.visible).map(e=>e.cartridge)}reserveReturn(){this.reserved=!0,this._layout()}setLanguageTray(e){this.languageOpen=e,e||this.labelCache.retainOnly(this.slots.map(t=>t.cartridge)),this._layout()}previewLanguage(e){const t=e&&this.languageOpen&&Ca().cover;for(const i of this.slots){if(i.id===St.id||!i.pivot.visible||t&&i.id!==(this.hoveredId||this.focusedId))continue;const a=e?{...i.cartridge,...Po(i.id,e)}:i.cartridge;i.labelMat.map=this.labelCache.getTexture(a,i.labelMat.map)}}_layout(e=!1){const t=this.slots.length-(this.insertedId&&!this.reserved?1:0),{size:i,right:a,cover:s,tray:r}=Ca(),o=this.languageOpen&&!s?r+5:0,l=.5-(i+a+3+o)/innerWidth,d=Math.min(.91,l+.49);this.spacingX=Math.min(.71,this.span*d/Math.max(1,t));const h=Math.min(0,this.span*l-t*this.spacingX/2);this.scaleGoal=Math.min(1.21,this.spacingX/.505),this.fanTravel=Math.max(this.spacingX*.13,this.span*l-h-(t-1)*this.spacingX/2-this.scaleGoal*.24),(e||this.reducedMotion)&&(this.baseScale=this.scaleGoal),this.shelfY=this.phoneRow??1.15-(1-this.baseScale)*.118;let u=0;for(const c of this.slots)c.pivot.visible=c.id!==this.insertedId,!(!this.reserved&&!c.pivot.visible)&&(c.colIndex=u++,c.goalX=h+(c.colIndex-(t-1)/2)*this.spacingX,(e||this.reducedMotion)&&(c.baseX=c.goalX,c.pivot.position.set(c.baseX,this.shelfY,0),c.pivot.scale.setScalar(this.baseScale),this._clearRail(c.pivot)));this.visibleHits=this.hitTargets.filter(c=>c.parent.visible),this._recomputeTargets()}getHitTargets(){return this.visibleHits}getCartridgeCount(){return this.rackCards.length}findById(e){return this.slots.find(t=>t.id===e)||null}getCanScroll(){return this.maxScrollX>.05}scrollShelf(e=1){if(this.maxScrollX<=.01)return;const t=this.spacingX;this.targetScrollX=We(this.targetScrollX-e*t,-this.maxScrollX,this.maxScrollX)}scrollToEnsureVisible(e){const t=this.findById(e);if(!t||this.maxScrollX<=.01)return;const i=t.baseX+this.targetScrollX,a=this.span*.455-this.spacingX/2;i>a?this.targetScrollX=We(this.targetScrollX-(i-a),-this.maxScrollX,this.maxScrollX):i<-a&&(this.targetScrollX=We(this.targetScrollX+(-a-i),-this.maxScrollX,this.maxScrollX))}setBrowseActive(e,{onTitle:t=!1}={}){const i=e&&t;this.browseActive===e&&this.titlePreview===i||(this.browseActive=!!e,this.titlePreview=i,e||(this.focusedId=null),this._recomputeTargets())}setHoveredId(e){const t=e||null;return this.hoveredId===t?!1:(this.hoveredId=t,this._recomputeTargets(),!0)}setFocusedId(e){const t=e||null;return this.focusedId===t?!1:(this.focusedId=t,t&&this.scrollToEnsureVisible(t),this._recomputeTargets(),!0)}getWorldCenterOf(e,t){const i=this.findById(e);return i?(i.pivot.getWorldPosition(t),t):t.set(0,this.shelfY,0)}_clearRail(e,t=0){e.updateMatrix();const i=this.movingBounds.copy(this.cardBounds).applyMatrix4(e.matrix),a=this.railBounds.max,s=a.y+.003-i.min.y,r=t*Math.max(0,a.z+.09-i.min.z);if(e.position.z+=r,s<=0||i.max.y<this.railBounds.min.y-.003)return;const o=gn.smoothstep(i.min.z+r,a.z+.004,a.z+.082);e.position.y+=s*(1-o)}_recomputeTargets(){const e=this.hoveredId||this.focusedId,t=e&&e!==this.insertedId?this.findById(e):null,i=this.spec.shelfHover||{},a=this.spec.stagger||{};for(const s of this.slots){let r=0,o=0,l=0,d=1,h=0,u=0,c=0,p=0,M=1;if(t&&this.browseActive)if(s.id===t.id){const b=s.baseX+this.targetScrollX,f=Math.max(0,this.span*.42-.47);if(r=We(b*.84,-f,f)-b,o=(this.titlePreview?-.3:-.425)-Math.max(0,this.baseScale-1)*.43,l=.45,d=Math.min(this.titlePreview?1.74:2.02,this.span*1.22),this.phoneRow!=null||Ot()&&!this.titlePreview){const E=this.phoneRow==null,y=E?.29:this.titlePreview?.225:.258;r=-b,o=2.729*(.5-y)*(1-l/4.2)-this.shelfY,d=Math.min(d,E?2.37-this.baseScale:1.9)}h=-.18,u=-.28,c=.155,p=0,M=1.1}else{const b=s.colIndex-t.colIndex,f=Math.abs(b);if(M=this.inactiveDim,d=1-.085*this.baseScale,o=-.019,u=.365*Math.sign(b),f<=(i.maxAffectedNeighbors||a.maxAffectedNeighbors||4)){const m=Math.pow(i.pushFalloff||a.pushFalloff||.58,f-1),E=(i.pushDistanceX||.16)*m;r=Math.sign(b)*Math.min(E,this.fanTravel),c=-Math.sign(b)*(i.neighborTiltZ||.05)*m,p=(i.neighborDelayMs||a.neighborDelayMs||33)*f}}else t?s.id===t.id?(o=-.06,l=.25,d=1.28,M=1.08):M=.72:this.browseActive&&(M=.88);s.targetDim=M,p>0?(s.delayRemainingMs=p,s.pendingTargets={tx:r,ty:o,tz:l,ts:d,trx:h,try_:u,trz:c}):(s.delayRemainingMs=0,s.pendingTargets=null,s.targetPosX=r,s.targetPosY=o,s.targetPosZ=l,s.targetScl=d,s.targetRotX=h,s.targetRotY=u,s.targetRotZ=c)}}startInsertRitual(e,t,i,a,s={}){const r=this.findById(e);if(!r)return null;this.releaseInsertedCartridge();const o=new J;r.pivot.getWorldPosition(o);const l=r.pivot.rotation.clone();let d=r.pivot.scale.x;return s.from&&(o.copy(s.from.pos),l.copy(s.from.rot),d=s.from.scale),this.flyingShellMat.userData.glitter.value=r.shellMat.userData.glitter.value,this.flyingShellMat.color.copy(r.baseShellColor),this.flyingShellMat.userData.resin.value=r.shellMat.userData.resin.value,this.flyingShellMat.emissive.set(r.cartridge.accentColor||"#E8F700"),this.flyingShellMat.emissiveIntensity=.01*this.flyingShellMat.userData.resin.value,this.flyingShellMat.userData.offset.value=r.shellMat.userData.offset.value,this._copyLabel(this.flyingLabelMat,r.labelMat),this.flyingGroup.position.copy(o),this.flyingGroup.rotation.copy(l),this.flyingGroup.scale.setScalar(d),this.topScene.add(this.flyingGroup),this.flyingGroup.visible=!0,this._selectPhysical(r,t),this.insertAnim={cartId:r.id,cart:r.cartridge,startPos:o,startRot:l,startScale:d,endPos:i.clone(),consolePitchRad:a,timeline:s.timeline,seatDone:!1,dropCueFired:!1},r.cartridge}_copyLabel(e,t){e.userData.offset.value=t.userData.offset.value,e.userData.prism.value=t.userData.prism.value,e.map=t.map,e.needsUpdate=!0}_selectPhysical(e,t,i=!1){this.insertedId=e.id,this.seatedParent=t,this.reserved=!1,this.seatedShellMat.color.copy(e.baseShellColor);for(const a of["resin","glitter","offset"])this.seatedShellMat.userData[a].value=e.shellMat.userData[a].value;this._copyLabel(this.seatedLabelMat,e.labelMat),this._layout(i)}seatImmediate(e,t,i=!0){const a=this.findById(e);a&&(this.releaseInsertedCartridge(),this._selectPhysical(a,t,i),t&&this._mountSeated(t))}releaseInsertedCartridge(){this.flyingGroup.visible=!1,this.seatedGroup.visible=!1,this.seatedGroup.removeFromParent(),this.insertAnim=null,this.insertedId=null}_mountSeated(e,t=null){if(!e)return;this.seatedGroup.parent!==e&&e.add(this.seatedGroup);const i=typeof e.userData?.seatedOffsetY=="number"?e.userData.seatedOffsetY:-.022,a=typeof e.userData?.seatedOffsetZ=="number"?e.userData.seatedOffsetZ:-.01,s=t??e.userData?.seatedScale??1.23;this.seatedGroup.position.set(0,i,a),this.seatedGroup.rotation.set(0,Math.PI,0),this.seatedGroup.scale.setScalar(s),this.seatedGroup.visible=!0}setShelfRenderOrder(e){for(const t of this.slots)t.pivot.traverse(i=>{i.isMesh&&(i.renderOrder=e)})}update(e,t,i,a=!1){this.finish.glintTime.value=this.reducedMotion?0:t;const s=this.reducedMotion?1:1-Math.exp(-10*e);this.scrollX=we(this.scrollX,this.targetScrollX,s),this.rowGroup.position.x=this.scrollX;const r=this.spec.shelfHover||{},o=r.stiffness||290,l=r.damping||22,d=r.mass||1,h=Math.min(e,.033),u=this.reducedMotion?1:1-Math.exp(-e*15),c=this.labelSweep==null?1/0:performance.now()-this.labelSweep,p=this.slots.length-2;(this.reducedMotion||a||c>300+p*48)&&(this.labelSweep=null);const M=(f,m)=>Math.abs(f-m)<1e-4?m:we(f,m,u);this.baseScale=M(this.baseScale,this.scaleGoal),this.shelfY=this.phoneRow??1.15-(1-this.baseScale)*.118;const b=this.hoveredId||this.focusedId;for(const f of this.slots){f.baseX=M(f.baseX,f.goalX),f.pendingTargets&&(f.delayRemainingMs-=this.reducedMotion?1/0:e*1e3,f.delayRemainingMs<=0&&(f.targetPosX=f.pendingTargets.tx,f.targetPosY=f.pendingTargets.ty,f.targetPosZ=f.pendingTargets.tz,f.targetScl=f.pendingTargets.ts,f.targetRotX=f.pendingTargets.trx,f.targetRotY=f.pendingTargets.try_,f.targetRotZ=f.pendingTargets.trz,f.pendingTargets=null)),f.velX+=((f.targetPosX-f.posX)*o-f.velX*l)/d*h,f.posX+=f.velX*h,f.velY+=((f.targetPosY-f.posY)*o-f.velY*l)/d*h,f.posY+=f.velY*h,f.velZ+=((f.targetPosZ-f.posZ)*o-f.velZ*l)/d*h,f.posZ+=f.velZ*h,f.velScl+=((f.targetScl-f.scl)*o-f.velScl*l)/d*h,f.scl+=f.velScl*h,f.velRotX+=((f.targetRotX-f.rotX)*o-f.velRotX*l)/d*h,f.rotX+=f.velRotX*h,f.velRotY+=((f.targetRotY-f.rotY)*o-f.velRotY*l)/d*h,f.rotY+=f.velRotY*h,f.velRotZ+=((f.targetRotZ-f.rotZ)*o-f.velRotZ*l)/d*h,f.rotZ+=f.velRotZ*h,this.reducedMotion&&(f.posX=f.targetPosX,f.posY=f.targetPosY,f.posZ=f.targetPosZ,f.rotX=f.targetRotX,f.rotY=f.targetRotY,f.rotZ=f.targetRotZ,f.scl=f.targetScl,f.velX=f.velY=f.velZ=f.velRotX=f.velRotY=f.velRotZ=f.velScl=0);const m=gn.smoothstep(f.posZ,0,.145),E=gn.smoothstep(f.posZ,.085,.31);f.pivot.position.set(f.baseX+f.posX,this.shelfY+Math.max(-.019,f.posY)+Math.min(0,f.posY+.019)*E,Math.max(-.03,f.posZ));const y=this.labelSweep==null||this.browseActive&&f.id===b?0:Math.sin(Math.PI*We((c-(p-f.colIndex)*48)/300,0,1));f.pivot.rotation.set(f.rotX-.14*y,f.rotY+.16*y,f.rotZ);const w=(f.scl-1)*(f.scl>1?E:1);f.pivot.scale.setScalar(Math.max(.2,this.baseScale+w)),this._clearRail(f.pivot,m);const I=a?this.inactiveDim:f.targetDim??1;f.dimFactor=we(f.dimFactor,I,this.reducedMotion?1:1-Math.exp(-e*12));const A=f.dimFactor+.19*y;this._tmpColor.copy(f.baseShellColor).multiplyScalar(Math.min(1.15,A)),f.shellMat.color.copy(this._tmpColor),f.labelMat.color.copy(this._whiteColor).multiplyScalar(A*A);const N=f.id===b&&this.browseActive;if(f.shellMat.emissiveIntensity=we(f.shellMat.emissiveIntensity,N?.01*f.shellMat.userData.resin.value:0,We(e*12,0,1)),f.hiddenDetailMeshes&&f.hiddenDetailMeshes.length){const _=N;for(let x=0;x<f.hiddenDetailMeshes.length;x++)f.hiddenDetailMeshes[x].visible=_}}if(this.insertAnim){const f=this.insertAnim,{elapsedMs:m=0,flipMs:E,dropMs:y,snapMs:w}=f.timeline,I=E,A=I+y,N=A+w;this.seatedParent&&this.seatedParent.getWorldPosition(f.endPos);let _=1.23,x=-.022,C=-.01;this.seatedParent&&(this.seatedParent.getWorldScale(this._tmpVec),_=this._tmpVec.x*(this.seatedParent.userData?.seatedScale??1.23),x=(this.seatedParent.userData?.seatedOffsetY??-.022)*this._tmpVec.y,C=(this.seatedParent.userData?.seatedOffsetZ??-.01)*this._tmpVec.z);const R=Math.cos(f.consolePitchRad),U=Math.sin(f.consolePitchRad),X=-Math.sin(f.consolePitchRad),V=Math.cos(f.consolePitchRad),O=f.endPos.x,B=f.endPos.y+R*x+X*C,G=f.endPos.z+U*x+V*C,K=O,le=.155*_-x,xe=B+R*le,Ie=G+U*le;if(m<I){const Se=We(m/E,0,1);if(f.turn){f.turn(Se),i?.("cart_flip_insert",Se);return}const De=Pn(Se),$e=Math.sin(Se*Math.PI)*.45;this.flyingGroup.position.set(we(f.startPos.x,K,De),we(f.startPos.y,xe,De),we(f.startPos.z,Ie,De)+$e),this.flyingGroup.rotation.set(we(f.startRot.x,f.consolePitchRad,De),we(f.startRot.y,Math.PI,De),we(f.startRot.z,0,De)),this.flyingGroup.scale.setScalar(we(f.startScale,_,De)),this._clearRail(this.flyingGroup),i&&i("cart_flip_insert",Se)}else if(m<A){f.dropCueFired||(this.bodyScene.add(this.flyingGroup),f.dropCueFired=!0,i&&i("drop_start",0));const Se=We((m-I)/y,0,1),De=Pn(Se);this.flyingGroup.position.set(we(K,O,De),we(xe,B,De),we(Ie,G,De)),this.flyingGroup.rotation.set(f.consolePitchRad,Math.PI,0),this.flyingGroup.scale.setScalar(_),i&&i("cart_drop",Se)}else if(m<N){const Se=We((m-A)/w,0,1),De=Math.sin(Se*Math.PI)*.008*_;this.flyingGroup.position.set(O,B+R*De,G+U*De),this.flyingGroup.rotation.set(f.consolePitchRad,Math.PI,0),this.flyingGroup.scale.setScalar(_),this.flyingShellMat.emissiveIntensity=(1-Se)*.018*this.flyingShellMat.userData.resin.value,i&&i("cart_seat_snap",Se)}else f.seatDone||(f.seatDone=!0,this.flyingGroup.visible=!1,this._mountSeated(this.seatedParent),this.insertAnim=null,i&&i("cart_seated_done",1))}}getLoadedInfo(){return{modelFile:this.isFallback?"fallback-cartridge":this.modelFile,isFallback:this.isFallback}}dispose(){for(const e of this.slots)e.shellMat.dispose(),e.labelMat.dispose();this.slots=[],this.hitTargets=[],this.sharedShellGeo&&this.sharedShellGeo.dispose(),this.sharedShellAoMap&&this.sharedShellAoMap.dispose(),this.sharedLettering?.dispose(),this.finish.circuit.value?.dispose(),this.finish.circuit.value=null;for(const e of this.sharedExtraParts)e.geo.dispose(),e.ownedMat&&(e.mat.map&&e.mat.map!==this.finish.circuit.value&&e.mat.map.dispose(),e.mat.dispose());this.sharedExtraParts=[],this.sharedLabelGeo&&this.sharedLabelGeo.dispose(),this.backdropStrip&&(this.backdropStrip.geometry.dispose(),this.backdropStrip.material.dispose()),this.railsGroup.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()}),this.goldPinsMat.dispose(),this.railMat.dispose(),this.railAccentMat.dispose(),this.flyingShellMat.dispose(),this.flyingLabelMat.dispose(),this.seatedShellMat.dispose(),this.seatedLabelMat.dispose(),this.labelCache.dispose()}}function Km(n){const e=new wt({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{seconds:{value:0}},vertexShader:`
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
      }`}),t=new je(new en(1.4,.84),e);return t.name="Contact breath",t.renderOrder=32,t.visible=!1,n.add(t),t}function Qm(n,e,t,i){n.visible=!0,n.material.uniforms.seconds.value=i/1e3,n.position.set(0,t.min.y+.009,0).applyQuaternion(e.quaternion).multiply(e.scale).add(e.position),n.rotation.z=e.rotation.z,n.scale.setScalar((t.max.x-t.min.x)*e.scale.x)}function Xn(n){return{pos:n.position.clone(),rot:n.rotation.clone(),scale:n.scale.x}}const vn=n=>Pn(We(n,0,1));function Gi(n,e,t=!1){const i=n.consoleRig;t&&!n.mist&&(n.mist=Km(n.shelfScene),n.renderer.compile(n.mist,n.camera,n.shelfScene)),n.effects.cancel(),n.viewTween=null,n.peek=null,n.returning=!1,n._setHoveredId(null),n.shelf.setBrowseActive(!1),t||n.shelf.reserveReturn();const a=n.motionSpec.shelfHover?.consolePitchDeg??54,s=new J,r=new Ai,o=n.handoff.computeBrowseConsolePose(i,n.camera,a,s,r);n.transitionState={mode:"extract",targetId:e,repair:t,startWallMs:performance.now(),duration:Wa(n.experiments.swapSpeed).extractMs,origin:Xn(i.root),pos:s,rot:r,scale:o,seatY:n.shelf.seatedGroup.position.y},n.state="transition",n.phase="cart_eject",n.screenRenderer.begin("off"),n.shellMaterials.setLedState("off",n._elapsedSec),n._emitState(n.state,{phase:n.phase,sectionId:e})}function $m(n,e,t){const i=t*930/e.duration,{shelf:a,consoleRig:s}=n,r=a.seatedGroup,o=s.root,l=s.getSlotMount(),d=a.findById(a.insertedId),h=vn(i/310);if(o.position.lerpVectors(e.origin.pos,e.pos,h),o.scale.setScalar(we(e.origin.scale,e.scale,h)),o.rotation.set(we(e.origin.rot.x,e.rot.x,h),e.origin.rot.y*(1-h),e.origin.rot.z*(1-h)),i<245)return;if(e.pulled||(e.pulled=!0,n.onAudioCue("eject")),!e.free){if(r.position.y=we(e.seatY,.155*l.userData.seatedScale,vn((i-245)/260)),i<505)return;a.topScene.attach(r),e.free=Xn(r),e.free.rot.set(e.rot.x,Math.PI,0)}if(a.insertedId===St.id){const p=We((i-505)/650,0,1);return e.targetId?(qa(n,e,p),p<1?void 0:(a.releaseInsertedCartridge(),n.transitionState=null,n.openSection(e.targetId))):Br(n,e,p)}const u=We((i-505)/425,0,1),c=vn(u);if(!e.turn||e.aspect!==n.camera.aspect){const p=d.pivot.getWorldPosition(new J);let M=d.pivot.getWorldScale(n._tmpVecB).x;e.aspect=n.camera.aspect,e.repair&&(p.set(0,e.aspect<.82?.34:.51,.48),M=Math.min(2.97,e.aspect*4));const b=f=>{r.position.lerpVectors(e.free.pos,p,f),r.position.z+=.31*Math.sin(Math.PI*f),r.rotation.set(we(e.free.rot.x,e.repair?-.66:0,f),Math.PI*(1-f),0),r.scale.setScalar(we(e.free.scale,M,f)),a._clearRail(r,Jt.evenTurn?We((r.position.z-.01)/.2,0,1):Math.sin(Math.PI*f))};e.turn=Jt.evenTurn?Lo(r,a.cardBounds,n.camera,b):b}if(e.turn(Jt.evenTurn?u:c),e.repair){const p=n.handoff.computeBootConsolePose(s,n.camera,n._tmpVecB,n._targetConsoleRot);n._tmpVecB.y=-.57,o.position.lerpVectors(e.pos,n._tmpVecB,c),o.rotation.x=e.rot.x*(1-c);const M=n.camera.aspect<.82,b=p*(M?1.04:.71);o.scale.setScalar(we(e.scale,b,c))}if(!(c<1)){if(e.repair){n._contact("contact_pins");return}a.releaseInsertedCartridge(),n.transitionState=null,e.targetId?n.openSection(e.targetId):Br(n,e,1)}}function qa(n,e,t){const{shelf:i,camera:{aspect:a}}=n,s=i.seatedGroup,r=vn(t/.58),o=vn((t-.64)/.36),l=vn((t-.34)/.51),d=1-(1-o)**3,h=i.findById(St.id),u=e.pickup??Xn(h.pivot);s.position.copy(e.free.pos),s.position.x=we(e.free.pos.x,-(.07+.13*l)*Math.min(1,a),r),s.position.y=we(e.free.pos.y,.365+.04*l,r),s.position.z=we(e.free.pos.z,.76,r),s.position.lerp(u.pos,o),s.rotation.set(we(e.free.rot.x,-.18+.16*l,r)*(1-d),we(Math.PI,.16-.31*l,r)*(1-d),(.08+.12*l)*r*(1-d));const c=we(e.free.scale,Math.min(2.84,3.45*a),r),p=u.scale*(1-.15*gn.smoothstep(1-o,0,.18));s.scale.setScalar(we(c,p,d)),i._clearRail(s,We((s.position.z-.01)/.2,0,1))}function Br(n,e,t){const{shelf:i,consoleRig:a}=n,s=a.getSlotMount();n.screenRenderer.prepareLoadCard(St);const r=Xn(i.findById(St.id).pivot);i.insertedId!==St.id&&(i.seatImmediate(St.id,s,!1),e.seatY=i.seatedGroup.position.y,i.seatedGroup.position.y=.155*s.userData.seatedScale,i.topScene.attach(i.seatedGroup),e.free=Xn(i.seatedGroup),e.free.rot.set(e.rot.x,Math.PI,0));const{bootMs:o,labelMs:l}=Wa(n.experiments.swapSpeed),d=n.transitionState={mode:"menu",targetId:null,cart:St,free:e.free,seatY:e.seatY,pickup:r,origin:Xn(a.root),duration:e.duration,bootMs:o,labelMs:l,startWallMs:performance.now()-460*(1-t)*e.duration/930};qa(n,d,t),n.phase="menu_insert",n._emitState("transition",{phase:n.phase})}function Jm(n,e,t){const i=t*930/e.duration;if(i<460)return qa(n,e,1-i/460);const{shelf:a,consoleRig:s}=n,r=s.getSlotMount();if(e.docked||(a._mountSeated(r),e.docked=!0,n.onAudioCue("slide")),a.seatedGroup.position.y=we(.155*r.userData.seatedScale,e.seatY,vn((i-460)/220)),i<680)return;e.struck||(e.struck=!0,n.onAudioCue("insert"),n.shellMaterials.setLedState("idle",n._elapsedSec));const o=vn((i-680)/250),l=n._cartridgePose(e,t-e.duration,n._tmpVecB);s.root.position.lerpVectors(e.origin.pos,n._tmpVecB,o),s.root.rotation.x=we(e.origin.rot.x,n._targetConsoleRot.x,o),s.root.scale.setScalar(we(e.origin.scale,l,o)),n._advanceCartridgeBoot(e,t-e.duration)}function eg(n,e,t){if(n.phase==="contact_fail"){if(t<325)return;if(e.ejectAt==null){const r=n.onAudioCue("not-again")||0;e.ejectAt=t+Math.max(760,r+120)}t>=e.ejectAt&&Gi(n,"contact",!0);return}const{shelf:i}=n,a=i.seatedGroup;if(n.phase==="contact_pins"){a.rotation.x=-.66-.12*vn(t/420),t>=610&&n._contact("contact_blow");return}if(n.phase!=="contact_blow")return;const s=We(t/900,0,1);e.startPitch==null&&(e.startPitch=a.rotation.x),a.rotation.x=e.startPitch-.105*Math.sin(Math.PI*s)+.12*vn((t-520)/380),a.rotation.z=.024*Math.sin(2*Math.PI*s),Qm(n.mist,a,i.cardBounds,t),!(s<1)&&(n.contactClean=!0,n.openSection("contact",{from:Xn(a)}))}const Za=`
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
`,Bo=`
  float lines(vec2 uv){
    vec2 dist=abs(fract(uv+.5)-.5)/max(fwidth(uv),.001);
    return 1.-smoothstep(.05,1.,min(dist.x,dist.y));
  }
  float gridAt(vec2 m){return .4*lines(m)+.72*lines(m/5.);}
`,tg="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMTI1NCAxMjU0IiB3aWR0aD0iMTI1NCIgaGVpZ2h0PSIxMjU0Ij4NCiAgPHRpdGxlPlN1bmFtaSBQb3dlciDCtyBBQSBhbGthbGluZSDCtyBmbGF0IHNsZWV2ZTwvdGl0bGU+DQogIDxkZWZzPg0KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZm9pbCIgeDI9IjEiIHkyPSIwIj4NCiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiNmMDkwMTQiLz48c3RvcCBvZmZzZXQ9Ii4zNSIgc3RvcC1jb2xvcj0iI2ZmYmUyMSIvPjxzdG9wIG9mZnNldD0iLjkyIiBzdG9wLWNvbG9yPSIjZmZjYzM1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZGU3OTA2Ii8+DQogICAgPC9saW5lYXJHcmFkaWVudD4NCiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJsdWUiIHgyPSIxIiB5Mj0iLjE1Ij4NCiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwYzIzOGEiLz48c3RvcCBvZmZzZXQ9Ii40NSIgc3RvcC1jb2xvcj0iIzE3NGZlZCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzA2MzNjNCIvPg0KICAgIDwvbGluZWFyR3JhZGllbnQ+DQogICAgPGcgaWQ9ImxvZ28iIGZpbGwtcnVsZT0iZXZlbm9kZCI+DQogICAgICA8cGF0aCBkPSJNMTUxIDQ1MyAzMzUgMzI3IDE3MCAzMjkgMjY3IDIyMiA1MDkgMTgyIDI3NSAyOTFIMzk3TDQwOSAzMjIgMzk2IDM1MlEzODMgMzg0IDM0NyAzOTVaIi8+DQogICAgICA8cGF0aCBkPSJNNDUxIDIzNUg1MDBMNDYwIDM0NFE0NTQgMzYwIDQ2OCAzNjBINDkyUTUwNiAzNjAgNTExIDM0N0w1NTYgMjM1SDYwNkw1NTggMzY3UTU0MiA0MTEgNDkxIDQxMUg0MzJRMzg4IDQxMSA0MDMgMzY1WiIvPg0KICAgICAgPHBhdGggZD0iTTU2MCA0MTAgNjIyIDIzNUg2NjJMNjg1IDMyMiA3MTggMjM1SDc2N0w3MDUgNDEwSDY2Mkw2MzYgMzE2IDYwOCA0MTBaIi8+DQogICAgICA8cGF0aCBkPSJNNzA2IDQxMFE3NTcgMzExIDgyNiAyMzVIODgyTDg3OSA0MTBIODI5TDgzMiAzNzJINzgxTDc2MSA0MTBaTTgwMiAzMzJIODM0TDgzOSAyNzFaIi8+DQogICAgICA8cGF0aCBkPSJNODgyIDQxMCA5MzggMjM1SDk4OUwxMDA0IDMxMSAxMDc5IDIzNEgxMTMxTDEwNzEgNDEwSDEwMTlMMTA0MyAzMjYgOTc2IDM5OCA5NTMgMzI2IDkyNyA0MTBaIi8+DQogICAgICA8cGF0aCBkPSJNMTA4NSA0MDkgMTE0NSAyMzRIMTE5NUwxMTM1IDQwNloiLz4NCiAgICA8L2c+DQogICAgPHBhdGggaWQ9InBsdXMiIGQ9Ik0tNTIgLTE1SC0xNVYtNTJIMTVWLTE1SDUyVjE1SDE1VjUySC0xNVYxNUgtNTJaIi8+DQogICAgPHBhdGggaWQ9IkEiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTAgOTYgNTAgMEg3OEw4MyA5Nkg1OVY3NkgzNEwyNCA5NlpNNDQgNTZINTlMNTggMjNaIi8+DQogICAgPHBhdGggaWQ9InN0cmlwZXMiIHN0cm9rZT0iI2ZmZDM0NiIgc3Ryb2tlLXdpZHRoPSI2IiBkPSJNMTUxIDBIMTIyME0xNTEgMjJIMTIyME0xNTEgNDRIMTIyMCIvPg0KICAgIDxwYXR0ZXJuIGlkPSJiYXJzIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB3aWR0aD0iNzEiIGhlaWdodD0iOTAiPg0KICAgICAgPHBhdGggZmlsbD0iIzBhMTAyNCIgZD0iTTAgMGg0djkwSDB6TTYgMGg4djkwSDZ6TTE4IDBoMnY5MEgxOHpNMjMgMGg3djkwSDIzek0zOCAwaDN2OTBIMzh6TTQ0IDBoM3Y5MEg0NHpNNTEgMGgxMXY5MEg1MXpNNjYgMGgydjkwSDY2eiIvPg0KICAgIDwvcGF0dGVybj4NCiAgPC9kZWZzPg0KICA8cGF0aCBmaWxsPSIjMDgwZTMyIiBkPSJNMCAwSDEyNTRWMTI1NEgwWiIvPg0KICA8cGF0aCBmaWxsPSJ1cmwoI2ZvaWwpIiBkPSJNMCAwSDE1MlYxMjU0SDBaIi8+DQogIDxwYXRoIGZpbGw9IiNmZmRmNzMiIGQ9Ik0xNDEgMEgxNDZWMTI1NEgxNDFaIi8+DQogIDx1c2UgeGxpbms6aHJlZj0iI3BsdXMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgyIDM1Mykgc2NhbGUoLjg2KSIgZmlsbD0iIzA1MGExNyIvPg0KICA8dXNlIHhsaW5rOmhyZWY9IiNwbHVzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4MiA4NzUpIHNjYWxlKC44NikiIGZpbGw9IiMwNTBhMTciLz4NCiAgPHVzZSB4bGluazpocmVmPSIjc3RyaXBlcyIgeT0iMTA0Ii8+DQogIDx1c2UgeGxpbms6aHJlZj0iI3N0cmlwZXMiIHk9IjY0NSIvPg0KICA8cGF0aCBmaWxsPSJ1cmwoI2JsdWUpIiBkPSJNNDMwIDIzNFE3NDYgOTQgMTIyMCAxNVYzOVE4NjYgOTkgNjE0IDI1M1pNMTUxIDUwMFEyMDcgNjQyIDcwOCA1ODJMMTUxIDY0M1pNMTUxIDgxM1E1NTYgNjc2IDEyMjAgNzA1VjczMFE3MDAgNjkxIDE1MSA4MzRaIi8+DQogIDx1c2UgeGxpbms6aHJlZj0iI2xvZ28iIGZpbGw9IiNmZmZkZjMiLz4NCiAgPCEtLSBBTEtBTElORSAtLT4NCiAgPGcgZmlsbD0iI2ZmY2MyYiIgZmlsbC1ydWxlPSJldmVub2RkIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNzYgNDMyKSBza2V3WCgtMTYpIj4NCiAgICA8cGF0aCBkPSJNMTIgNDQgNDAgMEg1Nkw3NSA0NEg1OUw1NCAzNUgzNEwyOCA0NFpNNDAgMjZINTFMNDcgMTNaTTExMiAwSDEyNlYzNEgxNTNWNDRIMTEyWk0xOTIgMEgyMDZWMThMMjI4IDBIMjQ2TDIyMSAyMCAyMzggNDRIMjIwTDIwOCAyNyAyMDYgMjhWNDRIMTkyWiIvPg0KICAgIDxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI2MikiIGQ9Ik0xMiA0NCA0MCAwSDU2TDc1IDQ0SDU5TDU0IDM1SDM0TDI4IDQ0Wk00MCAyNkg1MUw0NyAxM1pNMTEyIDBIMTI2VjM0SDE1M1Y0NEgxMTJaIi8+DQogICAgPHBhdGggZD0iTTQ1MyAwSDQ2OFY0NEg0NTNaTTUwNSA0NFYwSDUyMEw1MzkgMjVWMEg1NTJWNDRINTM4TDUxOCAxOFY0NFpNNjAwIDBINjQ2VjEwSDYxNFYxN0g2NDJWMjdINjE0VjM0SDY0N1Y0NEg2MDBaIi8+DQogIDwvZz4NCiAgPGcgZmlsbD0iI2ZmZmRmMyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjY1IDUwMykgc2tld1goLTgpIHNjYWxlKC40NiAuNDIpIj4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNBIi8+PHVzZSB4bGluazpocmVmPSIjQSIgeD0iOTgiLz4NCiAgICA8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0zMDYgMEgzMzFWNzVIMzcwVjk2SDMwNlpNMzgzIDBINDMyUTQ2OCAwIDQ2MyAzNFE0NjEgNTMgNDQ1IDYwTDQ2MyA5Nkg0MzZMNDIxIDY1SDQwOFY5NkgzODNaTTQwOCAyMFY0Nkg0MjlRNDQ3IDMyIDQzMyAyMFpNNTUyIDYgNTQzIDI2UTUwOCAxMCA1MDIgNDJDNTc4IDEwIDU3NiAxMDIgNTE5IDk4UTQ2MyA5NiA0ODIgMzNRNDk2LTEzIDU1MiA2Wk01MDUgNjdDNTA2IDg4IDUzOSA4MSA1MzcgNjNDNTM1IDQ4IDUwNiA1MiA1MDUgNjdaTTY5MSAwSDcxNVY5Nkg2OTBWMjlMNjcwIDQwVjE3Wk03NDAgNzRINzYyVjk2SDc0MFpNNzk5IDBIODYyVjIxSDgxNUw4MTEgMzhDODk1IDE2IDg2NiAxMjMgNzg0IDkxTDc5MyA3MkM4NDggOTUgODUyIDM2IDgwMiA1N0w3ODcgNTFaTTg3OSAwSDkwNUw5MTYgNjUgOTUwIDBIOTc3TDkyNyA5Nkg4OTlaIi8+DQogIDwvZz4NCiAgPHBhdGggZmlsbD0iI2ZmYmQyMCIgZD0iTTY5MiA1OTYgMTIyMCAzNjMgMTA0NSA1MjIgMTIyMCA0NzAgNzgyIDcwNyA4NjggNjI4IDUwMSA3MTYgOTE4IDU4NSA4OTEgNjE3IDk5MyA1MTlaIi8+DQogIDxwYXRoIGZpbGw9IiNlZDM5MjAiIGQ9Ik05NjAgNjIyIDEyMjAgNTQxVjU3NloiLz4NCiAgPGcgZmlsbD0iI2ZmZmVmMyI+DQogICAgPHVzZSB4bGluazpocmVmPSIjbG9nbyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjA1IDcxMikgc2NhbGUoLjU1IC40NSkiLz4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNBIiB4PSI4OTgiIHk9IjgzNSIvPjx1c2UgeGxpbms6aHJlZj0iI0EiIHg9Ijk4MiIgeT0iODM1Ii8+DQogICAgPGcgc3Ryb2tlPSIjZmZmZWYzIiBzdHJva2Utd2lkdGg9IjYiIGZpbGw9Im5vbmUiPjxjaXJjbGUgY3g9IjIzNCIgY3k9Ijg4MiIgcj0iNDAiLz48Y2lyY2xlIGN4PSIxMTQxIiBjeT0iODgyIiByPSI0MCIvPjwvZz4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNwbHVzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMzQgODgyKSBzY2FsZSguNDcpIi8+DQogICAgPHBhdGggZD0iTTExMTUgODc1SDExNjdWODg5SDExMTVaIi8+DQogIDwvZz4NCiAgPHBhdGggZmlsbD0iI2U5MzIxNSIgZD0iTTMxOSA5NTIgMzcyIDkwN0g3NTlMNzI5IDk1MlpNNzQxIDk1MiA3NzEgOTA3SDc5MEw3NjAgOTUyWk03NzEgOTUyIDgwMSA5MDdIODE1TDc4NSA5NTJaTTc5NiA5NTIgODI2IDkwN0g4MzhMODA4IDk1MloiLz4NCiAgPGcgZmlsbD0iI2ZmZGMzNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDA0IDkxMykgc2tld1goLTIzKSBzY2FsZSgxLjIxIDEpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPg0KICAgIDxwYXRoIGQ9Ik0wIDBIMjNRNDQgMCA0MSAxMlE0MCAyNCAyMiAyNEgxMVYzMkgwWk0xMSA3VjE3SDIyUTM1IDEyIDI0IDdaTTY0IDE2QzY0LTcgMTA3LTcgMTA3IDE2UzY0IDM5IDY0IDE2Wk03NSAxNkM3NSAyOSA5NiAyOSA5NiAxNlM3NSAzIDc1IDE2Wk0xMjMgMEgxMzVMMTM5IDIwIDE0NyAwSDE1N0wxNjEgMjAgMTY5IDBIMTgxTDE2NiAzMkgxNTNMMTUwIDE0IDE0MyAzMkgxMjlaTTE5OSAwSDIzMVY3SDIwOVYxMkgyMjhWMTlIMjA5VjI1SDIzMVYzMkgxOTlaTTI0OCAwSDI3M0MyOTIgMCAyOTMgMTkgMjc5IDIxTDI4OSAzMkgyNzZMMjY3IDIySDI1OVYzMkgyNDhaTTI1OSA3VjE1SDI3MVEyODIgMTEgMjcxIDdaIi8+DQogIDwvZz4NCiAgPHBhdGggc3Ryb2tlPSIjZmZjNjI3IiBzdHJva2Utd2lkdGg9IjUiIGQ9Ik0xNTEgOTk1SDEyMjBNMTUxIDEyMjZIMTIyMCIvPg0KICA8ZyBmaWxsPSIjZWZmMmY3IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiPg0KICAgIDwhLS0gTm90byBTYW5zIEpQIEJsYWNrLCBvdXRsaW5lZCB0byBrZWVwIHRoZSBzbWFsbCBwcmludCBvbiB0aGUgZm9pbCBpbmRlcGVuZGVudCBvZiBzeXN0ZW0gZm9udHMuIC0tPgogICAgPGcgYXJpYS1sYWJlbD0i44Ki44Or44Kr44Oq5Lm+6Zu75rGgIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNjYgMTA5OCkgc2NhbGUoMC4xMDIgLTAuMTA5KSI+DQogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwKSIgZD0iTTk2OCA2NzdROTU5IDY2NiA5NDUgNjQ4UTkzMSA2MjkgOTIzIDYxN1E4OTggNTc1IDg2MCA1MjRRODIxIDQ3MiA3NzcgNDI0UTczMiAzNzYgNjg3IDM0M0w1NjIgNDQzUTU5MCA0NjEgNjE2IDQ4M1E2NDIgNTA0IDY2NCA1MjdRNjg2IDU1MCA3MDMgNTcxUTcxOSA1OTIgNzI3IDYwOFE3MTUgNjA4IDY4NyA2MDhRNjU4IDYwOCA2MTggNjA4UTU3OCA2MDggNTMyIDYwOFE0ODYgNjA4IDQ0MCA2MDhRMzk0IDYwOCAzNTMgNjA4UTMxMSA2MDggMjgwIDYwOFEyNDggNjA4IDIzMyA2MDhRMjAwIDYwOCAxNzMgNjA2UTE0NSA2MDQgMTA2IDYwMEwxMDYgNzY3UTEzNyA3NjMgMTY5IDc2MFEyMDAgNzU2IDIzMyA3NTZRMjQ4IDc1NiAyODEgNzU2UTMxNCA3NTYgMzU4IDc1NlE0MDIgNzU2IDQ1MiA3NTZRNTAxIDc1NiA1NTAgNzU2UTU5OSA3NTYgNjQxIDc1NlE2ODMgNzU2IDcxMyA3NTZRNzQyIDc1NiA3NTIgNzU2UTc2OSA3NTYgNzkzIDc1N1E4MTcgNzU4IDg0MCA3NjFRODYyIDc2MyA4NzIgNzY2Wk01NTYgNTQxUTU1NiA0NzEgNTU0IDQwM1E1NTIgMzM1IDU0MCAyNzFRNTI3IDIwNyA0OTggMTQ4UTQ2OSA4OCA0MTcgMzRRMzY0IC0yMCAyNzkgLTY3TDEzOCA0OFExNjQgNTcgMTkzIDcxUTIyMSA4NSAyNTIgMTA5UTI5NCAxNDEgMzIxIDE3NFEzNDcgMjA3IDM2MiAyNDZRMzc2IDI4NCAzODIgMzMyUTM4OCAzODAgMzg4IDQ0MVEzODggNDY3IDM4NyA0OTFRMzg1IDUxNCAzODAgNTQxWiIvPgogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5OTApIiBkPSJNNDkxIDIzUTQ5NSAzOSA0OTggNjFRNTAwIDgzIDUwMCAxMDZRNTAwIDExOCA1MDAgMTUxUTUwMCAxODMgNTAwIDIyOVE1MDAgMjc0IDUwMCAzMjdRNTAwIDM4MCA1MDAgNDM0UTUwMCA0ODggNTAwIDUzN1E1MDAgNTg1IDUwMCA2MjNRNTAwIDY2MSA1MDAgNjgwUTUwMCA3MTcgNDk2IDc0NVE0OTEgNzczIDQ5MSA3NzNMNjcxIDc3M1E2NzEgNzczIDY2NyA3NDVRNjYzIDcxNiA2NjMgNjc5UTY2MyA2NjAgNjYzIDYyOFE2NjMgNTk2IDY2MyA1NTZRNjYzIDUxNiA2NjMgNDcyUTY2MyA0MjggNjYzIDM4NVE2NjMgMzQyIDY2MyAzMDNRNjYzIDI2NCA2NjMgMjM0UTY2MyAyMDQgNjYzIDE4N1E3MDEgMjAzIDc0MCAyMzFRNzc5IDI1OSA4MTcgMjk3UTg1NCAzMzQgODg1IDM3OEw5NzggMjQ0UTkzOCAxOTMgODgwIDE0MVE4MjEgODkgNzU5IDQ2UTY5NiAyIDY0MCAtMjdRNjIyIC0zNyA2MTEgLTQ1UTYwMCAtNTQgNTkyIC02MFpNMjUgNDNROTMgOTAgMTM0IDE1NVExNzQgMjIwIDE5MyAyNzlRMjA0IDMxMCAyMTAgMzU3UTIxNSA0MDQgMjE4IDQ1OVEyMjEgNTEzIDIyMiA1NjhRMjIyIDYyMyAyMjIgNjcwUTIyMiA3MDUgMjE5IDcyOVEyMTYgNzUzIDIxMSA3NzNMMzg5IDc3M1EzODkgNzczIDM4NyA3NThRMzg1IDc0MiAzODMgNzE5UTM4MSA2OTYgMzgxIDY3MlEzODEgNjI2IDM4MCA1NjdRMzc5IDUwOCAzNzYgNDQ3UTM3MyAzODYgMzY4IDMzMlEzNjIgMjc3IDM1MiAyMzlRMzI5IDE1MiAyODQgNzhRMjM4IDQgMTczIC01NVoiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTk2MCkiIGQ9Ik01NDYgODExUTU0NCA3OTMgNTQyIDc2NFE1NDAgNzM1IDUzOSA3MTdRNTM1IDU3MCA1MTYgNDU1UTQ5NiAzMzkgNDU4IDI0OFE0MjAgMTU2IDM1OSA4MlEyOTcgOCAyMDkgLTU1TDY4IDU5UTEwMyA3OSAxNDMgMTA3UTE4MiAxMzQgMjE2IDE3MFEyNjYgMjIyIDI5OCAyODFRMzI5IDM0MCAzNDYgNDA3UTM2MyA0NzMgMzcwIDU1MFEzNzYgNjI2IDM3NiA3MTRRMzc2IDcyNSAzNzUgNzQ0UTM3NCA3NjIgMzcyIDc4MVEzNzAgNzk5IDM2OCA4MTFaTTg4MSA1OTNRODc5IDU4MSA4NzcgNTY0UTg3NCA1NDYgODc0IDUzOFE4NzMgNTA0IDg3MSA0NTRRODY4IDQwMyA4NjQgMzQ2UTg1OSAyODggODUzIDIzMVE4NDYgMTc0IDgzNyAxMjZRODI4IDc3IDgxNSA0NVE3OTkgNCA3NjYgLTE4UTczMiAtNDEgNjc1IC00MVE2MjkgLTQxIDU4NSAtMzhRNTQxIC0zNSA1MDYgLTMyTDQ4NyAxMzBRNTIyIDEyMyA1NTkgMTE5UTU5NSAxMTUgNjIzIDExNVE2NDkgMTE1IDY2MCAxMjRRNjcxIDEzMyA2NzggMTUyUTY4NSAxNjkgNjkxIDE5OFE2OTcgMjI3IDcwMiAyNjRRNzA2IDMwMCA3MTAgMzQwUTcxMyAzODAgNzE1IDQxOVE3MTYgNDU3IDcxNiA0OTBMMjUwIDQ5MFEyMjcgNDkwIDE4NiA0ODlRMTQ0IDQ4OCAxMDkgNDg1TDEwOSA2NDNRMTQ0IDYzOSAxODMgNjM3UTIyMiA2MzUgMjUwIDYzNUw2OTUgNjM1UTcxNCA2MzUgNzM2IDYzN1E3NTcgNjM5IDc3OCA2NDNaIi8+CiAgICAgIDxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI5NjApIiBkPSJNODE4IDc4NlE4MTcgNzY0IDgxNiA3MzhRODE0IDcxMSA4MTQgNjc4UTgxNCA2NDkgODE0IDYwOVE4MTQgNTY4IDgxNCA1MjhRODE0IDQ4OCA4MTQgNDYwUTgxNCAzODUgODA2IDMyN1E3OTcgMjY5IDc4MSAyMjRRNzY1IDE3OSA3NDMgMTQ0UTcyMCAxMDkgNjkxIDc5UTY1OCA0NCA2MTUgMTZRNTcxIC0xMyA1MjcgLTMzUTQ4MyAtNTMgNDQ2IC02NUwzMTkgNjlRMzk3IDg2IDQ1NyAxMTZRNTE2IDE0NSA1NjEgMTkxUTU4NiAyMTggNjAyIDI0NlE2MTggMjczIDYyNyAzMDZRNjM1IDMzOCA2MzkgMzc5UTY0MiA0MTkgNjQyIDQ3MVE2NDIgNTAwIDY0MiA1MzlRNjQyIDU3OCA2NDIgNjE2UTY0MiA2NTQgNjQyIDY3OFE2NDIgNzExIDY0MCA3MzhRNjM4IDc2NCA2MzUgNzg2Wk0zNTUgNzc3UTM1NCA3NTggMzUzIDc0MlEzNTEgNzI1IDM1MSA2OThRMzUxIDY4NSAzNTEgNjYwUTM1MSA2MzQgMzUxIDYwMVEzNTEgNTY4IDM1MSA1MzNRMzUxIDQ5NyAzNTEgNDYzUTM1MSA0MjkgMzUxIDQwMlEzNTEgMzc0IDM1MSAzNThRMzUxIDMzOSAzNTMgMzEyUTM1NCAyODUgMzU1IDI2NUwxNzkgMjY1UTE4MCAyODAgMTgyIDMwOFExODQgMzM2IDE4NCAzNTlRMTg0IDM3NSAxODQgNDAzUTE4NCA0MzAgMTg0IDQ2NFExODQgNDk4IDE4NCA1MzRRMTg0IDU2OSAxODQgNjAyUTE4NCA2MzQgMTg0IDY2MFExODQgNjg1IDE4NCA2OThRMTg0IDcxMiAxODMgNzM1UTE4MiA3NTggMTgwIDc3N1oiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMzk2MCkiIGQ9Ik01NjAgNDk2TDgwOCA0OTZMODA4IDM2N0w1NjAgMzY3Wk01OTMgODU0TDczNyA4MjVRNzEyIDcxMyA2NjYgNjEzUTYyMCA1MTIgNTYwIDQ0NlE1NDggNDU5IDUyOCA0NzhRNTA3IDQ5NyA0ODUgNTE2UTQ2MyA1MzQgNDQ3IDU0NVE1MDEgNTk4IDUzOCA2ODFRNTc1IDc2MyA1OTMgODU0Wk02MjggNzEzTDk2NiA3MTNMOTY2IDU4MEw1NjIgNTgwWk03ODMgNDk2TDgwNyA0OTZMODM5IDQ5OEw5MzIgNDYxUTkzMCA0NTUgOTI3IDQ0N1E5MjQgNDM5IDkxOSA0MzNRODQ5IDM1MSA4MDMgMjk1UTc1NiAyMzggNzI5IDIwMVE3MDEgMTY0IDY4OCAxNDJRNjc0IDExOSA2NzAgMTA1UTY2NiA5MSA2NjYgODFRNjY2IDY2IDY3OCA2MFE2ODkgNTQgNzExIDU0TDgyMiA1NFE4MzYgNTQgODQ1IDYyUTg1MyA3MCA4NTggOTdRODYyIDEyNCA4NjMgMTgxUTg5MiAxNjUgOTI0IDE1NFE5NTUgMTQyIDk4NSAxMzZROTc5IDQ2IDk2MCAtMlE5NDAgLTUwIDkwNiAtNjhRODcxIC04NiA4MTggLTg2TDcwOCAtODZRNjEwIC04NiA1NjUgLTQ2UTUxOSAtNyA1MTkgNTdRNTE5IDc2IDUyMyA5N1E1MjYgMTE4IDU0MCAxNDlRNTUzIDE3OSA1ODIgMjI1UTYxMCAyNzAgNjU5IDMzNlE3MDggNDAyIDc4MyA0OTZaTTE5OCA4NTVMMzM5IDg1NUwzMzkgNTU4TDE5OCA1NThaTTE5OCAzMDZMMzM5IDMwNkwzMzkgLTk1TDE5OCAtOTVaTTE4NiAzNzBMMTg2IDMzNEwzNTUgMzM0TDM1NSAzNzBaTTE4NiA1MDBMMTg2IDQ2NUwzNTUgNDY1TDM1NSA1MDBaTTU4IDYwMkw0ODkgNjAyTDQ4OSAyMzJMNTggMjMyWk00MSA3NzBMNDk2IDc3MEw0OTYgNjQ0TDQxIDY0NFpNMjkgMTkwTDUwMiAxOTBMNTAyIDYxTDI5IDYxWiIvPgogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0OTYwKSIgZD0iTTIxNyAyNTNMNzY3IDI1M0w3NjcgMTcwTDIxNyAxNzBaTTIxNyAzNzlMODUxIDM3OUw4NTEgNDVMMjE3IDQ1TDIxNyAxNDBMNzA3IDE0MEw3MDcgMjg0TDIxNyAyODRaTTQxOCAzMjVMNTU3IDMyNUw1NTcgNThRNTU3IDI5IDU3MCAyMlE1ODMgMTQgNjI3IDE0UTYzNSAxNCA2NTIgMTRRNjY5IDE0IDY5MCAxNFE3MTEgMTQgNzMyIDE0UTc1MyAxNCA3NzEgMTRRNzg5IDE0IDc5OSAxNFE4MjMgMTQgODM2IDIxUTg0OSAyNyA4NTUgNDdRODYxIDY2IDg2NCAxMDRRODg2IDg5IDkyMSA3N1E5NTYgNjQgOTg0IDU5UTk3NiAtMSA5NTggLTM0UTk0MCAtNjggOTA1IC04MVE4NzAgLTk1IDgxMSAtOTVRODAxIC05NSA3ODEgLTk1UTc2MSAtOTUgNzM3IC05NVE3MTIgLTk1IDY4OCAtOTVRNjYzIC05NSA2NDMgLTk1UTYyMyAtOTUgNjEzIC05NVE1MzggLTk1IDQ5NSAtODFRNDUyIC02OCA0MzUgLTM1UTQxOCAtMiA0MTggNTdaTTE0NSAzNzlMMjg0IDM3OUwyODQgNUwxNDUgNVpNMTI0IDgyM0w4NzIgODIzTDg3MiA3MThMMTI0IDcxOFpNMjA5IDU3OEwzOTkgNTc4TDM5OSA1MDNMMjA5IDUwM1pNMTkxIDQ4MEwzOTkgNDgwTDM5OSA0MDRMMTkxIDQwNFpNNTk3IDQ4MEw4MDUgNDgwTDgwNSA0MDRMNTk3IDQwNFpNNTk3IDU3OEw3ODIgNTc4TDc4MiA1MDNMNTk3IDUwM1pNNDI2IDc4MEw1NjggNzgwTDU2OCA0MDJMNDI2IDQwMlpNNTAgNjk0TDk1MiA2OTRMOTUyIDQ4NEw4MTggNDg0TDgxOCA2MDBMMTc4IDYwMEwxNzggNDg0TDUwIDQ4NFoiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTk2MCkiIGQ9Ik01OTEgODQ5TDczNCA4NDlMNzM0IDE1MUw1OTEgMTUxWk0yODAgNDY4TDg0MiA2OTBMODk4IDU2NEwzMzcgMzQwWk0zNzggNzQ0TDUyMiA3NDRMNTIyIDEyMFE1MjIgODkgNTI3IDc1UTUzMSA2MCA1NDcgNTZRNTYyIDUxIDU5MyA1MVE2MDIgNTEgNjIwIDUxUTYzNyA1MSA2NTkgNTFRNjgwIDUxIDcwMiA1MVE3MjQgNTEgNzQyIDUxUTc1OSA1MSA3NjggNTFRNzk3IDUxIDgxMiA2MVE4MjcgNzEgODM0IDEwMFE4NDEgMTI5IDg0NSAxODRRODcxIDE2OCA5MTAgMTUyUTk0OCAxMzUgOTc4IDEyOVE5NjkgNTEgOTQ5IDVROTI5IC00MiA4OTAgLTYyUTg1MCAtODIgNzgyIC04MlE3NzEgLTgyIDc1MCAtODJRNzI5IC04MiA3MDQgLTgyUTY3OSAtODIgNjU1IC04MlE2MzAgLTgyIDYxMCAtODJRNTkwIC04MiA1NzkgLTgyUTUwMCAtODIgNDU3IC02NFE0MTMgLTQ3IDM5NiAtMlEzNzggNDIgMzc4IDEyMVpNODA1IDY3MEw3OTggNjcwTDgyMSA2ODVMODQ3IDcwM0w5NDkgNjY1TDk0NCA2NDNROTQ0IDU1NyA5NDMgNDkzUTk0MiA0MjkgOTQxIDM4NlE5NDAgMzQzIDkzOCAzMjFROTM2IDI4MSA5MjMgMjU3UTkwOSAyMzIgODgzIDIxOFE4NTggMjA1IDgyNCAyMDJRNzkwIDE5OCA3NjAgMTk4UTc1OCAyMzAgNzUwIDI3MVE3NDEgMzExIDcyOSAzMzVRNzQzIDMzNCA3NTkgMzM0UTc3NCAzMzMgNzgyIDMzM1E3OTAgMzMzIDc5NSAzMzdRODAwIDM0MCA4MDIgMzUyUTgwMyAzNjEgODA0IDM5NFE4MDQgNDI2IDgwNSA0OTNRODA1IDU1OSA4MDUgNjcwWk04NSA3MzdMMTY1IDg0NVExOTUgODM0IDIyOSA4MTlRMjYyIDgwMyAyOTMgNzg2UTMyNCA3NjggMzQ0IDc1MUwyNTggNjMyUTI0MSA2NDkgMjEyIDY2OVExODIgNjg4IDE0OSA3MDZRMTE1IDcyNCA4NSA3MzdaTTI1IDQ1OUwxMDAgNTY5UTEzMCA1NTkgMTY0IDU0NFExOTcgNTI5IDIyOCA1MTNRMjU5IDQ5NiAyNzkgNDgwTDE5OSAzNjBRMTgxIDM3NiAxNTIgMzk0UTEyMiA0MTIgODkgNDMwUTU1IDQ0NyAyNSA0NTlaTTYxIDE0UTg1IDUyIDExNCAxMDNRMTQyIDE1MyAxNzIgMjExUTIwMiAyNjggMjI5IDMyNkwzNDEgMjM1UTMxOCAxODMgMjkzIDEzMFEyNjggNzYgMjQyIDI0UTIxNiAtMjggMTg5IC03OFoiLz4KICAgIDwvZz4KICAgIDxwYXRoIGZpbGw9IiNmZmNhMzIiIGQ9Ik04ODAgMTAwNkgxMTIyVjExMTJIODgwWiBNMTEzMyAxMDA2SDExNjBWMTExMkgxMTMzWiBNMTE3MCAxMDA2SDExODZWMTExMkgxMTcwWiBNMTE5NiAxMDA2SDEyMDVWMTExMkgxMTk2WiIvPg0KICAgIDxnIGZpbGw9IiMwNzBlMzAiPgogICAgPGcgYXJpYS1sYWJlbD0i5Y2YM+W9oiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODkzIDEwOTApIHNjYWxlKDAuMDgzIC0wLjA4NikiPg0KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCkiIGQ9Ik00MjMgNjEzTDU3MyA2MTNMNTczIC05NEw0MjMgLTk0Wk0yNzIgNDEwTDI3MiAzNjRMNzMxIDM2NEw3MzEgNDEwWk0yNzIgNTY1TDI3MiA1MTlMNzMxIDUxOUw3MzEgNTY1Wk0xMzAgNjgyTDg4MSA2ODJMODgxIDI0NkwxMzAgMjQ2Wk00NCAxOTZMOTU4IDE5Nkw5NTggNjJMNDQgNjJaTTEzMiA3OTdMMjU4IDg1M1EyODUgODIyIDMxNCA3ODNRMzQzIDc0MyAzNTggNzEzTDIyNCA2NTBRMjEyIDY4MCAxODUgNzIyUTE1OCA3NjMgMTMyIDc5N1pNMzczIDgxMUw1MDMgODYxUTUyOSA4MjcgNTU2IDc4NlE1ODIgNzQ1IDU5NSA3MTNMNDU2IDY1OFE0NDYgNjg5IDQyMiA3MzJRMzk4IDc3NSAzNzMgODExWk03NDIgODU2TDkwNSA4MTBRODcyIDc1OSA4MzkgNzEyUTgwNiA2NjUgNzgwIDYzM0w2NTAgNjc2UTY2NyA3MDEgNjg1IDczMlE3MDIgNzYzIDcxNyA3OTZRNzMyIDgyOCA3NDIgODU2WiIvPgogICAgICA8cGF0aCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDAwKSIgZD0iTTI3OSAtMTRRMjIwIC0xNCAxNzMgLTFRMTI1IDEyIDg4IDM2UTUxIDU5IDI0IDkwTDEwNiAyMDJRMTQwIDE3MSAxNzkgMTUxUTIxOCAxMzAgMjYxIDEzMFEyOTYgMTMwIDMyMiAxNDBRMzQ3IDE0OSAzNjEgMTY4UTM3NSAxODcgMzc1IDIxNVEzNzUgMjQ3IDM2MCAyNzBRMzQ1IDI5MyAzMDQgMzA1UTI2MyAzMTcgMTg1IDMxN0wxODUgNDQzUTI0OSA0NDMgMjg1IDQ1NVEzMjEgNDY3IDMzNyA0ODlRMzUyIDUxMSAzNTIgNTQwUTM1MiA1NzggMzMwIDU5OVEzMDggNjE5IDI2NyA2MTlRMjMwIDYxOSAxOTkgNjAzUTE2OCA1ODcgMTM0IDU1N0w0NCA2NjZROTYgNzEwIDE1MyA3MzRRMjA5IDc1OCAyNzUgNzU4UTM1MiA3NTggNDEwIDczNVE0NjcgNzExIDQ5OSA2NjZRNTMwIDYyMCA1MzAgNTUzUTUzMCA0OTggNTAwIDQ1NlE0NzAgNDEzIDQxMSAzODlMNDExIDM4NFE0NTIgMzcyIDQ4NSAzNDhRNTE3IDMyMyA1MzYgMjg3UTU1NCAyNTEgNTU0IDIwM1E1NTQgMTM0IDUxNiA4NlE0NzggMzcgNDE2IDEyUTM1MyAtMTQgMjc5IC0xNFoiLz4KICAgICAgPHBhdGggdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTYwOSkiIGQ9Ik00NiA3OThMNTc4IDc5OEw1NzggNjY0TDQ2IDY2NFpNMjcgNDcyTDU5MCA0NzJMNTkwIDMzOEwyNyAzMzhaTTM1OCA3NjFMNTAwIDc2MUw1MDAgLTk0TDM1OCAtOTRaTTEzNCA3NjJMMjY5IDc2MkwyNjkgNDE3UTI2OSAzMjQgMjYwIDIzMVEyNTAgMTM3IDIxOCA1MlExODUgLTM0IDExNyAtMTA0UTEwNiAtODkgODcgLTY5UTY4IC01MCA0OCAtMzJRMjcgLTE0IDEwIC00UTY2IDU0IDkyIDEyM1ExMTggMTkyIDEyNiAyNjdRMTM0IDM0MiAxMzQgNDE4Wk04MDkgODQyTDk0NyA3ODZROTA5IDczNSA4NjMgNjg5UTgxNiA2NDIgNzY1IDYwM1E3MTMgNTY0IDY2MCA1MzNRNjQzIDU1NyA2MTUgNTg2UTU4NiA2MTUgNTU4IDYzNlE2MDQgNjU5IDY1MiA2OTJRNjk5IDcyNCA3NDEgNzYzUTc4MyA4MDIgODA5IDg0MlpNODI1IDU2Nkw5NTggNTExUTkyMCA0NTkgODc0IDQxMVE4MjcgMzYyIDc3NyAzMjFRNzI2IDI3OSA2NzUgMjQ2UTY1OCAyNjkgNjMwIDI5OFE2MDEgMzI3IDU3NCAzNDhRNjE5IDM3MyA2NjcgNDA4UTcxNCA0NDIgNzU2IDQ4M1E3OTggNTI0IDgyNSA1NjZaTTgzOSAzMDJMOTc4IDI0OVE5MzYgMTc0IDg4MSAxMTJRODI1IDQ5IDc2MCAtMlE2OTUgLTUzIDYyMyAtOTJRNjA3IC02NCA1NzkgLTMwUTU1MCAzIDUyMiAyNlE1ODYgNTUgNjQ2IDk2UTcwNiAxMzcgNzU3IDE4OVE4MDcgMjQxIDgzOSAzMDJaIi8+CiAgICA8L2c+CiAgICA8L2c+CiAgICA8cGF0aCBkPSJNMTY0IDExMjJIMTIwNSIgc3Ryb2tlPSIjZWZmMmY3IiBzdHJva2Utd2lkdGg9IjMiLz4KICAgIDxnIGZvbnQtc2l6ZT0iMjMiPgogICAgICA8dGV4dCB4PSIxNzUiIHk9IjExNTEiIGZvbnQtd2VpZ2h0PSJib2xkIj5MUjYgKEFNMykgIDEuNSBWICAg4oCiICAgU1VOQU1JICAgLyAgIFMtMDY8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjE3NSIgeT0iMTE4MCI+Q0FVVElPTiAgIEluc2VydCBjb3JyZWN0bHkgKCsv4oCTKS4gRG8gbm90IHJlY2hhcmdlLDwvdGV4dD4KICAgICAgPHRleHQgeD0iMTc1IiB5PSIxMjA5Ij5zaG9ydCBjaXJjdWl0IG9yIGRpc3Bvc2Ugb2YgaW4gZmlyZS4gS2VlcCBhd2F5IGZyb20gY2hpbGRyZW4uPC90ZXh0PgogICAgPC9nPgogICAgPHBhdGggZD0iTTkzMyAxMTMySDEyMDVWMTIxNUg5MzNaIi8+CiAgICA8cmVjdCBmaWxsPSJ1cmwoI2JhcnMpIiB4PSI5NDQiIHk9IjExMzgiIHdpZHRoPSIyNTAiIGhlaWdodD0iNDgiLz4KICAgIDx0ZXh0IHg9Ijk1MCIgeT0iMTIwOCIgZm9udC1zaXplPSIyMiIgbGV0dGVyLXNwYWNpbmc9IjQiIGZpbGw9IiMwODBlMzIiPjAgMDEyNTQ2IDA5OTM1PC90ZXh0Pg0KICA8L2c+DQogIDxwYXRoIGZpbGw9IiNjY2QwZGMiIGQ9Ik0xMjE4IDBIMTI1NFYxMjU0SDEyMThaIi8+DQo8L3N2Zz4NCg==",ng=`
  varying vec3 vN, vPos, vEye, vLocalEye, vLocalNormal;
  void main(){
    vLocalNormal=normal;vN=normalMatrix*normal;vPos=position;
    vec4 p=modelViewMatrix*vec4(position,1.);
    vEye=-p.xyz;
    // Props have uniform world scale. Project the eye into the mould frame.
    vLocalEye=vEye*mat3(modelViewMatrix);
    gl_Position=projectionMatrix*p;
  }
`,ig=`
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
`;function ag(){const n=document.createElement("canvas");n.width=1024,n.height=1344;const e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,1024,1344),e.translate(512,672);let t=3917;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,a=()=>i()+i()+i()-1.5;e.lineCap="round",e.globalCompositeOperation="lighter";function s(o,l,d,h,u,c,p){e.save(),e.translate(o,l),e.rotate(d);for(let M=0;M<h;M++){const b=a()*c*.56,f=a()*u,m=c*(.045+.73*i()**2),E=a()*.19+p*b/c,y=p*m*m/(2*c)+a()*m*.02,w=.06+i()**4*.42,I=.46+i()**2*.94;for(const A of[1,-1]){const N=f+A*I*.41;e.strokeStyle=A>0?"#ff0000":"#00ff00",e.lineWidth=I,e.globalAlpha=w,e.beginPath(),e.moveTo(b,N),e.quadraticCurveTo(b+m*.5,N+m*E*.5,b+m,N+m*E+y),e.stroke()}}e.restore()}s(-135,340,-.26,430,193,225,.35),s(237,332,.75,245,160,140,-.42),s(330,487,-.48,155,89,148,.75),s(83,-305,.31,305,195,184,-.38),s(420,-340,1.46,173,67,101,.28);for(const o of[-1,1]){s(-295,o*491,.27,154,134,135,.52);for(let l=0;l<19;l++)s(822*(i()-.5),o*(86+475*i()),i()*Math.PI,10+i()*25,19+i()*45,27+i()*87,a()*.68)}const r=new hi(n);return r.flipY=!1,r}const sg=`
  ${Za}
  ${Bo}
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
`,rg=`
  ${ig}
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
`;function kr(n,e,t){const i=new yt({map:e,metalness:.32,roughness:.34});return i.onBeforeCompile=a=>{a.uniforms.phase={value:n},a.uniforms.turn={value:t},a.vertexShader=`varying vec3 vCell;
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
roughnessFactor=mix(.28+.07*n+.17*chip-.054*foil,.235,metal);`)},i}async function og(n){const[{scene:e},t]=await Promise.all([new ja().loadAsync(Ci("models/player-desk.glb")),new Va().loadAsync(tg)]);t.name="AA · Sunami Power",t.colorSpace=tn,t.wrapT=jn,t.anisotropy=4,n.disposables.push(t);const i={cell:e.getObjectByName("Cell").geometry,protector:e.getObjectByName("Protector").geometry};e.traverse(I=>I.material?.dispose());const{backdrop:a,disposables:s}=n,r=new Pt;r.name="PlayerDesk",a.add(r);const o=a.material.uniforms,l=(I,A={})=>new wt({uniforms:{...o,...A},vertexShader:ng,fragmentShader:I,transparent:!0,depthWrite:!1,toneMapped:!1}),d=(I,A,N,_)=>{const x=new je(A,N);return x.name=I,_.add(x),s.includes(A)||s.push(A),s.push(N),x},h=[],u=(I,A,N,_,x,C,R,U,X)=>{const V=new Pt;r.add(V),V.name=I,h.push({holder:V,x:A,y:N,angle:_}),V.rotation.z=_;const O=I==="Protector",B=l(rg,{uHalf:{value:new Qe(x/2,C/2)},uClear:{value:+O}}),G=d(I+"Shade",new en(x+.226,C+.193),B,V);G.renderOrder=-19;const K=d(I+"Body",R,U,V);K.position.z=O?.001:x/2,K.scale.setScalar(X),O&&(K.renderOrder=-16)},c=ag();s.push(c);const p=.288,M={value:0};u("Protector",-.802,.046,.143,p,p*2.272,i.protector,l(sg,{uWearMap:{value:c},uMatGap:M}),p),u("CellA",.727,-.093,-.215,.073,.26,i.cell,kr(7,t,.272),.26),u("CellB",.684,-.352,Math.PI-.98,.073,.26,i.cell,kr(51,t,.891),.26);const b=new Vc(new J(.54,.54,.01),new J(.599,.239,.01),new J(.674,.168,.01),new J(1.48,.132,.01)),f=new Wc(b,44,.0075,12,!1),m=d("LinkLead",f,new yt({color:6841441,roughness:.61}),r),E=d("LeadShadow",f,new $t({color:66563,opacity:.58,transparent:!0,depthWrite:!1}),r);E.renderOrder=-18;const y=h[0].holder,w=[[-.29,.235,-.27,.73],[.266,-.277,-.32,.74],[.39,-.271,Math.PI-.58,.76]];n.projectCase=()=>{const I=y.scale.x,A=I*p,N=Math.cos(y.rotation.z),_=Math.sin(y.rotation.z),x=y.position.x+1.136*A*_,C=y.position.y-1.136*A*N;o.uPixelWidth.value=1/(I*n.renderer.domElement.height),o.uClasp.value.set(x,C,1/I),o.uCorner.value.set(x+.48*A*N,C+.48*A*_)},n.placeDesk=(I,A)=>{const N=I<1.49,_=N?Math.min(.845,I*.86):1,x=Math.max(0,I/2-.9),C=I<=1&&Ot();for(const[R,{holder:U,x:X,y:V,angle:O}]of h.entries()){if(C){const B=Math.min(I,.56),[G,K,le,xe]=w[R];U.rotation.z=le,U.scale.setScalar(B*xe),U.position.set(G*I,K,.001);continue}if(U.rotation.z=O,U.scale.setScalar(R===0?_*.94:_),N){const B=I<1.03,G=R===0?-.5*I-(B?-.017:.054)*_:.5*I+((R===1?-.145:-.188)+(B?0:.087))*_,K=R===0?B?.154:.106:(B?-.395:-.382)+(R===1?.253:.003)*_;U.position.set(G,K,.001)}else{const B=Math.max(0,1.6-I);U.position.set(X+Math.sign(X)*(x*.55-B*(R===0?.49:.235)),V,.001)}}M.value=(.001/A+.001+.001*y.scale.x)/(y.scale.x*p),n.projectCase(),m.position.x=N?I*.5-.856:x*.55,m.position.y=N?.07:0,E.position.set(m.position.x+.005,m.position.y-.008,-.009),r.scale.set(1/I,1,A),r.position.set(-o.uDrift.value.x/I,-o.uDrift.value.y,.001)}}const lg=`
  varying vec2 vUv;
  ${Za}
  ${Bo}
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
  }`,cg=`
  varying vec2 vUv;
  ${Za}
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
  }`;function dg(n){const e=new en(1,1),t={uPixelWidth:{value:0},uClasp:{value:new J},uCorner:{value:new Qe},uDrift:{value:new Qe},uDevice:{value:new Et},uRatio:{value:1},uReveal:{value:0},uFlare:{value:0},uRead:{value:0},uBrowse:{value:0},uTime:{value:0}},i=(l,d,h)=>{const u=new wt({uniforms:t,depthWrite:!1,depthTest:!h,toneMapped:!1,transparent:h,vertexShader:`varying vec2 vUv;
        void main(){
          vUv=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:d}),c=new je(e,u);return c.name=l,c.renderOrder=h?1e3:-20,n.scene.add(c),n.disposables.push(u),c},a=n.backdrop=i("DraftingMat",lg,!1);a.position.z=-5;const s=new $t({color:0,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),r=n.deskShade=new je(e,s);r.name="DeskShade",r.position.z=1.6,r.renderOrder=-10,r.visible=!1,a.add(r),n.disposables.push(s);const o=i("WindowLight",cg,!0);a.add(o),n.disposables.push(e),n.ready=new URLSearchParams(location.search).get("props")==="off"?Promise.resolve():og(n).catch(l=>console.warn("Desk props unavailable",l))}const Ta={title:[.041,.026,.011],about:[.031,.012,.016],research:[.007,.018,.031],works:[.035,.009,.006],cv:[.024,.029,.016],contact:[.004,.021,.023]};class fg{constructor(e,t,i){this.renderer=e,this.scene=t,this.palette=i?.palette||{},this.archiveEnabled=!0,this.backgroundDim=i?.zzzArchiveFilter?.backgroundDim??.34,this.disposables=[],this._buildBackdrop(),this._buildLights(),this._buildEnvironmentMap()}_buildBackdrop(){dg(this)}update(e,t){const{camera:i,phase:a,state:s,bootElapsedMs:r,reducedMotion:o}=e,l=s==="boot",d=s==="reading",h=this.backdrop,u=h.material.uniforms,c=e.shellMaterials.finish.uniforms,p=!o&&Jt.drift,M=c.uPointer.value,b=l?Li(0,1900,r):1,f=l?ir(r,Nt.wake+2550,156):0,m=e.transitionState,E=m&&(m.mode==="shutter220"||m.mode==="insert_ritual")?ir(m.elapsedMs??performance.now()-m.startWallMs,m.mode==="shutter220"?95:m.flipMs+m.dropMs,105):0,y=f+.6*E,w=o?1:1-Math.exp(-t*7);u.uRead.value+=(+d-u.uRead.value)*w;const I=e.shelf.browseActive||s==="transition";u.uBrowse.value+=(Number(I)-u.uBrowse.value)*w;const A=this.archiveEnabled?this.backgroundDim*u.uBrowse.value:0;this.deskShade.visible=A>1/512,this.deskShade.material.opacity=A,u.uTime.value=p?e._elapsedSec:0,u.uFlare.value=f,u.uReveal.value=b;const N=e.consoleRig.root,_=2*Math.tan(i.fov*Math.PI/360),x=(i.position.z-h.position.z)*_,C=Math.max(.1,i.position.z-N.position.z)*_;h.scale.set(x*i.aspect,x,1),u.uRatio.value=i.aspect;const R=N.scale.x/C;u.uDevice.value.set(N.position.x/C,N.position.y/C,.717*R,.4*R*Math.max(.46,Math.cos(N.rotation.x))),u.uDrift.value.set(p?.007*M.x:0,(p?.006*M.y:0)+.027*(1-b)),this.placeDesk?.(i.aspect,x);const U=l?.09+.91*Li(25,Jt.approach?1530:1020,r):1;c.uSun.value.set(U,y,l?Li(1260,2270,r):1,1-.69*u.uRead.value);const V=s==="reading"&&(e.activeSectionId==="works"||e.activeSectionId?.startsWith("work/"))?e.workSpill||Ta.works:Ta[e.activeSectionId]||Ta.title,O=c.uPanelLight.value,B=Jt.bloom&&c.uLamp.value>0?(l?Li(Nt.wake,Nt.wake+200,r):1)+y:0;O.x+=(V[0]*B-O.x)*w,O.y+=(V[1]*B-O.y)*w,O.z+=(V[2]*B-O.z)*w;const{key:G,fill:K,rim:le,topSlot:xe,hemi:Ie,bounce:Se}=this.lights;G.intensity=1.65*U+2.4*y,K.intensity=1.19*U,le.intensity=2.2+2*y,xe.intensity=.84*U+.62*u.uBrowse.value,Ie.intensity=1.08*U,Se.intensity=.69*U;const De=this.probeGain??1;this.scene.environmentIntensity=(.24+.76*U)*De,e.shelfScene.environmentIntensity=.68+.32*U,e.railLights.sKey.intensity=1.75*U+1.4*y,e.railLights.sHemi.intensity=.32+1.13*U}_buildLights(){const e=new vo("#E6ECFA","#202636",1.12);this.scene.add(e);const t=new Nn("#ffd7a2",1.85);t.position.set(-4.2,1.35,3.6),this.scene.add(t);const i=new Nn("#a8d7ff",.92);i.position.set(3.4,1.2,3.2),this.scene.add(i);const a=new Nn("#9BB9FF",1.25);a.position.set(-2.2,2.8,-3.2),this.scene.add(a);const s=new Nn("#FFFDF5",.95);s.position.set(0,5.2,1.8),this.scene.add(s);const r=new Nn("#c6cdfc",.78);r.position.set(0,-3.6,2.8),this.scene.add(r),this.lights={hemi:e,key:t,fill:i,rim:a,topSlot:s,bounce:r}}_buildEnvironmentMap(){const e=new Da(this.renderer),t=new Yi;t.background=new Ee("#232A3A");const i=new en(1,1),a=(o,l,d,h)=>{const u=new $t({color:o,side:Kt}),c=new je(i,u);return c.position.set(l[0],l[1],l[2]),c.rotation.set(d[0],d[1],d[2]),c.scale.set(h[0],h[1],1),t.add(c),u},s=[a("#FFFDF8",[3,3.2,2.4],[.4,-.8,0],[6.5,3.2]),a("#C4D6FF",[-3.4,1.8,1.4],[.2,1,0],[5.8,3.5]),a("#E2E6F2",[0,4.6,.2],[Math.PI/2,0,0],[8.5,5.5]),a("#3A4358",[0,-3.5,0],[-Math.PI/2,0,0],[9.5,9.5])],r=e.fromScene(t,.03);this.scene.environment=r.texture,this.envRenderTarget=r,i.dispose();for(const o of s)o.dispose();e.dispose()}setVisible(e){this.backdrop&&(this.backdrop.visible=e)}setShadowLayout(){}dispose(){this.envRenderTarget&&(this.envRenderTarget.dispose(),this.scene.environment=null);for(const e of this.disposables)e.dispose()}}const Ea=1;class ug{constructor(e,t){for(const i of Object.values(e))i.layers.enable(Ea);this.target=new rn(1,1,{minFilter:an,generateMipmaps:!0,depthTexture:new ri(1,1)}),this.target.texture.name="Interior radiance",this.u=t.uniforms,this.u.uInside.value=this.target.texture,this.u.uDepth.value=this.target.depthTexture,this.clear=new Ee,this.size=new Qe,this.previous=new Bt,this.pose=new Bt,this.seat=new Bt}poseChanged(e){const t=this.previous.elements,i=this.pose.elements,a=.12/e;for(let s=0;s<16;s++)if(Math.abs(t[s]-i[s])>a)return!0;return!1}render(e,t,i,a,s){const{activeEntry:r,shellMaterials:o}=a;if(!r||o.currentExpB!=="fresnel"||!this.u.uTranslucent.value)return;if(r!==this.entry){this.entry=r;const{nodes:E}=r,y=[E.PCBInner,E.CartSlot,E.BtnL,E.BtnR,...r.internalNodes||[],s.flyingGroup,s.seatedGroup];for(const w of y)w?.traverse(I=>{I.isMesh&&!I.userData.print&&I.layers.enable(Ea)});this.dirty=!0}e.getDrawingBufferSize(this.size);const l=Math.min(.5,1024/Math.max(this.size.x,this.size.y)),d=Math.max(1,Math.round(this.size.x*l)),h=Math.max(1,Math.round(this.size.y*l));this.u.uResolution.value.copy(this.size),this.u.uLens.value.set(i.near,i.far,h*i.projectionMatrix.elements[5]*.5);const u=s.seatedGroup,c=s.flyingGroup.visible&&s.flyingGroup.parent===t,p=a.buttonPressTimers.has("BtnL")||a.buttonPressTimers.has("BtnR");if(a.root.updateMatrix(),u.updateMatrix(),this.pose.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(a.root.matrix),!this.dirty&&!c&&!p&&this.target.width===d&&this.target.height===h&&!this.poseChanged(Math.max(d,h))&&this.seat.equals(u.matrix)&&this.seated===u.visible&&this.id===s.insertedId&&this.map===o.pcbMat.map&&this.wear===this.u.uWear.value)return;this.dirty=c||p,this.seated=u.visible,this.id=s.insertedId,this.map=o.pcbMat.map,this.wear=this.u.uWear.value,this.previous.copy(this.pose),this.seat.copy(u.matrix),this.target.setSize(d,h);const M=i.layers.mask,b=t.background,f=e.getRenderTarget();e.getClearColor(this.clear);const m=e.getClearAlpha();try{i.layers.set(Ea),t.background=null,e.setRenderTarget(this.target),e.setClearColor(0,0),e.render(t,i)}finally{i.layers.mask=M,t.background=b,e.setRenderTarget(f),e.setClearColor(this.clear,m)}}dispose(){this.target.dispose()}}const hg=`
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
`;function pg(n,e){n.customProgramCacheKey=()=>"diffused-indicator",n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=`varying vec3 vLED;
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
      #include <opaque_fragment>`)}}const ko=`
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
`;function mg(n){const e=n.getObjectByName("InternalFittings");if(!e?.isMesh)return;const t=e.material;t.customProgramCacheKey=()=>"fittings-speaker",t.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vDriverPos, vDriverView;
`+i.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vDriverPos=position;
        vDriverView=(-mvPosition.xyz)*mat3(modelViewMatrix);
      `),i.fragmentShader=`varying vec3 vDriverPos, vDriverView;
`+ko+i.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 qDriver=(vDriverPos.xy-driverCenter)/driverRadius;
        if(dot(qDriver,qDriver)<=1.001 && vDriverPos.z>.026 && vDriverPos.z<.058) {
          vec3 film=speakerCone(qDriver,normalize(vDriverView),0.);
          outgoingLight=film*clamp(.52+.67*dot(normal,vec3(-.35,.42,.72)),.24,1.2);
        }
        #include <opaque_fragment>
      `)}}function Ka(){let n=15925;return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function gg(){const n=Ka(),e=new Uint8Array(256*256*4);for(let i=0;i<e.length;i++)e[i]=n()*256;const t=new Wr(e,256,256);return t.wrapS=t.wrapT=jn,t.generateMipmaps=!0,t.minFilter=an,t.magFilter=Dt,t.needsUpdate=!0,t}function vg(){const n=Ka(),e=document.createElement("canvas");e.width=1280,e.height=512;const t=e.getContext("2d",{alpha:!1});t.globalCompositeOperation="lighter",t.lineCap="round";function i(s,r,o,l,d,h){t.lineWidth=d,t.strokeStyle=h;for(const u of r+o>e.height?[r,r-e.height]:[r])t.beginPath(),t.moveTo(s,u),t.quadraticCurveTo(s+l*.38,u+o*.48,s+l,u+o),t.stroke()}for(let s=0;s<118;s++){const r=n()*e.width,o=n()*e.height;i(r,o,100+n()*330,(n()-.5)*5,1+n()**2*21,"rgba(0,0,255,.29)")}for(let s=0;s<270;s++){const r=n()*e.width,o=(n()-.5)*.037,l=2+Math.floor(n()**2*9);for(let d=0;d<l;d++){const h=r+(n()-.5)*41,u=n()*e.height,c=5+n()**2*(d===0?215:79),p=.59+n()**3*.97,M=c*(o+.016*(n()-.5)),b=.32+n()*.6;i(h,u,c,M,p,"rgba(255,0,0,"+b+")"),i(h+p,u,c,M,p*.76,"rgba(0,255,0,"+b+")")}}for(let s=0;s<295;s++){const r=n()*e.width,o=n()*e.height,l=(n()-.5)*.028;for(let d=0;d<5;d++){const h=17+n()**2*145;i(r+(n()-.5)*18,(o+n()*91)%e.height,h,h*l,1.1+n()**2*4.4,"rgba(0,0,255,"+(.15+.54*n())+")")}}const a=new hi(e);return a.wrapS=a.wrapT=jn,a.anisotropy=4,a}function _g(){const n=Ka(),e=()=>n()+n()+n()-1.5,t=document.createElement("canvas");t.width=1536,t.height=1024;const i=t.getContext("2d",{alpha:!1});i.translate(768,512),i.globalCompositeOperation="lighter";function a(l,d,h,u,c,p){i.save(),i.translate(l,d),i.rotate(c),i.scale(h,u);const M=i.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,"rgba(0,0,255,"+p+")"),M.addColorStop(.52,"rgba(0,0,255,"+p*.56+")"),M.addColorStop(1,"rgba(0,0,255,0)"),i.fillStyle=M,i.fillRect(-1,-1,2,2),i.restore()}function s(l,d,h,u,c,p){i.save(),i.translate(l,d),i.rotate(u);const M=e()*h*.045;i.beginPath(),i.moveTo(-h*.5,0),i.quadraticCurveTo(0,M-p,h*.5,0),i.quadraticCurveTo(-h*.1,M+p,-h*.5,0),i.fillStyle="rgba(255,0,0,"+c+")",i.fill(),i.restore()}function r(l,d,h){const u=(.35+n()**4*1.9)*h;i.fillStyle="rgba(0,255,0,"+(.18+n()*.76)+")",i.fillRect(l,d,u,u*.83)}for(const[l,d,h,u,c,p]of[[-553,-78,154,118,.54,.94],[559,-75,175,89,-.42,.95],[603,-90,47,40,.6,.57],[-441,130,49,58,-.3,.6],[-674,80,78,204,-.12,.85],[681,100,71,224,.2,.94],[-496,-347,107,51,0,.78],[535,-345,137,51,0,.92],[-413,266,130,58,.35,.42],[525,223,109,88,-.6,.49]]){a(l,d,h,u,c,p);for(let M=0;M<40;M++)s(l+e()*h,d+e()*u,2+n()**2*31,c+e()*.86,.18+n()*.55,.4+n()*.7)}for(let l=0;l<170;l++){const d=n()*1450-725,h=n()*810-405,u=n()*Math.PI,c=7+n()**3*93,p=1+Math.floor(n()**3*6);for(let M=0;M<p;M++)s(d+e()*11,h+e()*11,c*(.5+n()*.5),u+e()*.13,.19+n()*.56,.5+n()*.82)}for(let l of[-1,1])for(let d=0;d<56;d++)s(l*(688+24*e()),e()*247,2+n()**4*46,1.49+e()*.54,.62,.48+n()*1.07);for(let l=0;l<5500;l++)r(n()*1490-745,n()*860-430,.9);for(const[l,d,h]of[[-536,-76,122],[601,-85,48],[464,-40,48],[-440,128,26],[-441,210,26],[520,168,93]])for(let u=0;u<h*2;u++){const c=n()*6.2832,p=h+e()*6;r(l+Math.cos(c)*p,d+Math.sin(c)*p,1.15)}for(let l=0;l<600;l++){const d=n()<.5?-1:1;r(d*(375+e()*7),e()*225,1.1),r(e()*245,d*(291+e()*7),1)}const o=new hi(t);return o.anisotropy=4,o}const zo=`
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
`,Go=hg+ko+`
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
`,Mg=`
  float faded = uWear * (.17+finish.mottling*.14);
  diffuseColor.rgb *= max(.2,1.+finish.fine*.16+finish.mottling*.09*uWear);
  diffuseColor.rgb *= vec3(1.,1.-faded*.39,1.-faded);
  diffuseColor.rgb *= 1.-min(.65,finish.dirt*.63 + finish.smoothArea*.14);
  diffuseColor.rgb += vec3(.112,.104,.092)*finish.cut;
`,xg=`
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
`,Sg=`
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
`,Tg=`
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
`,Eg=`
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
`;class bg{constructor(){this.circuit={value:null},this.glintTime={value:0},this.slotWear={value:vg()},this.cardSpace={value:new Et(0,0,0,1)},this.mouldUniforms={uMouldNormal:{value:null},uMouldRoughness:{value:null},uMould:{value:0}},this.uniforms={uPointer:{value:new Qe},uWear:{value:1},uLamp:{value:0},uSun:{value:new Et(1,0,1,1)},uHorizontal:{value:1},uPanelLight:{value:new J},uContact:{value:_g()},uGrain:{value:gg()}}}setLevel(e){this.uniforms.uWear.value={clean:0,used:1,worn:1.76}[e]??1}label(e=!1){const t=new $t({toneMapped:!1}),i={value:0};return t.userData.offset=i,t.userData.prism={value:e?1:0},t.customProgramCacheKey=()=>"laminate",t.onBeforeCompile=a=>{Object.assign(a.uniforms,this.uniforms,{uSeed:i,uPrism:t.userData.prism}),a.vertexShader=`varying vec3 vReflect;
`+a.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vReflect=reflect(normalize(mvPosition.xyz),normalize(normalMatrix*normal));
      `),a.fragmentShader=Wn+Eg+`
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
        `)}}install(e,t){const i=t==="cart";i&&(e.userData.resin={value:0},e.userData.glitter={value:0});const a=t==="shell",s={value:0};return e.userData.offset=s,e.customProgramCacheKey=()=>"finish-"+t,e.onBeforeCompile=r=>{Object.assign(r.uniforms,this.uniforms,{uSeed:s}),r.vertexShader=`varying vec3 vPart;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPart = position;`),a&&(r.vertexShader=`varying vec3 vCoverEye;
`+r.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vCoverEye=(-mvPosition.xyz)*mat3(modelViewMatrix);
        `)),t==="button"&&(r.vertexShader=`varying vec3 vCapX,vCapY;
`+r.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vCapX=normalize(normalMatrix[0]);vCapY=normalize(normalMatrix[1]);
        `),r.fragmentShader=`varying vec3 vCapX,vCapY;
`+r.fragmentShader.replace("#include <normal_fragment_maps>",`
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
          #endif`)),i&&(r.uniforms.uResin=e.userData.resin,r.uniforms.uGlitter=e.userData.glitter,r.uniforms.uGlintTime=this.glintTime,r.uniforms.uBoard=this.circuit,r.uniforms.uSlotWear=this.slotWear,r.uniforms.uCardSpace=this.cardSpace,r.vertexShader=`varying vec3 vCartView,vCartX;
`+r.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vCartX=normalize(normalMatrix[0]);
          vCartView=(vec4(-mvPosition.xyz,0.)*modelViewMatrix).xyz;
        `),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec3 formNormal=normal;
          normal=normalize(normal + vCartX*slot.slope.x + cross(vCartX,normal)*slot.slope.y);
        `)),r.fragmentShader=Wn+(a?Go:"")+(i?Tg:"")+`
uniform float uSeed;
varying vec3 vPart;
`+r.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          Surface finish = surfaceAt(${i?"vPart*1.87+vec3(.3*uSeed,.25*uSeed,0.)":"vPart"});
          ${i?Sg:Mg}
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
          ${t==="button"?xg:""}
          #include <opaque_fragment>
        `)},e}dispose(){this.uniforms.uContact.value.dispose(),this.uniforms.uGrain.value.dispose(),this.slotWear.value.dispose()}}const zr={glacier:{color:"#797fae",attenuation:"#5E6598",translucent:!0,roughness:.28,transmission:.72,opacity:.68,fresnelColor:"#CFD6F4",accentColor:"#181B22",buttonColor:"#c4c3cd",darkButtonColor:"#c2c1ca"},warmgrey:{color:"#C9C4B8",attenuation:"#B6AFA1",translucent:!1,roughness:.56,transmission:0,opacity:1,fresnelColor:"#EBE6DA",accentColor:"#6D6963",buttonColor:"#8D2248",darkButtonColor:"#333136"},custom:{color:"#7EA8C8",attenuation:"#5882A4",translucent:!0,roughness:.28,transmission:.68,opacity:.48,fresnelColor:"#DCEEFF",accentColor:"#1C2530",buttonColor:"#D0D6DC",darkButtonColor:"#B0B8C2"}};class Ag{constructor(){this.aoMap=null,this.pcbMap=null,this.finish=new bg,this.fallbackPcbMap=this._createFallbackPcbTexture(),this.shellMatPhysical=new ln({color:new Ee("#9BA3BE"),metalness:0,roughness:.28,ior:1.49,thickness:.052,transmission:.72,attenuationColor:new Ee("#747DA0"),attenuationDistance:1.35,transparent:!0,opacity:1,depthWrite:!0,side:Qt,envMapIntensity:1.15,clearcoat:.18,clearcoatRoughness:.3}),this.shellMatOpaque=new yt({color:new Ee("#C9C4B8"),metalness:.02,roughness:.56,side:Qt,envMapIntensity:.78}),this.shellMatFresnel=this._createFresnelShaderMaterial(),this.accentMat=new yt({color:new Ee("#1B1E26"),metalness:.08,roughness:.24,envMapIntensity:1.1}),this.pcbMat=new yt({map:this.fallbackPcbMap,color:new Ee("#a7accb"),roughness:.54,metalness:.16,side:Kt,envMapIntensity:.72}),this.buttonLightMat=new yt({color:new Ee("#C5C8CE"),roughness:.42,metalness:.02,envMapIntensity:.82}),this.buttonDarkMat=new yt({color:new Ee("#B3B7BE"),roughness:.46,metalness:.02,envMapIntensity:.78}),this.shoulderMat=new yt({color:new Ee("#CFD2D8"),roughness:.44,metalness:.02,envMapIntensity:.85}),this.ledMat=new yt({color:new Ee("#2B352D"),emissive:new Ee("#4AF572"),emissiveIntensity:0,roughness:.22,metalness:0}),pg(this.ledMat,this.finish.uniforms),this.cartSlotMat=new yt({color:new Ee("#181B22"),roughness:.62,metalness:.2}),this.finish.install(this.buttonLightMat,"button"),this.finish.install(this.buttonDarkMat,"button"),this.finish.install(this.shoulderMat,"button"),this.finish.install(this.shellMatPhysical,"shell"),this.finish.install(this.shellMatOpaque,"shell"),this.bezelPrint=this._createBezelPrint(),this.currentExpB="fresnel",this.currentShell="glacier",this.currentCustomColor="#7EA8C8",this._tmpColor=new Ee}_createFresnelShaderMaterial(){return new wt({transparent:!0,depthWrite:!0,side:Qt,uniforms:{...this.finish.uniforms,...this.finish.mouldUniforms,uBaseColor:{value:new Ee("#9BA3BE")},uFresnelColor:{value:new Ee("#D8DFF4")},uKeyDir:{value:new J(.45,.72,.82).normalize()},uFillDir:{value:new J(-.62,.25,.62).normalize()},uRimDir:{value:new J(-.55,.42,-.58).normalize()},uAoMap:{value:null},uHasAo:{value:0},uTranslucent:{value:1},uOpacity:{value:.52},uInside:{value:null},uDepth:{value:null},uResolution:{value:new Qe},uLens:{value:new J}},vertexShader:`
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
        ${zo}
        ${Go}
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
      `})}_createFallbackPcbTexture(){const e=document.createElement("canvas");e.width=256,e.height=160;const t=e.getContext("2d");t.fillStyle="#242b33",t.fillRect(0,0,256,160),t.strokeStyle="#3c4654",t.lineWidth=2;for(let a=14;a<246;a+=14)t.beginPath(),t.moveTo(a,14),t.lineTo(a,146),t.stroke();t.fillStyle="#14181f",t.fillRect(88,52,68,52),t.fillStyle="#8b95a6",t.font="bold 10px monospace",t.fillText("SUNAMI-01",93,82);const i=new hi(e);return i.flipY=!1,i.colorSpace=tn,i.needsUpdate=!0,i}bindMould(e,t){const i=this.finish.mouldUniforms,a=e?.normal||null,s=e?.roughness||null;if(!(i.uMouldNormal.value===a&&i.uMouldRoughness.value===s)){i.uMouldNormal.value=a,i.uMouldRoughness.value=s,i.uMould.value=+(!!a&&!!s);for(const r of[this.shellMatPhysical,this.shellMatOpaque,this.buttonLightMat,this.buttonDarkMat,this.shoulderMat,t]){r.normalMap=a,r.roughnessMap=s;const o=r===this.shellMatPhysical||r===this.shellMatOpaque?.66:r===t?.7:1.05;r.normalScale.set(o,-o),r.needsUpdate=!0}}}setTextures({aoMap:e,pcbMap:t,aoChannel:i=0}){const a=e||null,s=t||null,r=i===1?1:0,o=a!==this.aoMap||+!!this.shellMatFresnel.defines.HAS_UV1!==r,l=s!==this.pcbMap;if(!o&&!l)return;this.aoMap=a,this.aoMap&&(this.aoMap.channel=i,this.aoMap.flipY=!1,this.aoMap.needsUpdate=!0),this.pcbMap=s,this.pcbMap&&(this.pcbMap.flipY=!1,this.pcbMap.needsUpdate=!0);const d=this.pcbMap||this.fallbackPcbMap;if((l||!this.pcbMat.map)&&(this.pcbMat.map=d,this.pcbMat.needsUpdate=!0),o){this.shellMatPhysical.aoMap=this.aoMap,this.shellMatPhysical.aoMapIntensity=this.aoMap?.68:0,this.shellMatPhysical.needsUpdate=!0,this.shellMatOpaque.aoMap=this.aoMap,this.shellMatOpaque.aoMapIntensity=this.aoMap?.72:0,this.shellMatOpaque.needsUpdate=!0;const h=this.shellMatFresnel.uniforms;h.uAoMap.value=this.aoMap,h.uHasAo.value=this.aoMap?1:0,+!!this.shellMatFresnel.defines.HAS_UV1!==r&&(r?this.shellMatFresnel.defines.HAS_UV1=1:delete this.shellMatFresnel.defines.HAS_UV1,this.shellMatFresnel.needsUpdate=!0)}}getShellMaterial(){return this._getResolvedPreset().translucent?this.currentExpB==="physical"?this.shellMatPhysical:this.shellMatFresnel:this.currentExpB==="fresnel"?this.shellMatFresnel:this.shellMatOpaque}_getResolvedPreset(){const e=zr[this.currentShell]||zr.glacier;if(this.currentShell!=="custom")return e;this._tmpColor.set(this.currentCustomColor||e.color);const t=this._tmpColor.clone().multiplyScalar(.75),i=this._tmpColor.clone().lerp(new Ee("#ffffff"),.56);return{...e,color:`#${this._tmpColor.getHexString()}`,attenuation:`#${t.getHexString()}`,fresnelColor:`#${i.getHexString()}`}}applyConfig({expB:e,shell:t,customColor:i,wear:a,form:s}){a&&this.finish.setLevel(a),s&&(this.finish.uniforms.uHorizontal.value=+(s==="gba")),e&&(this.currentExpB=e),t&&(this.currentShell=t),i&&(this.currentCustomColor=i);const r=this._getResolvedPreset(),o=this.shellMatPhysical.transparent;this.shellMatPhysical.color.set(r.color).lerp(this._tmpColor.set(r.fresnelColor),.34),this.shellMatPhysical.attenuationColor.set(r.attenuation),this.shellMatPhysical.roughness=r.roughness,this.shellMatPhysical.transmission=r.translucent?r.transmission:0,this.shellMatPhysical.transparent=r.translucent,this.shellMatPhysical.opacity=1,o!==r.translucent&&(this.shellMatPhysical.needsUpdate=!0),this.shellMatOpaque.color.set(r.color),this.shellMatOpaque.roughness=r.roughness;const l=this.shellMatFresnel.transparent,d=this.shellMatFresnel.uniforms;return d.uBaseColor.value.set(r.color),d.uFresnelColor.value.set(r.fresnelColor),d.uTranslucent.value=r.translucent?1:0,d.uOpacity.value=r.translucent?Math.min(r.opacity??.52,.78):1,this.shellMatFresnel.transparent=r.translucent,this.shellMatFresnel.depthWrite=!0,this.shellMatFresnel.side=Qt,l!==r.translucent&&(this.shellMatFresnel.needsUpdate=!0),this.accentMat.color.set(r.accentColor),this.buttonLightMat.color.set(r.buttonColor),this.buttonDarkMat.color.set(r.darkButtonColor),this.shoulderMat.color.set(this.currentShell==="warmgrey"?"#A5A095":"#CFD2D8"),this.getShellMaterial()}setLedState(e,t=0){this.finish.uniforms.uLamp.value=e==="off"?0:e==="boot"?.89+.055*Math.sin(t*7):.75+.035*Math.sin(t*2.4),e==="off"?(this.ledMat.emissiveIntensity=0,this.ledMat.color.set("#3A3F45")):e==="boot"?(this.ledMat.color.set("#4AF572"),this.ledMat.emissive.set("#4AF572"),this.ledMat.emissiveIntensity=1.8+Math.sin(t*7)*.35):(this.ledMat.color.set("#4AF572"),this.ledMat.emissive.set("#4AF572"),this.ledMat.emissiveIntensity=1.35+Math.sin(t*2.4)*.18)}dispose(){this.finish.dispose(),this.bezelPrint.dispose(),this.fallbackPcbMap.dispose(),this.shellMatPhysical.dispose(),this.shellMatOpaque.dispose(),this.shellMatFresnel.dispose(),this.accentMat.dispose(),this.pcbMat.dispose(),this.buttonLightMat.dispose(),this.buttonDarkMat.dispose(),this.shoulderMat.dispose(),this.ledMat.dispose(),this.cartSlotMat.dispose()}}class yg{constructor(e,t){this.cap=e,this.rod=t,this.origin=e.position.clone(),this.rodRest=t.position.clone();const{axle:i,contact:a,normal:s,travel:r,headRadius:o}=e.userData;this.pivot=new J(...i),this.axis=new J(...s);const l=new J(...a).sub(this.pivot);this.lever=l.x*this.axis.y-l.y*this.axis.x,this.offset=l.dot(this.axis)-o;const{lever:d,offset:h}=this,u=Math.sqrt(d*d-(2*h-r)*r);this.arc=2*Math.atan(-r/(d+Math.sign(d)*u))}setPress(e){const t=this.arc*e;this.cap.rotation.z=t,this.cap.position.copy(this.pivot).applyQuaternion(this.cap.quaternion).negate().add(this.pivot).add(this.origin);const i=this.lever*Math.tan(t)+this.offset*(1/Math.cos(t)-1);this.rod.position.copy(this.rodRest).addScaledVector(this.axis,i)}}const Gr={Up:[0,1],Down:[0,-1],Left:[-1,0],Right:[1,0]};class wg{constructor(e){const t=e.parent;e.updateWorldMatrix(!0,!0);const i=new nn().setFromObject(e),a=this.pivot=new Pt;a.name="DPadHinge",t.worldToLocal(i.getCenter(a.position)),t.add(a),e.position.sub(a.position),a.add(e),this.rest=a.position.z,this.held=new Map,this.tilt=new Qe,this.target=new Qe,this.reset()}directionAt(e){const t=this.pivot.worldToLocal(e.clone());return Math.abs(t.x)>Math.abs(t.y)?t.x>0?"Right":"Left":t.y>0?"Up":"Down"}press(e,t){t!=null&&(this.held.delete(t),this.held.set(t,e)),this.target.fromArray(Gr[e]),this.tap=.083,this.active=!0}release(e){if(e==null)return this.reset();this.held.delete(e);const t=Array.from(this.held.values()).at(-1);t&&this.target.fromArray(Gr[t])}update(e){if(!this.active)return;this.tap<=0&&!this.held.size&&this.target.set(0,0),this.tap-=e;const t=this.target.lengthSq()?39:29;if(this.tilt.lerp(this.target,1-Math.exp(-t*e)),!this.held.size&&this.tap<=0&&this.tilt.lengthSq()<1e-5)return this.reset();const i=gn.degToRad(6.6);this.pivot.rotation.set(-this.tilt.y*i,this.tilt.x*i,0),this.pivot.position.z=this.rest-.0026*this.tilt.length()}reset(){this.active=!1,this.tap=0,this.held.clear(),this.tilt.set(0,0),this.target.set(0,0),this.pivot.rotation.set(0,0,0),this.pivot.position.z=this.rest}}function Ig(n,e){return new wt({name:"Mat_ScreenLCD",uniforms:{...e.uniforms,uMap:{value:n},uBloom:{value:Jt.bloom},uLcdGrid:{value:.06},uMaskStrength:{value:document.documentElement.dataset.mask==="off"?0:document.documentElement.dataset.mask==="strong"?1.5:1},uWindow:{value:new Et},uGap:{value:0}},vertexShader:`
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
    `})}function Cg(n,e){return new wt({name:"Mat_BezelRim",uniforms:{...n.uniforms,...n.mouldUniforms,uPanel:{value:e},uBloom:{value:Jt.bloom},uAperture:{value:new Et},uDepthRange:{value:new Qe}},transparent:!0,depthWrite:!1,side:Qt,vertexShader:`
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
      ${zo}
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
    `})}const Rg=-10,Dg=["M36 12H25Q24 8 18 8Q12 8 12 11C12 16 37 12 37 27Q37 40 18 40Q0 40 0 26H11Q12 32 19 32Q25 32 25 28C25 23 1 27 1 12Q1 0 18 0Q35 0 36 12Z","M40 1H51V23Q51 31 59 31Q66 31 66 23V1H77V24Q77 40 58 40Q40 40 40 24Z","M81 39V1H92L109 23V1H119V39H108L91 17V39Z","M119 39 136 1H148L165 39H153L150 32H133L130 39ZM136 24H147L142 11Z","M165 39V1H181L189 24 198 1H213V39H203V13L193 39H185L175 13V39Z","M217 1H228V39H217Z"],Ng=["M0 31 18 1H30L49 31H37L24 9 16 23H27L32 31Z","M46 31V1H74C91 1 93 18 80 21L93 31H78L63 17H73Q81 12 74 9H56V31Z","M128 1 123 9H106C95 9 95 23 106 23H128L122 31H105C80 31 80 1 105 1Z","M129 1H139V12H158V1H168V31H158V20H139V31H129Z","M172 1H182V31H172Z","M182 1H195L207 22 219 1H231L213 31H201Z","M231 1H268L263 9H241V12H263L258 19H241V23H267L262 31H231Z"];function Pg(n,e,t){function i(r,o,l,d,h,u,c,p=!1){const M=document.createElement("canvas");M.width=o*2,M.height=l*2;const b=M.getContext("2d");b.scale(2,2),b.translate(o/2,l/2),b.textAlign="center",b.textBaseline="middle",c(b);const f=new hi(M);f.colorSpace=tn,f.anisotropy=4;const m={map:f,transparent:!0,depthWrite:!1,toneMapped:!1},E=p?t.foil(m):new $t(m);p||t.print(E,.29);const y=new je(new en(o/1e3,l/1e3),E);return y.position.set(d/1e3,h/1e3,u/1e3),y.renderOrder=5,y.userData.print=!0,y.raycast=()=>{},r.add(y),e.push(f,E),y}const{rawScene:a}=n,s=i(a,480,60,0,-239,79.65,r=>{r.fillStyle="#fff",r.scale(.84,.84),r.transform(1,0,Math.tan(Rg*Math.PI/180),1,0,0);function o(l,d,h,u){l.forEach((c,p)=>{r.save(),r.translate(d+u[p],h),r.fill(new Path2D(c),"evenodd"),r.restore()})}o(Dg,-266,-20,[0,0,0,3,6,6]),o(Ng,-11,-14,[-8,-3,2,4,3,5.5,8])},!0);s.name="SUNAMI ARCHIVE",i(a,1440,780,0,0,95,r=>{function o(d,h,u,c,p=0,M=1){r.save(),r.translate(d,h),r.rotate(p),r.globalAlpha=M;const b=r.createLinearGradient(0,-c/2,0,c/2);b.addColorStop(0,"#26284448"),b.addColorStop(.42,"#4d52711c"),b.addColorStop(1,"#b0c5fd14"),r.beginPath(),r.roundRect(-u/2,-c/2,u,c,c/2),r.fillStyle=b,r.fill(),r.lineWidth=2,r.strokeStyle="#acb3cd14",r.stroke(),r.restore()}function l(d,h,u){const c=r.createRadialGradient(d,h,u*.55,d-4,h+6,u*1.35);c.addColorStop(0,"#0b1025"),c.addColorStop(.52,"#14192aed"),c.addColorStop(.72,"#14192a8a"),c.addColorStop(1,"#14192a00"),r.fillStyle=c,r.fillRect(d-u*1.6,h-u*1.6,u*3.2,u*3.2)}o(-536,-76,247,247),o(532,-62,286,144,-.318);for(const[d,h,u]of[[601,-85,48],[464,-40,48],[-440,128,25],[-441,210,25]])l(d,h,u);r.save(),r.translate(-536,-76),r.fillStyle="#16182aee",r.shadowColor="#121429e0",r.shadowBlur=15,r.shadowOffsetX=4,r.shadowOffsetY=12;for(let d=0;d<2;d++)r.beginPath(),r.roundRect(-100,-38,200,76,9),r.fill(),r.rotate(Math.PI/2);r.restore()})}class Lg{constructor(e,t){this.shellMaterials=e,this.screenRenderer=t,this.root=new Pt,this.root.name="ConsoleRigRoot",this.loader=new ja,this.texLoader=new Va,this.formEntries=new Map,this.loadedTextures={ao:new Map,pcb:new Map},this.loadedTextureNames=new Set,this.activeForm="gba",this.activeEntry=null,this.screenMat=Ig(t.texture,e.finish),this.lensMat=Cg(e.finish,t.texture),this.buttonPressTimers=new Map,this._ownedCleanResources=[],this._cleanTrimMat=new yt({color:new Ee("#CDD2DC"),roughness:.42,metalness:.06,envMapIntensity:.85,side:Qt}),e.finish.install(this._cleanTrimMat,"button"),this._tmpBox=new nn,this._tmpSize=new J,this._tmpCenter=new J,this._tmpQuat=new Ha,this._tmpVecA=new J,this._tmpVecB=new J}async loadForm(e){if(this.formEntries.has(e))return this.formEntries.get(e);const t=ar[e]||ar.gba,i=Ci(t);let a=null;try{a=await this._loadGltf(i)}catch{a=null}const s=a?this._buildEntryFromGltf(e,a.scene,t):this._buildFallbackEntry(e);return s.group.visible=!1,this.root.add(s.group),this.formEntries.set(e,s),s}async loadTexturesForForm(e){const t=await this._loadFirstTexture(sr.ao[e]||[],`ao-${e}`,!0),i=await this._loadFirstTexture(sr.pcb[e]||[],`pcb-${e}`,!1);return this.loadedTextures.ao.set(e,t),this.loadedTextures.pcb.set(e,i),{aoMap:t,pcbMap:i}}async _loadFirstTexture(e,t,i){const a=i?this.loadedTextures.ao:this.loadedTextures.pcb;if(a.has(t))return a.get(t);for(const s of e){const r=Ci(s);try{const o=await this._loadTexture(r);return o.flipY=!1,o.colorSpace=i?Hn:tn,o.anisotropy=4,o.needsUpdate=!0,this.loadedTextureNames.add(s.split("/").pop()),o}catch{}}return null}_loadGltf(e){return new Promise((t,i)=>{this.loader.load(e,t,void 0,i)})}_loadTexture(e){return new Promise((t,i)=>{this.texLoader.load(e,t,void 0,i)})}_buildEntryFromGltf(e,t,i){const a=new Pt;a.name=`Console_${e}`,t.updateMatrixWorld(!0);const s=new nn().setFromObject(t),r=s.getSize(new J),o=s.getCenter(new J),l=Math.max(r.x,r.y,.01),h=(e==="gb"?1.24:e==="gbasp"?1.26:1.44)/l;t.scale.setScalar(h),t.position.set(-o.x*h,-o.y*h,-o.z*h),a.add(t),a.updateMatrixWorld(!0);const u={},c={},p=[];t.traverse(X=>{Xc.includes(X.name)&&!u[X.name]&&(u[X.name]=X,c[X.name]=X.position.clone()),(X.name==="PCBInner_Details"||X.name==="HardwareTrim"||X.name==="ShellInternal"||X.name.startsWith("Internal"))&&p.push(X)});const M=u.ShellOuter?.material;let b=null;if(e==="gba"&&M?.normalMap&&M.roughnessMap){b={normal:M.normalMap,roughness:M.roughnessMap};for(const X of Object.values(b))X.anisotropy=4,this.loadedTextureNames.add(X.name)}const f=this._extractScreenLocalCorners(u.ScreenPlane,e),m=new Bt().copy(a.matrixWorld).invert(),E=new J;let y=.6,w=.4;if(u.ScreenPlane){const X=new Bt().multiplyMatrices(m,u.ScreenPlane.matrixWorld),V=f.map(O=>O.clone().applyMatrix4(X));for(const O of V)E.add(O);E.multiplyScalar(.25),y=V[0].distanceTo(V[1]),w=V[0].distanceTo(V[3])}const I=new Pt;I.name="SeatedCartMount";const A=e==="gba"?u.CartSlot:null,N=A?.position||new J(0,.39,-.04);I.position.copy(N).sub(o).multiplyScalar(h),I.userData.seatedOffsetY=(A?.userData.seatedOffsetY??-.04)*h,I.userData.seatedOffsetZ=(A?.userData.seatedOffsetZ??0)*h,I.userData.seatedScale=.6*h/.475,a.add(I);const _=u.ScreenPlane,x=_?.userData.window;let C=null;if(x&&u.ShellAccent){const[X,V,O,B,G]=x,K=new nn().setFromObject(u.ShellAccent).max,le=t.worldToLocal(K).x;C=new J((X+B/2+le)*.5,V-G/2+.022,O).sub(_.position)}const R=new nn().setFromObject(a),U={form:e,group:a,rawScene:t,mould:b,nodes:u,internalNodes:p,nodeBasePos:c,screenLocalCorners:f,screenLocalCenter:E,lensMark:C,screenLocalW:y,screenLocalH:w,shellLocalBox:R,slotMount:I,isFallback:!1,modelFile:i.split("/").pop()};u.DPad&&(U.pad=new wg(u.DPad)),U.shoulders={};for(const X of["L","R"]){const V="Btn"+X,O=u[V],B=t.getObjectByName("InternalPlunger"+X);O?.userData.axle&&B&&(U.shoulders[V]=new yg(O,B))}return e==="gba"&&mg(t),this._bindMaterials(U),e==="gba"&&Pg(U,this._ownedCleanResources,this.shellMaterials.finish),U}_buildFallbackEntry(e){const t=new Pt;t.name=`ConsoleFallback_${e}`;const i={},a={},s=e==="gb"||e==="gbasp"?.92:1.44,r=e==="gb"?1.46:e==="gbasp"?1.56:.84,o=.24,l=new je(new Tn(s,r,o),this.shellMaterials.getShellMaterial());l.name="ShellOuter",t.add(l),i.ShellOuter=l;const d=new je(new Tn(s*.86,r*.8,.03),this.shellMaterials.pcbMat);d.name="PCBInner",d.position.set(0,0,-.02),t.add(d),i.PCBInner=d;const h=e==="gb"?.62:.68,u=h/(rr[e]||1.5),c=new je(new en(h,u),this.screenMat);c.name="ScreenPlane",c.position.set(0,.04,o*.5+.008),t.add(c),i.ScreenPlane=c;const p=new je(new Tn(.56,.06,.08),this.shellMaterials.cartSlotMat);p.name="CartSlot",p.position.set(0,r*.5,-.02),t.add(p),i.CartSlot=p;const M=new Pt;M.position.set(0,r*.5,-.02),t.add(M);const b=this._extractScreenLocalCorners(c,e);return{form:e,group:t,rawScene:t,nodes:i,internalNodes:[],nodeBasePos:a,screenLocalCorners:b,screenLocalCenter:c.position.clone(),screenLocalW:h,screenLocalH:u,shellLocalBox:new nn().setFromObject(t),slotMount:M,isFallback:!0,modelFile:`fallback-${e}`}}_extractScreenLocalCorners(e,t){if(e?.userData.window){const[r,o,,l,d]=e.userData.window;return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,u])=>new J(r+h*l/2,o+u*d/2,e.position.z).sub(e.position))}if(e&&e.isMesh&&e.geometry){e.geometry.computeBoundingBox();const r=e.geometry.boundingBox;if(r){const o=(r.min.z+r.max.z)*.5;return[new J(r.min.x,r.min.y,o),new J(r.max.x,r.min.y,o),new J(r.max.x,r.max.y,o),new J(r.min.x,r.max.y,o)]}}const i=rr[t]||1.5,a=.34,s=a/i;return[new J(-a,-s,0),new J(a,-s,0),new J(a,s,0),new J(-a,s,0)]}_bindMaterials(e){const{nodes:t,internalNodes:i}=e,a=(d,h,u=3)=>{d&&d.traverse(c=>{c.isMesh&&(c.material=h,c.renderOrder=u)})};this.shellMaterials.bindMould(e.mould,this._cleanTrimMat);const s=this.shellMaterials.getShellMaterial();if(t.ShellOuter){let d=0,h=null;t.ShellOuter.traverse(u=>{!u.isMesh||u.userData.print||(u.geometry?.attributes?.uv1&&(d=1),u.material?.aoMap&&!u.userData.originalAoMap&&(u.userData.originalAoMap=u.material.aoMap),u.userData.originalAoMap&&(h=u.userData.originalAoMap),u.material=s,u.renderOrder=2)}),this.shellMaterials.setTextures({aoMap:this.shellMaterials.aoMap||h,pcbMap:this.shellMaterials.pcbMap,aoChannel:d})}t.PCBInner&&t.PCBInner.traverse(d=>{d.isMesh&&(d.material=this.shellMaterials.pcbMat,d.renderOrder=0)});for(const d of i||[])d.traverse(h=>{h.isMesh&&(h.renderOrder=1)});a(t.ScreenPlane,this.screenMat,3);const r=t.ScreenPlane,o=this.screenMat.uniforms;if(r?.userData.window){const[d,h,u,c,p]=r.userData.window;o.uGap.value=u-r.position.z,o.uWindow.value.set(d-r.position.x,h-r.position.y,c,p),this.lensMat.uniforms.uAperture.value.set(d,h,c,p),this.lensMat.uniforms.uDepthRange.value.fromArray(r.userData.glassBounds)}else o.uGap.value=0;t.ShellAccent&&t.ShellAccent.traverse(d=>{if(!d.isMesh||d.userData.print)return;const h=String(d.material?.name||"");if(h==="Mat_DisplaySeal")return;if(e.form==="gba"&&h==="Mat_BezelRim"&&r?.userData.window){d.material=this.lensMat,d.renderOrder=6;return}if(e.form==="gba"&&h==="Mat_BezelAccent"){d.material=this.shellMaterials.bezelPrint,d.renderOrder=3;return}if(!!d.material?.map||h.includes("Accent")||h.includes("Print")||h.includes("Plate")||h.includes("Plaque")){d.renderOrder=3;return}d.material=this.shellMaterials.accentMat,d.renderOrder=3});const l=(d,h)=>{d&&d.traverse(u=>{if(!u.isMesh||u.userData.print)return;const c=String(u.material?.name||"");if(u.material?.map||c.includes("Cap")||c.includes("WellFrosted")){u.renderOrder=3;return}u.material=h,u.renderOrder=3})};t.HardwareTrim&&t.HardwareTrim.traverse(d=>{if(!d.isMesh||d.userData.print)return;const h=String(d.material?.name||"");if(h==="Mat_LinkPort"){d.renderOrder=3;const u=d.material;u.envMapIntensity=1.12,u.customProgramCacheKey=()=>"link-port",u.onBeforeCompile=c=>{c.vertexShader=`varying vec3 vSocket;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSocket=position;`),c.fragmentShader=`varying vec3 vSocket;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
                vec3 r = reflect(-normalize(vViewPosition),normal);
                float band = r.x+.59*r.y+12.*(vSocket.x-.059)+6.*(vSocket.z-.056);
                float strip = 1.-smoothstep(.02,.22,abs(band+.12));
                float cut = 1.-smoothstep(.07,.35,abs(band-.36));
                vec3 steel=outgoingLight/(.85+1.3*outgoingLight);
                steel=steel*(1.-cut*.68)+vec3(.075,.083,.112);
                steel+=vec3(.42,.48,.60)*strip*(1.-roughnessFactor);
                outgoingLight=mix(outgoingLight,steel,metalnessFactor);
                #include <opaque_fragment>`)};return}(e.form==="gba"||h.includes("GRHardware"))&&(d.material=this._cleanTrimMat,d.renderOrder=3)}),a(t.PowerLED,this.shellMaterials.ledMat,4),l(t.DPad,this.shellMaterials.buttonDarkMat),l(t.BtnA,this.shellMaterials.buttonLightMat),l(t.BtnB,this.shellMaterials.buttonLightMat),l(t.BtnStart,this.shellMaterials.buttonDarkMat),l(t.BtnSelect,this.shellMaterials.buttonDarkMat),l(t.BtnL,this.shellMaterials.shoulderMat),l(t.BtnR,this.shellMaterials.shoulderMat),t.CartSlot&&t.CartSlot.traverse(d=>{if(!d.isMesh||d.userData.print)return;const h=String(d.material?.name||"");if(h.includes("Gold")||h.includes("Metal")){d.renderOrder=1;return}d.material=this.shellMaterials.cartSlotMat,d.renderOrder=1})}async setActiveForm(e){const t=["gba","gb","gbasp"].includes(e)?e:"gba";this.activeForm=t;const i=await this.loadForm(t),a=await this.loadTexturesForForm(t);this.shellMaterials.setTextures(a),this.shellMaterials.applyConfig({});for(const[s,r]of this.formEntries.entries())r.group.visible=s===t;return this.activeEntry!==i&&this.activeEntry?.pad?.reset(),this.activeEntry=i,this._bindMaterials(i),i}refreshMaterials(){this.activeEntry&&this._bindMaterials(this.activeEntry)}pressButton(e){this.buttonPressTimers.set(e,.14)}update(e){if(this.activeEntry){this.activeEntry.pad?.update(e);for(const[t,i]of this.buttonPressTimers.entries()){const a=i-e,s=this.activeEntry.nodes[t],r=this.activeEntry.nodeBasePos[t];if(s&&r)if(a<=0)s.position.copy(r),this.activeEntry.shoulders?.[t]?.setPress(0),this.buttonPressTimers.delete(t);else{const o=Math.sin(a/.14*Math.PI),l=this.activeEntry.shoulders?.[t];l?l.setPress(o):s.position.set(r.x,r.y,r.z-o*.014),this.buttonPressTimers.set(t,a)}else this.buttonPressTimers.delete(t)}}}setScreenLcdGrid(e){this.screenMat.uniforms.uLcdGrid.value=e}getScreenMetricsLocal(){if(!this.activeEntry)return{center:new J(0,0,.08),w:.6,h:.4,shellW:1.44,shellH:.84};const e=this.activeEntry,t=e.shellLocalBox.getSize(this._tmpSize);return{center:e.screenLocalCenter,w:e.screenLocalW,h:e.screenLocalH,shellW:t.x,shellH:t.y}}getScreenCornersWorld(e){if(!this.activeEntry||!this.activeEntry.nodes.ScreenPlane)return!1;this.root.updateMatrixWorld(!0);const t=this.activeEntry.nodes.ScreenPlane,i=this.activeEntry.screenLocalCorners;for(let a=0;a<4;a++)e[a].copy(i[a]).applyMatrix4(t.matrixWorld);return!0}getScreenCenterWorld(e){if(!this.activeEntry||!this.activeEntry.nodes.ScreenPlane)return e.copy(this.root.position);this.root.updateMatrixWorld(!0);const t=this.activeEntry.screenLocalCorners;e.set(0,0,0);for(let i=0;i<4;i++)e.add(t[i]);return e.multiplyScalar(.25).applyMatrix4(this.activeEntry.nodes.ScreenPlane.matrixWorld),e}getScreenNormalWorld(e){return!this.activeEntry||!this.activeEntry.nodes.ScreenPlane?e.set(0,0,1):(this.root.updateMatrixWorld(!0),this.activeEntry.nodes.ScreenPlane.getWorldQuaternion(this._tmpQuat),e.set(0,0,1).applyQuaternion(this._tmpQuat).normalize(),e.z<0&&e.negate(),e)}getSlotMount(){return this.activeEntry?.slotMount||null}getCartSlotWorldPosition(e){const t=this.getSlotMount();return t?(this.root.updateMatrixWorld(!0),t.getWorldPosition(e)):e.set(0,.25,0)}getLoadedInfo(){const e=[],t=[];for(const i of this.formEntries.values())i.isFallback?t.push(i.modelFile):e.push(i.modelFile);return{loadedModels:e,fallbackModels:t,loadedTextures:Array.from(this.loadedTextureNames)}}dispose(){for(const e of this.formEntries.values()){if(e.mould)for(const t of Object.values(e.mould))t.dispose();e.group.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.dispose()})}this.formEntries.clear();for(const e of this.loadedTextures.ao.values())e&&e.dispose();for(const e of this.loadedTextures.pcb.values())e&&e.dispose();for(const e of this._ownedCleanResources)e.dispose();this._ownedCleanResources=[],this._cleanTrimMat.dispose(),this.screenMat.dispose(),this.lensMat.dispose()}}const Rn=128;class Ug{constructor(e){this.spec=e;const t=e?.zzzArchiveFilter||{};this.overlayScene=new Yi,this.overlayCamera=new Zi(-1,1,1,-1,0,1),this.overlayMat=new wt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:0},uShutter:{value:0},uShutterPos:{value:0},uChroma:{value:0},uFlash:{value:0},uLcdOpacity:{value:0},uFilterStrength:{value:.72},uScanlineOpacity:{value:t.scanlineOpacity??.055},uGrainStrength:{value:t.grainStrength??.028},uEdgeChromaPx:{value:t.edgeChromaPx??1.4},uMaskRect:{value:new Et(0,0,0,0)},uAccent:{value:new Ee(e?.palette?.accent||"#E8F700")},uResolution:{value:new Qe(1440,900)}},vertexShader:`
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
      `}),this.overlayGeo=new en(2,2),this.overlayMesh=new je(this.overlayGeo,this.overlayMat),this.overlayMesh.frustumCulled=!1,this.overlayScene.add(this.overlayMesh),this.positions=new Float32Array(Rn*3),this.velocities=new Float32Array(Rn*3),this.lives=new Float32Array(Rn),this.maxLives=new Float32Array(Rn),this.colors=new Float32Array(Rn*3),this.sparkGeo=new ui,this.sparkGeo.setAttribute("position",new sn(this.positions,3)),this.sparkGeo.setAttribute("aLife",new sn(this.lives,1)),this.sparkGeo.setAttribute("aMaxLife",new sn(this.maxLives,1)),this.sparkGeo.setAttribute("aColor",new sn(this.colors,3)),this.sparkMat=new wt({transparent:!0,depthTest:!1,depthWrite:!1,blending:ya,vertexShader:`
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
      `}),this.points=new mo(this.sparkGeo,this.sparkMat),this.points.frustumCulled=!1,this.points.visible=!1,this.activeSparkCount=0,this._sparkCursor=0,this._tmpColor=new Ee,this._paletteHex=["#E8F700","#58c4ff","#f472b6","#ffffff"]}attachSparksTo(e){e.add(this.points)}setMotionSpec(e){this.spec=e;const t=e?.zzzArchiveFilter||{},i=this.overlayMat.uniforms;t.scanlineOpacity!==void 0&&(i.uScanlineOpacity.value=t.scanlineOpacity),t.grainStrength!==void 0&&(i.uGrainStrength.value=t.grainStrength),t.edgeChromaPx!==void 0&&(i.uEdgeChromaPx.value=t.edgeChromaPx)}setResolution(e,t){this.overlayMat.uniforms.uResolution.value.set(Math.max(1,e),Math.max(1,t))}setAccent(e){e&&(this.overlayMat.uniforms.uAccent.value.set(e),this._paletteHex[0]=e)}setArchiveFilter(e){this.overlayMat.uniforms.uFilterStrength.value=We(e,0,1)}setReadingMaskRect(e,t,i){const a=this.overlayMat.uniforms.uMaskRect.value;if(!e||!e.visible||t<=0||i<=0){a.set(0,0,0,0);return}const s=We(e.left/t,0,1),r=We((e.left+e.width)/t,0,1),o=We(1-(e.top+e.height)/i,0,1),l=We(1-e.top/i,0,1);a.set(s,o,r,l)}cancel(){this.activeSparkCount=0,this.lives.fill(0),this.points.visible=!1,this.setFlash(0),this.setShutterState(0,!1)}burst(e,t=48,i=2.6){const a=Math.min(Rn,t|0);for(let s=0;s<a;s++){const r=this._sparkCursor%Rn;this._sparkCursor++;const o=r*3;this.positions[o]=e.x+(Math.random()-.5)*.2,this.positions[o+1]=e.y+(Math.random()-.5)*.14,this.positions[o+2]=e.z+.16;const l=Math.PI*2*s/a+(Math.random()-.5)*.35,d=i*(.45+Math.random()*.9);this.velocities[o]=Math.cos(l)*d,this.velocities[o+1]=Math.sin(l)*d*.85,this.velocities[o+2]=(Math.random()-.2)*d*.5;const h=.24+Math.random()*.24;this.lives[r]=h,this.maxLives[r]=h,this._tmpColor.set([16756312,9038591,16774868][s%3]),this.colors[o]=this._tmpColor.r,this.colors[o+1]=this._tmpColor.g,this.colors[o+2]=this._tmpColor.b}this.points.visible=!0,this.activeSparkCount=Math.max(this.activeSparkCount,a),this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.aLife.needsUpdate=!0,this.sparkGeo.attributes.aMaxLife.needsUpdate=!0,this.sparkGeo.attributes.aColor.needsUpdate=!0}setShutterState(e,t){const i=this.overlayMat.uniforms;if(!t){i.uShutter.value=0,i.uChroma.value=0,i.uFlash.value=0;return}const a=We(e,0,1),s=Math.sin(a*Math.PI);i.uShutter.value=s*.9,i.uShutterPos.value=1-a,i.uChroma.value=s*(this.spec.chromaticAberration?.maxOffset||.012)*40,i.uFlash.value=Math.pow(Math.max(0,1-Math.abs(a-.55)*4),2)*.5}setFlash(e){this.overlayMat.uniforms.uFlash.value=We(e,0,1)}setLcdOpacity(e){this.overlayMat.uniforms.uLcdOpacity.value=We(e,0,.12)}update(e,t){if(this.overlayMat.uniforms.uTime.value=t,this.activeSparkCount<=0)return;const i=Math.pow(.94,e*60);let a=0;for(let s=0;s<Rn;s++){let r=this.lives[s];if(r<=0)continue;if(r-=e,r<=0){this.lives[s]=0;continue}a++,this.lives[s]=r;const o=s*3;this.positions[o]+=this.velocities[o]*e,this.positions[o+1]+=this.velocities[o+1]*e,this.positions[o+2]+=this.velocities[o+2]*e,this.velocities[o]*=i,this.velocities[o+1]=this.velocities[o+1]*i-1*e}this.activeSparkCount=a,this.points.visible=a>0,this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.aLife.needsUpdate=!0}renderOverlay(e){const t=this.overlayMat.uniforms;if(!(t.uShutter.value>.001||t.uFlash.value>.001||t.uLcdOpacity.value>.001||t.uFilterStrength.value>.01))return;const a=e.autoClear;e.autoClear=!1,e.clearDepth(),e.render(this.overlayScene,this.overlayCamera),e.autoClear=a}dispose(){this.overlayGeo.dispose(),this.overlayMat.dispose(),this.sparkGeo.dispose(),this.sparkMat.dispose()}}class Og{constructor(){this.camPos=new J(0,0,4.2),this.camTarget=new J(0,0,0),this.targetCamPos=new J(0,0,4.2),this.targetCamTarget=new J(0,0,0),this.consolePos=new J(0,-.22,0),this.consoleRot=new Ai(0,0,0),this.consoleScale=2.4,this._corners=[new J,new J,new J,new J],this._mark=new J,this._rectCache={left:0,top:0,width:0,height:0,visible:!1}}_viewportAtZ0(e){const t=Math.max(.5,this.targetCamPos.z),i=gn.degToRad(e.fov),a=2*t*Math.tan(i*.5);return{w:a*e.aspect,h:a}}computeBootConsolePose(e,t,i,a){const s=e.getScreenMetricsLocal(),r=this._viewportAtZ0(t),o=r.w*.87/Math.max(.4,s.shellW),l=r.h*.68/Math.max(.4,s.shellH),d=Math.min(o,l);return i.set(0,Xi()?0:-.19,0),a.set(0,0,0),d}computeReadingConsolePose(e,t,i,a,s,r=1){const o=e.getScreenMetricsLocal(),l=this._viewportAtZ0(t);if(i==="breakout"){const A=l.h*1.45/Math.max(.2,o.h);return a.set(-o.center.x*A,-o.center.y*A,0),s.set(0,0,0),A}if(this.whole)return this.computeBootConsolePose(e,t,a,s);const d=Ot(),h=d&&t.aspect>=1.15,u=t.aspect<.95,c=Xi(),p=c?1-c/innerHeight:h?1.06:u?Math.min(.735,.78-56/window.innerHeight):.735,M=l.h*p/Math.max(.2,o.h),b=l.w*(t.aspect<.95?3:.78)/Math.max(.2,o.w),f=c?M:Math.min(M,b),m=c?Math.min(.95*l.w,l.h*(1-(c+64)/innerHeight-.05)/1.3):.95*l.w,E=r===1?f:we(Math.min(m/o.w,l.h*.73/o.h),f,r),y=c?-.5*l.h*c/innerHeight:h?.32*l.h-.5*o.h*f:-.235+(.735-p)*l.h*.5,w=c?.07*m:-.08*l.h,I=we(w,y,r);return a.set(-o.center.x*E,I-o.center.y*E,-o.center.z*E),s.set(0,0,0),E}computeBrowseConsolePose(e,t,i,a,s){const r=e.getScreenMetricsLocal(),o=this._viewportAtZ0(t),l=o.w*.86/Math.max(.4,r.shellW),d=o.h*.68/Math.max(.4,r.shellH),h=Math.min(l,Ot()&&t.aspect>1?d*.92:d),u=gn.degToRad(We(i??54,42,66)),c=-.24,p=.5+.13*We((t.aspect-.6)/.4,0,1),M=Ot()?(.5-p)*o.h*(1-c/this.targetCamPos.z):-.53;return a.set(0,M,c),s.set(u,0,0),h}projectScreenRect(e,t,i,a,s,r){const o=this._rectCache;if(o.quad=null,o.lens=null,!e||i<=0||a<=0)return o.left=0,o.top=0,o.width=0,o.height=0,o.visible=!1,o;if(s==="breakout"&&(r==="reading_zoom"||r==="landing_zoom"))return o.left=0,o.top=0,o.width=i,o.height=a,o.visible=!0,o;if(t.updateMatrixWorld(),!e.getScreenCornersWorld(this._corners))return o.left=0,o.top=0,o.width=0,o.height=0,o.visible=!1,o;const d=[];let h=1/0,u=-1/0,c=1/0,p=-1/0,M=!1;for(let E=0;E<4;E++){const y=this._corners[E];y.project(t),y.z>=-1&&y.z<=1&&(M=!0);const w=(y.x*.5+.5)*i,I=(-y.y*.5+.5)*a;d.push({x:w,y:I}),w<h&&(h=w),w>u&&(u=w),I<c&&(c=I),I>p&&(p=I)}o.quad=d.reverse();const b=e.activeEntry;if(b.lensMark){const E=this._mark.copy(b.lensMark).applyMatrix4(b.nodes.ScreenPlane.matrixWorld).project(t);o.lens={x:(1+E.x)*.5*i,y:(1-E.y)*.5*a}}const f=Math.max(0,u-h),m=Math.max(0,p-c);return o.left=Math.round(h*10)/10,o.top=Math.round(c*10)/10,o.width=Math.round(f*10)/10,o.height=Math.round(m*10)/10,o.visible=M&&f>8&&m>8,o}dampToTarget(e,t=9){const i=1-Math.exp(-t*We(e,0,.1));this.camPos.x=we(this.camPos.x,this.targetCamPos.x,i),this.camPos.y=we(this.camPos.y,this.targetCamPos.y,i),this.camPos.z=we(this.camPos.z,this.targetCamPos.z,i),this.camTarget.x=we(this.camTarget.x,this.targetCamTarget.x,i),this.camTarget.y=we(this.camTarget.y,this.targetCamTarget.y,i),this.camTarget.z=we(this.camTarget.z,this.targetCamTarget.z,i)}snapToTarget(){this.camPos.copy(this.targetCamPos),this.camTarget.copy(this.targetCamTarget)}}class Fg{constructor(e,t={}){this.canvas=e,this.options=t||{},this.motionSpec=Yc(this.options.motionSpec),this.cartridges=Array.isArray(this.options.cartridges)?this.options.cartridges:[],this.experiments=this._normalizeExperiments(this.options.experiments),this.aesthetics={form:"gba",shell:"glacier",customColor:"#7EA8C8",wear:"used",...this.options.aesthetics||{}};const i=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;this.reducedMotion=!!(this.options.reducedMotion??i),this.initialRoute=this.options.initialRoute||null,this.onStateChange=typeof this.options.onStateChange=="function"?this.options.onStateChange:()=>{},this.onCartridgeHover=typeof this.options.onCartridgeHover=="function"?this.options.onCartridgeHover:()=>{},this.onCartridgeSelect=typeof this.options.onCartridgeSelect=="function"?this.options.onCartridgeSelect:()=>{},this.onBootComplete=typeof this.options.onBootComplete=="function"?this.options.onBootComplete:()=>{},this.onAudioCue=typeof this.options.onAudioCue=="function"?this.options.onAudioCue:()=>{},this.state="boot",this.phase="boot_static",this.bootSkipped=!1,this.startAt=null,this.bootElapsedMs=0,this.bootStartWallMs=0,this._renderedFrameCount=0,this.bootChimeFired=!1,this.confirmFired=!1,this.transitionState=null,this.activeSectionId=null,this.selectedCartridgeId=null,this.hoveredCartridgeId=null,this.disposed=!1,this.initialized=!1,this.renderer=null,this.scene=null,this.shelfScene=null,this.camera=null,this.studio=null,this.screenRenderer=null,this.shellMaterials=null,this.consoleRig=null,this.shelf=null,this.effects=null,this.handoff=new Og,this.raycaster=new jc,this.pointerNdc=new Qe(-10,-10),this.pointerParallax=new Qe(0,0),this._frameSamples=new Float32Array(60),this._frameSampleCount=0,this._frameSampleIdx=0,this._lastRafTime=0,this._elapsedSec=0,this.lcdScale=(this.options.lcd??70)/70,this._rafId=0,this._rendererBackend="unknown",this._targetConsolePos=new J(0,-.24,0),this._targetConsoleRot=new Ai(0,0,0),this._targetConsoleScale=2.4,this._bootP0=new J,this._bootR0=new Ai,this._bootP1=new J,this._bootR1=new Ai,this._tmpVecA=new J,this._tmpVecB=new J,this._formSwapToken=0,this._lastEmittedPhase="",this._lastRectCheck=null,this._onResize=this._handleResize.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerDown=this._handlePointerDown.bind(this),this._onPointerLeave=this._handlePointerLeave.bind(this),this._onWheel=this._handleWheel.bind(this),this._tickBound=this._tick.bind(this)}_normalizeExperiments(e={}){const t={expA:"framed_zoom",expB:"fresnel",expC:"insert_ritual",swapSpeed:qc,expD:"adaptive",...e};return t.expA==="inframe"&&(t.expA="framed_zoom"),t.expC==="eject850"&&(t.expC="insert_ritual"),t}async init(){if(this.initialized||this.disposed)return;this.renderer=new tm({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});const e=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(e),this.renderer.outputColorSpace=tn,this.renderer.toneMapping=Ga,this.renderer.toneMappingExposure=1.08,this.renderer.info.autoReset=!1,"transmissionResolutionScale"in this.renderer&&(this.renderer.transmissionResolutionScale=.65),this._detectBackend(),this.scene=new Yi,this.scene.background=new Ee(this.motionSpec.palette.bgBottom||"#0A0D13"),this.shelfScene=new Yi;const t=new vo("#F4F6FC","#313748",1.45),i=new Nn("#FFFDF5",1.75);i.position.set(1.6,3.8,4.4);const a=new Nn("#B9CDFF",.9);a.position.set(-2.5,2,2.5),this.shelfScene.add(t,i,a),this.railLights={sHemi:t,sKey:i};const{width:s,height:r}=this._getCanvasSize();this.camera=new ii(36,s/Math.max(1,r),.1,30),this.camera.position.set(0,0,4.2),this.camera.lookAt(0,0,0),this.renderer.setSize(s,r,!1),this.studio=new fg(this.renderer,this.scene,this.motionSpec),this.shelfScene.environment=this.scene.environment,this.screenRenderer=new Zc(this.motionSpec),this.screenRenderer.setForm(this.aesthetics.form),this.screenRenderer.setCartridgeCount(this.cartridges.length),this.shellMaterials=new Ag,this.interior=new ug(this.studio.lights,this.shellMaterials.shellMatFresnel),this.shellMaterials.applyConfig({expB:this.experiments.expB,form:this.aesthetics.form,wear:this.aesthetics.wear,shell:this.aesthetics.shell,customColor:this.aesthetics.customColor}),this.consoleRig=new Lg(this.shellMaterials,this.screenRenderer),this.scene.add(this.consoleRig.root),this.shelf=new Zm(this.motionSpec,this.shellMaterials.finish,()=>this.wake()),this.shelf.reducedMotion=this.reducedMotion,this.shelfScene.add(this.shelf.root),this.shelf.attachFlyingTo(this.shelfScene,this.scene),this.effects=new Ug(this.motionSpec),this.effects.attachSparksTo(this.scene),this.effects.setResolution(s,r);const o=new URLSearchParams(location.search),l=o.get("light")!=="studio",d=o.get("focus")!=="off";this.studio.archiveEnabled=o.get("archive")!=="off";const h=l||d?Hr(()=>import("./OpticsStudy-DIlqolW2.js"),__vite__mapDeps([5,6,1,2,3]),import.meta.url).then(c=>c.installOptics(this,l,d)).catch(c=>console.warn("Using studio lighting",c)):null;if(await Promise.all([h,this.consoleRig.setActiveForm(this.aesthetics.form),this.shelf.init(),this.screenRenderer.ready,this.studio.ready]),this.disposed)return;this.shelf.resize(this.camera.aspect),this.shelf.setCartridges(this.cartridges),this._syncVisualOverlays(),window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerdown",this._onPointerDown),document.documentElement.addEventListener("pointerleave",this._onPointerLeave),this.canvas.addEventListener("wheel",this._onWheel,{passive:!0}),this.handoff.whole=!!this.options.whole;const u=this._parseInitialRoute(this.initialRoute);u?(this.bootSkipped=!0,this._enterReadingImmediate(u)):this.reducedMotion?(this.bootSkipped=!0,this._enterLandingImmediate()):this._startBootState(),this._visibility=()=>{const c=performance.now();if(document.hidden){this.hideTime=c;return}if(!this.hideTime)return;const p=M=>M&&M+c-Math.max(M,this.hideTime);this.bootStartWallMs=p(this.bootStartWallMs),this.startAt=p(this.startAt);for(const M of[this.transitionState,this.viewTween])M?.startWallMs&&(M.startWallMs=p(M.startWallMs)),M?.start&&(M.start=p(M.start));this._lastRafTime=c,this.hideTime=null,this.wake()},document.addEventListener("visibilitychange",this._visibility),this._visibility(),this.initialized=!0,this._lastRafTime=performance.now(),this._rafId=requestAnimationFrame(this._tickBound)}_startBootState(){this.peek=null,this.returning=!1,this.viewTween=null,this.screenRenderer.samples.length=0,this.transitionState=null,this._setHoveredId(null),this.shelf.seatImmediate(St.id,this.consoleRig.getSlotMount()),this.screenRenderer.prepareLoadCard(St),this.shelf.setBrowseActive(!1),this.state="boot",this.phase="boot_static",this.startAt=null,this.bootElapsedMs=0,this.bootStartWallMs=0,this.titleReady=!1,this._renderedFrameCount=0,this.bootChimeFired=!1,this.confirmFired=!1,this.shellMaterials.setLedState("off"),this.screenRenderer.updateBootStatic(0,.25),this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState("boot",{phase:"boot_static",instant:!0})}_snapConsoleToTarget(){this.consoleRig&&(this.consoleRig.root.position.copy(this._targetConsolePos),this.consoleRig.root.rotation.copy(this._targetConsoleRot),this.consoleRig.root.scale.setScalar(this._targetConsoleScale),this.consoleRig.root.updateMatrixWorld(!0))}_detectBackend(){try{const e=this.renderer.getContext(),t=e.getExtension("WEBGL_debug_renderer_info");if(t){const i=e.getParameter(t.UNMASKED_RENDERER_WEBGL);if(i){this._rendererBackend=String(i);return}}this._rendererBackend=String(e.getParameter(e.RENDERER)||"webgl2")}catch{this._rendererBackend="webgl-unknown"}}_parseInitialRoute(e){if(!e||typeof e!="string")return null;const t=e.replace(/^#/,"").trim();return!t||t==="shelf"||t==="home"?null:t}_getCanvasSize(){const e=this.canvas.getBoundingClientRect();return{width:Math.max(1,Math.round(e.width||window.innerWidth||1440)),height:Math.max(1,Math.round(e.height||window.innerHeight||900))}}_handleResize(){if(this.disposed||!this.renderer||!this.camera)return;this.cancelRackTouch?.();const{width:e,height:t}=this._getCanvasSize();if(this.wake(),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.shelf.resize(this.camera.aspect),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,t,!1),this.effects?.setResolution(e,t),this._recomputeConsoleTargetForPhase(),this.shelf.insertAnim?.turn&&this.phase==="cart_flip_insert"){const i=this.shelf.insertAnim;i.turn=Dr(this,i),i.turn(We((i.timeline.elapsedMs||0)/i.timeline.flipMs,0,1))}(this.phase==="landing_zoom"||this.phase==="reading_zoom")&&this._snapConsoleToTarget(),this._syncVisualOverlays()}_handleWheel(e){if(!this.initialized||this.disposed)return;const t=this.canvas.getBoundingClientRect();if((t.height>0?(e.clientY-t.top)/t.height:1)<=.22&&this.shelf.getCanScroll()){const a=Math.sign(e.deltaY||e.deltaX);a!==0&&this.scrollShelf(a)}}_handlePointerMove(e){if(!this.initialized||this.disposed)return;const t=this.canvas.getBoundingClientRect();if(t.width<=0||t.height<=0)return;const i=(e.clientY-t.top)/t.height;if(this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-(i*2-1),e.pointerType==="touch")return;if(this.shelf.languageOpen){e.target===this.canvas&&(this.canvas.style.cursor=this._buttonHit(!0)?"pointer":"default");return}if(this.pointerParallax.copy(this.pointerNdc),this.wake(),this.state==="transition")return;if(this.state==="boot"&&this.startAt===null||this.state==="landing"||this.state==="reading"){const s=e.target===this.canvas&&(i<.18||this.peek)?this._raycastCartridgeId():null;this._peek(s),e.target===this.canvas&&(this.canvas.style.cursor=s||this._buttonHit()?"pointer":"default");return}this.state==="shelf"&&e.target===this.canvas?this._updateRaycastHover():this.canvas.style.cursor=this._buttonHit()?"pointer":"default"}_peek(e){this.peek===e||!e&&!this.peek||(this.peek=e,this.shelf.setBrowseActive(!!e,{onTitle:this.state==="boot"}),this._setHoveredId(e),this.wake(),!(this.reducedMotion||this.state==="boot")&&(e?(this.viewTween=null,this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,this.motionSpec.shelfHover?.consolePitchDeg??54,this._targetConsolePos,this._targetConsoleRot)):this._recomputeConsoleTargetForPhase()))}get tracking(){return!this.reducedMotion&&(this.state==="landing"||!!this.peek||!!this.returning)}_restPose(e){const t=this.consoleRig.root,i=this.reducedMotion?1:1-Math.exp(-e*12),a=this.shellMaterials.finish.uniforms.uPointer.value,s=this.state==="landing"&&!this.reducedMotion;if(this.peek&&(this.returning=!0),this.returning&&(t.position.lerp(this._targetConsolePos,i),t.scale.setScalar(we(t.scale.x,this._targetConsoleScale,i)),t.rotation.x=we(t.rotation.x,this._targetConsoleRot.x,i),t.rotation.y=we(t.rotation.y,this.peek?a.x*.04:0,i),!this.peek&&Math.abs(t.scale.x-this._targetConsoleScale)<.001&&t.position.distanceTo(this._targetConsolePos)<.001&&(this.returning=!1,this._snapConsoleToTarget(),this.options.onGeometryChange?.())),s&&!this.peek){const r=this.returning?i:1;this._pointerPose(0,r)}}pressLanguageButton(e){if(!this.initialized||this.disposed||!this.shelf.languageOpen)return;const t=this.canvas.getBoundingClientRect();this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2);const i=this._buttonHit(!0);if(i)return i.startsWith("Btn")?this.consoleRig.pressButton(i):this.consoleRig.activeEntry.pad.press(i),this.wake(),i}_buttonHit(e=!1){if(e&&(1-this.pointerNdc.y)*.5<(this.shelf.rackFraction||.14))return null;const{nodes:t}=this.consoleRig.activeEntry;this.raycaster.setFromCamera(this.pointerNdc,this.camera);for(const i of["BtnA","BtnB","BtnStart","BtnSelect","DPad","BtnL","BtnR"]){const a=t[i];if(!a)continue;const[s]=this.raycaster.intersectObject(a,!0);if(s)return i!=="DPad"?i:this.consoleRig.activeEntry.pad.directionAt(s.point)}if(e)return null;if(t.ShellAccent&&this.raycaster.intersectObject(t.ShellAccent,!0).length){if(this.state==="boot")return"screen";if(this.state==="shelf")return"BtnB";if(["landing","reading"].includes(this.state))return"zoom"}return(this.state==="boot"||this.state==="shelf")&&t.ShellOuter&&this.raycaster.intersectObject(t.ShellOuter,!1).length?this.state==="boot"?"screen":"BtnB":null}startTitle(){if(this.state==="boot"&&this.startAt===null){if(this._peek(null),this.phase!=="boot_logo"||this.bootElapsedMs<Nt.wake+Nt.drop)return this.skipBoot();this.consoleRig.pressButton("BtnStart"),this.startAt=performance.now()+78,this.onAudioCue("select")}}setWhole(e){if(this.handoff.whole=e,!["reading","landing"].includes(this.state))return;const t=this.consoleRig.root;this.viewTween={pos:t.position.clone(),scale:t.scale.x,start:performance.now()},this._recomputeConsoleTargetForPhase(),this.reducedMotion&&(this.viewTween=null,this._snapConsoleToTarget())}home(){if(this.activeSectionId=null,this.selectedCartridgeId=null,this._setHoveredId(null),this.peek=null,this.returning=!1,this.viewTween=null,this.transitionState?.mode==="extract"&&!this.transitionState.repair){this.transitionState.targetId=null;return}if(this.shelf.insertedId===St.id)return this._enterLandingImmediate();if(!this.reducedMotion&&this.shelf.seatedGroup.visible&&this.shelf.seatedGroup.parent===this.consoleRig.getSlotMount())return Gi(this,null);this._enterLandingImmediate()}_handlePointerLeave(e){e.pointerType!=="touch"&&(this.pointerParallax.set(0,0),this._peek(null),this.wake(),this.hoveredCartridgeId&&!this.shelf.languageOpen&&this._setHoveredId(null))}_handlePointerDown(e){if(!this.initialized||this.disposed||e.button!==0)return;if(this.shelf.languageOpen){e.preventDefault();return}if(this.introPending&&this.state==="boot")return this.skipBoot();const t=this.canvas.getBoundingClientRect();if(this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),e.pointerType==="touch"&&Ot()&&this.state!=="transition"){if(e.isPrimary===!1||this.cancelRackTouch)return;const s=this._rackSlot();if(s&&(this.state==="landing"||this.state==="reading")){this._startRackTouch(e,t,s);return}if(s&&this.state==="boot")return this.hoverCartridgeById(s)}if(this.state==="transition"){const s=this.pointerNdc.y>.71&&this._raycastCartridgeId();if(s&&s!==this.transitionState?.targetId)return this._pickCartridge(s);const r=this._buttonHit();return["BtnL","BtnR","BtnB","BtnA"].includes(r)?this.options.onControl(r,!0,e.pointerId):this.completeCut()}const i=this._raycastCartridgeId();if(i){if(e.pointerType==="touch"&&this.hoveredCartridgeId!==i){this.hoverCartridgeById(i);return}return this._pickCartridge(i)}const a=this._buttonHit();a==="screen"?this.startTitle():a&&(["Up","Down","Left","Right"].includes(a)&&this.canvas.setPointerCapture?.(e.pointerId),this.options.onControl(a,!0,e.pointerId))}_pickCartridge(e){this.onCartridgeSelect(this.shelf.findById(e).cartridge),e!==St.id&&this.openSection(e)}_rackSlot(){const e=(1-this.pointerNdc.y)*.5;if(e<0||e>=(this.shelf.rackFraction||.14))return null;const t=this.pointerNdc.x*this.shelf.span*.5-this.shelf.scrollX;return this.shelf.slots.find(i=>i.pivot.visible&&Math.abs(i.baseX-t)<this.shelf.spacingX*.5)?.id}_startRackTouch(e,t,i){let a=!1,s=i;const r=this.canvas,o=new AbortController,l=()=>{!s||this.state==="transition"||this.disposed||(a=!0,this.hoverCartridgeById(s))},d=setTimeout(l,350);this.cancelRackTouch=()=>{clearTimeout(d),o.abort(),this.cancelRackTouch=null};const h=u=>{if(e.pointerId===u.pointerId){if(this.pointerNdc.set((u.clientX-t.left)/t.width*2-1,1-(u.clientY-t.top)/t.height*2),s=this._rackSlot(),u.type==="pointermove"){s&&(a||Math.abs(u.clientX-e.clientX)>12)&&s!==this.hoveredCartridgeId&&l();return}this.cancelRackTouch(),u.type==="pointerup"&&!a&&s===i&&this.state!=="transition"&&this._pickCartridge(i)}};r.setPointerCapture(e.pointerId);for(const u of["pointermove","pointerup","pointercancel","lostpointercapture"])r.addEventListener(u,h,{signal:o.signal})}_raycastCartridgeId(){const e=this.shelf.getHitTargets();if(!e.length)return null;if(this.state==="shelf"||this.peek){const a=this._rackSlot();if(a&&a!==this.shelf.insertedId)return a}this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObjects(e,!1);if(!t.length)return null;const i=t[0].object.userData?.cartId||null;return i&&i===this.shelf.insertedId?null:i}_updateRaycastHover(){const e=this._raycastCartridgeId();this._setHoveredId(e),this.canvas.style.cursor=e||this._buttonHit()?"pointer":"default"}_setHoveredId(e){if(!this.shelf.setHoveredId(e))return;this.hoveredCartridgeId=e;const i=e?this.shelf.findById(e):null;this.onCartridgeHover(i?i.cartridge:null),i&&this.onAudioCue("hover",i.cartridge)}hoverCartridgeById(e){this.shelf&&(e&&this.phase!=="shelf_browse"&&this.state!=="transition"&&this.enterShelfBrowse(),this._setHoveredId(e||null),this.shelf.setFocusedId(e||null))}focusCartridge(e){this.hoverCartridgeById(e)}scrollShelf(e=1){this.wake(),this._setHoveredId(null),this.shelf.setFocusedId(null),this.shelf?.scrollShelf(e),this.onAudioCue("hover")}_contact(e){this.state="transition",this.phase=e,this.transitionState={mode:"contact",targetId:"contact",startWallMs:performance.now()},e==="contact_fail"?(this.screenRenderer.showRestart(825,!1),this.shellMaterials.setLedState("idle",this._elapsedSec)):(this.shellMaterials.setLedState("off"),e==="contact_blow"&&this.onAudioCue("breath")),this._emitState(this.state,{phase:e})}completeCut(e=!1){const t=this.transitionState;if(t){if(e&&t.targetId==="contact")return this.effects.cancel(),this.contactClean=!0,this._enterReadingImmediate("contact");if(this.phase==="contact_fail")return Gi(this,"contact",!0);if(this.phase==="contact_pins")return this._contact("contact_blow");if(!(t.repair||t.mode==="contact")){if(this.effects.cancel(),!t.targetId)return this._enterLandingImmediate();if(t.targetId==="contact"&&!this.contactClean)return this.shelf.seatImmediate("contact",this.consoleRig.getSlotMount()),this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._contact("contact_fail");this._enterReadingImmediate(t.targetId)}}}enterShelfBrowse(){if(this.disposed||!this.initialized||this.phase==="shelf_browse"&&this.state==="shelf")return;this.viewTween=null,this.transitionState=null,this.effects.cancel(),this.browseTitleTime=this.state==="boot"?Math.max(Nt.drop,this.bootElapsedMs-Nt.wake):null,this.state="shelf",this.phase="shelf_browse",this.peek=null,this.returning=!1,this.shelf.setBrowseActive(!0),this.effects.setShutterState(0,!1),this.effects.setFlash(0),this.shellMaterials.setLedState("idle",this._elapsedSec);const e=this.motionSpec.shelfHover?.consolePitchDeg??54;this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,e,this._targetConsolePos,this._targetConsoleRot),this._syncVisualOverlays(),this._emitState("shelf",{phase:"shelf_browse",screenRect:this.getScreenRectPx()})}exitShelfBrowse(){if(!(this.disposed||!this.initialized)){if(this._setHoveredId(null),this.shelf.setBrowseActive(!1),this.state==="shelf"&&this.browseTitleTime!=null){this.state="boot",this.phase="boot_logo",this.startAt=null,this.bootElapsedMs=Nt.wake+this.browseTitleTime,this.bootStartWallMs=performance.now()-this.bootElapsedMs,this.browseTitleTime=null,this.titleReady=!1,this._recomputeConsoleTargetForPhase(),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState("boot",{phase:this.phase});return}this.activeSectionId?this._enterReadingImmediate(this.activeSectionId):this._enterLandingImmediate()}}skipBoot(){this.disposed||this.state!=="boot"||(this.bootSkipped=!0,this._enterLandingImmediate(),this.onBootComplete())}replayBoot(){this.disposed||!this.initialized||(this.activeSectionId=null,this.selectedCartridgeId=null,this.bootSkipped=!1,this.reducedMotion?this.home():this._startBootState())}returnToShelf(){this.enterShelfBrowse(),this.onAudioCue("return")}openSection(e,{instant:t=!1,quick:i=!1,from:a=null}={}){if(this.viewTween=null,this.disposed)return;const s=String(e||"about").replace(/^#/,"");if(s===St.id)return this.home();const r=this.shelf?.findById(s),o=r?r.cartridge:this._synthesizeCartridgeMeta(s);if(this.state==="boot"&&(this.bootSkipped=!0),this.peek=null,this.returning=!1,this.effects.cancel(),this.activeSectionId=s,this.selectedCartridgeId=o.id,this.effects.setAccent(o.accentColor||"#E8F700"),this._setHoveredId(null),this.shelf.setBrowseActive(!1),t||this.reducedMotion){this._enterReadingImmediate(s);return}if(this.screenRenderer.prepareLoadCard(o),this.transitionState?.mode==="extract"&&!this.transitionState.repair){this.transitionState.targetId=s;return}if(this.shelf.seatedGroup.visible&&this.shelf.seatedGroup.parent===this.consoleRig.getSlotMount()&&this.shelf.insertedId!==s&&this.experiments.expC!=="shutter220")return Gi(this,s);const l=r?.id==="contact"&&!this.contactClean,d=!l&&!a&&(i||!r||this.experiments.expC==="shutter220")?"shutter220":"insert_ritual";if(this.transitionState={mode:d,challenge:l,targetId:s,cart:o,startWallMs:performance.now(),durationMs:205,...Wa(this.experiments.swapSpeed)},d==="shutter220"){this.transitionState.durationMs=Math.min(220,this.motionSpec.transitionShutter220?.durationMs||205),this.state="transition",this.phase="cart_flip_insert",this.shelf.seatImmediate(o.id,this.consoleRig.getSlotMount()),this.screenRenderer.showCartridgeLoadCard(o,0);const p=this.shelf.getWorldCenterOf(o.id,this._tmpVecA);this.effects.burst(p||this.consoleRig.root.position,23,2.35),this.onAudioCue("shutter",o),this._emitState("transition",{phase:this.phase,mode:d,sectionId:s,cartridge:o});return}if(!Jt.overlap&&this.experiments.swapSpeed==="fast"){const p=this.motionSpec.cartridgeInsert||{};Object.assign(this.transitionState,{flipMs:Math.max(260,p.detachAndFlip180Ms||380),dropMs:Math.max(200,p.dropIntoSlotMs||390),snapMs:Math.max(80,p.seatSnapMs||120),zoomAt:315,bootAt:735})}const h=this.motionSpec.shelfHover?.consolePitchDeg??54,u=gn.degToRad(h);this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,h,this._targetConsolePos,this._targetConsoleRot),this.shellMaterials.setLedState("off"),this.screenRenderer.begin("off");const c=this.consoleRig.getCartSlotWorldPosition(this._tmpVecB);if(this.shelf.startInsertRitual(o.id,this.consoleRig.getSlotMount(),c,u,{from:a,timeline:this.transitionState}),Jt.evenTurn&&this.shelf.insertAnim){const p=this.shelf.insertAnim;p.turn=Dr(this,p),p.turn(0)}this.state="transition",this.phase="cart_flip_insert",this.onAudioCue("select",o),this._syncVisualOverlays(),this._emitState("transition",{phase:"cart_flip_insert",mode:d,sectionId:s,cartridge:o})}_cartridgePose(e,t,i){e.pushMs=Ot()&&!this.handoff.whole&&!this.reducedMotion?180:0;const a=e.pushMs?Pn(We((t-e.bootMs-e.labelMs)/e.pushMs,0,1)):1;return this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,i,this._targetConsoleRot,a)}_advanceCartridgeBoot(e,t){t<0||(t<e.bootMs?(this.phase!=="cart_boot"&&(this.shellMaterials.setLedState("boot",this._elapsedSec),this.phase="cart_boot",this.onAudioCue("logo",e.bootMs),this._emitState("transition",{phase:this.phase})),this.screenRenderer.showRestart(t,!e.challenge,e.bootMs)&&!e.challenge&&!e.confirmFired&&(e.confirmFired=!0,this.onAudioCue("confirm"))):e.challenge?this._contact("contact_fail"):t<e.bootMs+e.labelMs?this._showCartridgeTitle(e.cart,(t-e.bootMs)/e.labelMs):t<e.bootMs+e.labelMs+e.pushMs?this.screenRenderer.showReadingBackdrop(e.cart.id):e.cart.id===St.id?this._enterLandingImmediate():this._enterReadingImmediate(e.targetId))}_showCartridgeTitle(e,t){this.phase!=="cart_title"&&(this.phase="cart_title",this._emitState("transition",{phase:this.phase,cartridge:e})),this.screenRenderer.showCartridgeLoadCard(e,t)}_enterLandingImmediate(){this.shelf.seatImmediate(St.id,this.consoleRig.getSlotMount()),this.transitionState=null,this.activeSectionId=null,this.selectedCartridgeId=null,this.returning=!1,this.peek=null,this._setHoveredId(null),this.state="landing",this.phase="landing_zoom",this.shelf.setBrowseActive(!1),this.effects.setShutterState(0,!1),this.effects.setFlash(0),this.shellMaterials.setLedState("idle",this._elapsedSec),this.screenRenderer.showReadingBackdrop("landing"),this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._restPose(0),this._syncVisualOverlays(),this._emitState("landing",{phase:"landing_zoom",isLanding:!0,instant:!0,screenRect:this.getScreenRectPx()})}setWorkLandscape(e,t){if(!(this.state!=="reading"||!(this.activeSectionId==="works"||this.activeSectionId?.startsWith("work/")))){if(this.workSpill=null,t?.naturalWidth&&new URL(t.src,location.href).origin===location.origin){this.screenRenderer.showReadingBackdrop("works",t);const i=new Ee(e.accentColor||"#789ac6");this.workSpill=[.007+.032*i.r,.007+.032*i.g,.007+.032*i.b]}else this.screenRenderer.showReadingBackdrop("works");this.wake()}}_enterReadingImmediate(e){this.transitionState=null,this.activeSectionId=e,this._setHoveredId(null),this.state="reading",this.phase="reading_zoom",this.shelf.setBrowseActive(!1);const t=this.shelf.findById(e)?e:e.startsWith("paper/")?"research":e.startsWith("work/")?"works":e==="contact"?"cv":e;this.shelf.seatImmediate(t,this.consoleRig.getSlotMount()),this.effects.setShutterState(0,!1),this.effects.setFlash(0),this.shellMaterials.setLedState("idle",this._elapsedSec),this.shelf?.findById(e)?.cartridge||this._synthesizeCartridgeMeta(e),this.screenRenderer.showReadingBackdrop(t),this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState("reading",{phase:"reading_zoom",sectionId:e,instant:!0,screenRect:this.getScreenRectPx()})}_recomputeConsoleTargetForPhase(){if(!(!this.consoleRig||!this.camera))if(this.peek&&this.state!=="boot")this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,this.motionSpec.shelfHover?.consolePitchDeg??54,this._targetConsolePos,this._targetConsoleRot);else if(this.phase==="boot_static"||this.phase==="boot_logo"||this.phase==="console_upright")this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot);else if(this.phase==="shelf_browse"||this.phase==="cart_flip_insert"||this.phase==="cart_drop"||this.phase==="cart_seated"){const e=this.motionSpec.shelfHover?.consolePitchDeg??54;this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,e,this._targetConsolePos,this._targetConsoleRot)}else this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot)}setLCD(e){this.lcdScale=e/70,this.consoleRig?.screenMat&&(this.consoleRig.screenMat.uniforms.uMaskStrength.value=1),(this.state==="boot"||this.state==="transition")&&this._syncVisualOverlays()}_syncVisualOverlays(){if(!this.effects||!this.consoleRig)return;if(this.phase==="landing_zoom"||this.phase==="reading_zoom"){const t=this.experiments.expD==="lcd4"?this.motionSpec.scanline?.readingLcd4Opacity??.04:0;this.effects.setLcdOpacity(t),this.effects.setArchiveFilter(0),this.consoleRig.setScreenLcdGrid(t>0?.14*this.lcdScale:0);const{width:i,height:a}=this._getCanvasSize(),s=this.getScreenRectPx();this.effects.setReadingMaskRect(s,i,a)}else this.effects.setLcdOpacity(0),this.effects.setArchiveFilter(this.phase==="shelf_browse"?.65:this.phase==="boot_logo"?.18:.3),this.consoleRig.setScreenLcdGrid(.06*this.lcdScale),this.effects.setReadingMaskRect(null,0,0)}setExperiments(e={}){if(this.disposed)return;const t=this._normalizeExperiments({...this.experiments,...e}),i=this.experiments.expA,a=this.experiments.expB;this.experiments=t,this.shellMaterials&&t.expB!==a&&(this.shellMaterials.applyConfig({expB:t.expB}),this.consoleRig?.refreshMaterials(),this.onAudioCue("switch")),(this.phase==="landing_zoom"||this.phase==="reading_zoom")&&t.expA!==i?(this._recomputeConsoleTargetForPhase(),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState(this.phase==="landing_zoom"?"landing":"reading",{phase:this.phase,isLanding:this.phase==="landing_zoom",sectionId:this.activeSectionId,screenRect:this.getScreenRectPx()})):this._syncVisualOverlays()}setAesthetics(e={}){if(this.disposed)return;this.wake();const t=this.aesthetics.form;if(this.aesthetics={...this.aesthetics,...e},this.shellMaterials&&(this.shellMaterials.applyConfig({shell:this.aesthetics.shell,form:this.aesthetics.form,wear:this.aesthetics.wear,customColor:this.aesthetics.customColor}),this.consoleRig?.refreshMaterials()),this.aesthetics.form!==t&&this.consoleRig){const i=++this._formSwapToken,a=this.aesthetics.form;this.screenRenderer?.setForm(a),this.consoleRig.setActiveForm(a).then(()=>{this.disposed||i!==this._formSwapToken||(this.shelf.insertedId&&this.shelf.seatImmediate(this.shelf.insertedId,this.consoleRig.getSlotMount()),this._recomputeConsoleTargetForPhase(),this._snapConsoleToTarget(),this._syncVisualOverlays(),this.options.onGeometryChange?.(),this.wake(),this.onAudioCue("switch"))})}}setLanguageTray(e){!this.shelf||this.disposed||(e&&this.peek&&this._peek(null),this.shelf.setLanguageTray(e),this.wake())}previewLanguage(e){!this.shelf||this.disposed||(this.shelf.previewLanguage(e),this.screenRenderer.previewLanguage=e,this.wake())}updateCartridges(e){this.disposed||(this.cartridges=Array.isArray(e)?e:[],this.screenRenderer?.setCartridgeCount(this.cartridges.length),this.shelf?.setCartridges(this.cartridges),this.wake())}getScreenRectPx(){if(!this.initialized||!this.consoleRig||!this.camera)return{left:0,top:0,width:0,height:0,visible:!1};const{width:e,height:t}=this._getCanvasSize(),i=this.handoff.projectScreenRect(this.consoleRig,this.camera,e,t,this.experiments.expA,this.phase);return{left:i.left,top:i.top,width:i.width,height:i.height,visible:i.visible,quad:i.quad,lens:i.lens}}getDiagnostics(){let e=0,t=0;if(this._frameSampleCount>0){let d=0;const h=[];for(let u=0;u<this._frameSampleCount;u++){const c=this._frameSamples[u];d+=c,h.push(c)}e=d/this._frameSampleCount,h.sort((u,c)=>u-c),t=h[Math.min(h.length-1,Math.floor(h.length*.95))]}const i=this.consoleRig?this.consoleRig.getLoadedInfo():{loadedModels:[],fallbackModels:[],loadedTextures:[]},a=this.shelf?this.shelf.getLoadedInfo():{modelFile:"cartridge.glb",isFallback:!0},s=[...i.loadedModels],r=[...i.fallbackModels];a.isFallback?r.push(a.modelFile):s.push(a.modelFile);const o=this.renderer?.info,l=this.consoleRig?Math.round(gn.radToDeg(this.consoleRig.root.rotation.x)*10)/10:0;return{state:this.state,phase:this.phase,insertedCartridgeId:this.shelf?.insertedId||null,consolePitchDeg:l,bootElapsedMs:Math.round(this.bootElapsedMs),canScrollShelf:this.shelf?this.shelf.getCanScroll():!1,screenRectPx:this.getScreenRectPx(),rendererBackend:this._rendererBackend,drawCalls:o?.render?.calls??0,triangles:o?.render?.triangles??0,geometries:o?.memory?.geometries??0,textures:o?.memory?.textures??0,loadedModels:s,fallbackModels:r,loadedTextures:i.loadedTextures,frameMsAvg:Math.round(e*100)/100,frameMsP95:Math.round(t*100)/100,fps:e>0?Math.round(1e3/e*10)/10:0,bootSkipped:this.bootSkipped,activeForm:this.aesthetics.form,activeShell:this.aesthetics.shell,activeMapping:"sections",experiments:{...this.experiments},cartridgeCount:this.cartridges.length,hoveredCartridgeId:this.hoveredCartridgeId,selectedCartridgeId:this.selectedCartridgeId}}_synthesizeCartridgeMeta(e){return{id:e,title:e.toUpperCase(),category:e.startsWith("paper/")?"PAPER":e.startsWith("work/")?"WORK":"CORE",accentColor:"#2E7BFF"}}_emitState(e,t={}){this.mist&&this.phase!=="contact_blow"&&(this.mist.visible=!1),this.wake(),this._lastEmittedPhase=t.phase||this.phase,this.onStateChange({state:e,...t})}wake(){this.awakeUntil=performance.now()+850}_tick(e){if(this.disposed||(this._rafId=requestAnimationFrame(this._tickBound),document.hidden)||this.introPending&&this.state==="boot"&&this._renderedFrameCount>=2)return;const t=e-this._lastRafTime;this._lastRafTime=e,t>0&&t<500&&(this._frameSamples[this._frameSampleIdx]=t,this._frameSampleIdx=(this._frameSampleIdx+1)%this._frameSamples.length,this._frameSampleCount<this._frameSamples.length&&this._frameSampleCount++);const i=We(t*.001,.001,.05);if(this._elapsedSec+=i,this.viewTween){const s=this.viewTween,r=We((performance.now()-s.start)/470,0,1),o=Pn(r);this.consoleRig.root.position.lerpVectors(s.pos,this._targetConsolePos,o),this.consoleRig.root.scale.setScalar(we(s.scale,this._targetConsoleScale,o)),r>=1&&(this.viewTween=null,this.wake())}if((this.state==="reading"||this.state==="landing")&&!this.viewTween&&!this.consoleRig.buttonPressTimers.size&&!this.consoleRig.activeEntry?.pad?.active&&e>this.awakeUntil&&e-this.lastDraw<83)return;this.lastDraw=e,this.screenRenderer.rafTime=e,this._updateState(i),this.shellMaterials.finish.uniforms.uPointer.value.lerp(this.pointerParallax,1-Math.exp(-i*6)),this.consoleRig.update(i),this.shelf.update(i,this._elapsedSec,s=>{(s==="cart_seat_snap"||s==="cart_seated_done")&&!this.transitionState?.struck?(this.transitionState&&(this.transitionState.struck=!0),this.onAudioCue("insert"),this.effects.burst(this.consoleRig.getCartSlotWorldPosition(this._tmpVecA),26,.92)):s==="drop_start"&&this.onAudioCue("slide")},this.studio.archiveEnabled&&this.state==="transition"),this.studio.update(this,i),this.effects.update(i,this._elapsedSec),this.renderer.info.reset(),this.interior.render(this.renderer,this.scene,this.camera,this.consoleRig,this.shelf),this.renderer.render(this.scene,this.camera);const a=this.renderer.autoClear;if(this.renderer.autoClear=!1,this.renderer.clearDepth(),this.renderer.render(this.shelfScene,this.camera),this.renderer.autoClear=a,this.edgeFocus?.render(this,i),this.effects.renderOverlay(this.renderer),this._renderedFrameCount++,!this.presented){this.presented=!0;const s=this.options.onFirstFrame?.();s&&(this.introPending=!0,s.then(()=>{this.introPending=!1,this._lastRafTime=performance.now()}))}this._renderedFrameCount===1&&this.state==="boot"&&this._prepareCartridge(),this.state==="boot"&&this._renderedFrameCount>=2&&!this.introPending&&!this.bootStartWallMs&&(this.bootStartWallMs=performance.now())}_prepareCartridge(){const{shelf:e,renderer:t,camera:i,scene:a}=this,s=e.slots[0];if(!s||new URLSearchParams(location.search).get("prewarm")==="off"||(e.seatedLabelMat.map??=s.labelMat.map,t.compile(e.seatedGroup,i,a),t.compile(s.pivot,i,this.shelfScene),t.compile(this.effects.points,i,a),!this.interior.entry))return;const r=t.getRenderTarget(),o=i.layers.mask;try{i.layers.set(1),t.setRenderTarget(this.interior.target),t.compile(e.seatedGroup,i,a)}finally{i.layers.mask=o,t.setRenderTarget(r)}}_revealPose(){const e=this.consoleRig.root;e.position.copy(this._targetConsolePos),e.scale.setScalar(this._targetConsoleScale);const t=1-Pn(We(this.bootElapsedMs/1340,0,1)),i=Jt.approach;e.scale.multiplyScalar(1+(i?.52:-.32)*t),this._pointerPose(t),i&&(e.position.x-=t*this._targetConsoleScale*.43)}_pointerPose(e=0,t=1){const i=this.consoleRig.root.rotation,a=this.shellMaterials.finish.uniforms.uPointer.value,s=Jt.approach;i.set(we(i.x,(s?.42:-.18)*e-a.y*.053,t),we(i.y,(s?-.5:.16)*e+a.x*.068,t),(s?-.123:.035)*e)}_updateState(e){if(this.state==="boot"){const t=this.motionSpec.boot,i=Nt.wake,a=performance.now();this.bootElapsedMs=this.bootStartWallMs?Math.max(0,a-this.bootStartWallMs):0;const s=this.startAt===null?-1:a-this.startAt;if(this.bootElapsedMs<i)this.phase="boot_static",this.screenRenderer.updateBootStatic(this.bootElapsedMs,this.bootElapsedMs/i),this.shellMaterials.setLedState(this.bootElapsedMs>=(t.ledIgniteAtMs||120)?"boot":"off",this._elapsedSec),this._revealPose();else if(s<0){this.phase!=="boot_logo"&&(this.phase="boot_logo",this._emitState("boot",{phase:"boot_logo"}));const r=this.bootElapsedMs-i;r>=Nt.drop&&!this.titleReady&&(this.titleReady=!0,this.options.onTitleReady?.()),r>=Nt.menuLoadAt&&r<Nt.drop?this.screenRenderer.showCartridgeLoadCard(St,(r-Nt.menuLoadAt)/(Nt.drop-Nt.menuLoadAt)):this.screenRenderer.updateBootLogo(r)&&!this.confirmFired&&(this.confirmFired=!0,this.onAudioCue("confirm")),this.shellMaterials.setLedState("boot",this._elapsedSec),!this.bootChimeFired&&r>=100&&(this.bootChimeFired=!0,this.onAudioCue("boot")),this._revealPose()}else if(s<Nt.push){this.phase!=="boot_zoom"&&(this.phase="boot_zoom",this._emitState("boot",{phase:"boot_zoom"}));const r=s/Nt.push;this.screenRenderer.updateBootLogo(this.bootElapsedMs-i,r);const o=Pn(r),l=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._bootP0,this._bootR0),d=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._bootP1,this._bootR1);this.consoleRig.root.position.lerpVectors(this._bootP0,this._bootP1,o),this._pointerPose(),this.consoleRig.root.scale.setScalar(we(l,d,o))}else this._enterLandingImmediate(),this.onBootComplete();return}if(this.state==="shelf"){this.consoleRig.root.rotation.z*=Math.exp(-16*e);const t=this.reducedMotion?1:1-Math.exp(-8.5*e);this.consoleRig.root.position.lerp(this._targetConsolePos,t),this.consoleRig.root.rotation.x=we(this.consoleRig.root.rotation.x,this._targetConsoleRot.x,t),this.consoleRig.root.rotation.y=we(this.consoleRig.root.rotation.y,this.pointerParallax.x*.04,t),this.consoleRig.root.scale.setScalar(we(this.consoleRig.root.scale.x,this._targetConsoleScale,t)),this.browseTitleTime!=null&&(this.browseTitleTime+=e*1e3,this.screenRenderer.updateBootLogo(this.browseTitleTime));return}if(this.state==="transition"&&this.transitionState){const t=this.transitionState,i=Math.max(0,performance.now()-t.startWallMs);if(t.mode==="extract")return $m(this,t,i);if(t.mode==="menu")return Jm(this,t,i);if(t.mode==="contact")return eg(this,t,i);if(t.mode==="shutter220"){const r=We(i/t.durationMs,0,1);this.screenRenderer.showCartridgeLoadCard(t.cart,r),this.effects.setShutterState(r,!0),r>=1&&this._enterReadingImmediate(t.targetId);return}t.elapsedMs=i;const a=t.flipMs,s=a+t.dropMs+t.snapMs;if(i<s){const r=i<a?"cart_flip_insert":i<a+t.dropMs?"cart_drop":"cart_seated";this.phase!==r&&(this.phase=r,this._emitState("transition",{phase:r,mode:"insert_ritual",sectionId:t.targetId}));const o=i>=a?1:1-Math.exp(-16*e*290/a);this.consoleRig.root.position.lerp(this._targetConsolePos,o),this.consoleRig.root.rotation.z*=1-o,this.consoleRig.root.rotation.x=we(this.consoleRig.root.rotation.x,this._targetConsoleRot.x,o),this.consoleRig.root.rotation.y=we(this.consoleRig.root.rotation.y,0,o),this.consoleRig.root.scale.setScalar(we(this.consoleRig.root.scale.x,this._targetConsoleScale,o))}else{const r=this.consoleRig.root,o=i-s;t.join||(t.join={pos:r.position.clone(),rot:r.rotation.clone(),scale:r.scale.x},this.phase="console_upright",this._emitState("transition",{phase:this.phase,mode:t.mode,sectionId:t.targetId}));const l=1-(1-We(o/t.riseMs,0,1))**3,d=Pn(We((o-t.zoomAt)/t.zoomMs,0,1)),h=t.challenge?this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._tmpVecA,this._targetConsoleRot):this._cartridgePose(t,o-t.bootAt,this._tmpVecA);r.position.lerpVectors(t.join.pos,this._tmpVecA,d),r.rotation.set(t.join.rot.x*(1-l),t.join.rot.y*(1-l),0),r.scale.setScalar(we(t.join.scale,h,d)),this._advanceCartridgeBoot(t,o-t.bootAt)}return}(this.state==="reading"||this.state==="landing")&&(this._restPose(e),this.shellMaterials.setLedState("idle",this._elapsedSec))}dispose(){document.removeEventListener("visibilitychange",this._visibility),!this.disposed&&(this.disposed=!0,cancelAnimationFrame(this._rafId),window.removeEventListener("resize",this._onResize),this.canvas&&(this.cancelRackTouch?.(),window.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerdown",this._onPointerDown),document.documentElement.removeEventListener("pointerleave",this._onPointerLeave),this.canvas.removeEventListener("wheel",this._onWheel)),this.mist?.geometry.dispose(),this.mist?.material.dispose(),this.shelf?.dispose(),this.consoleRig?.dispose(),this.interior?.dispose(),this.shellMaterials?.dispose(),this.screenRenderer?.dispose(),this.effects?.dispose(),this.edgeFocus?.dispose(),this.studio?.dispose(),this.renderer?.dispose())}}_o();const ce={canvas:document.getElementById("stage-canvas"),announcer:document.getElementById("live-announcer"),readerOverlay:document.getElementById("reader-overlay"),readerBody:document.getElementById("reader-body"),workDialog:document.getElementById("work-dialog"),workDialogShell:document.getElementById("work-dialog-shell"),webglFallback:document.getElementById("webgl-fallback")},Ho=window.matchMedia("(prefers-reduced-motion: reduce)"),Dn=Kc(),Bg=performance.getEntriesByType("navigation")[0]?.type==="reload",ji=new URL(location.href);Bg&&(ji.hash="");for(const n of["mapping","form","expB"])ji.searchParams.delete(n);ji.href!==location.href&&history.replaceState(null,"",ji);const ht=Mo(window.location.hash),S={whole:ht.type==="landing"&&!Dn.autoZoom,lcd:Dn.lcd,autoZoom:Dn.autoZoom,mode:"boot",phase:"boot_static",section:ht.section||"landing",activeCartridgeId:null,insertedCartridgeId:null,hoveredCartridgeId:null,highlightedPaperIndex:ht.paperIndex,highlightedWorkId:ht.workId,pendingWorkDialogId:ht.type==="work"?ht.workId:null,experiments:{...Dn.experiments},aesthetics:{...Dn.aesthetics},screenTheme:Dn.screenTheme||"dark",audioEnabled:Dn.audioEnabled,breathVoice:Dn.breathVoice,reducedMotion:Ho.matches,works:Qi(Xa).map(Ya),publications:xo(So),cartridges:[],motionSpec:Rt,stageReady:!1,stageFailed:!1,lastSelectAtMs:null,lastReadableAtMs:null,lastSelectToReadableMs:null,lastScreenRectPx:null,browseCooldownUntilMs:0,lastSectionBeforeBrowse:ht.section||"landing"};let ee=null,si=0,Qa=0,Oa=!1,zn,Gn={left:NaN,top:NaN,width:NaN,height:NaN};const Ke=new rm(S.motionSpec,S.breathVoice,Tt);Ke.setEnabled(S.audioEnabled);function di(n){ce.announcer&&(ce.announcer.textContent="",requestAnimationFrame(()=>{ce.announcer.textContent=n}))}let yi=null,Hi=null;function $a(){return yi?(Ft(yi.route,{restore:yi}),!0):!1}const Gt=new cm(ce.workDialog,ce.workDialogShell,{reducedMotion:S.reducedMotion,onClose:n=>{if(S.mode==="reading"&&S.section==="works"&&(S.highlightedWorkId=null,location.hash.startsWith("#work/"))){if($a())return;Ri("#works");const e=document.getElementById("work-card-"+n);e?.focus({preventScroll:!0}),e?.scrollIntoView({block:"nearest"}),ce.readerBody.animate?.([{opacity:.55,translate:"-2% 0"},{opacity:1,translate:"0 0"}],S.reducedMotion?0:190)}}});function kg(n,e=!0){S.lcd=n,(S.experiments.expD!=="adaptive"||document.documentElement.dataset.mask!=="auto")&&(S.experiments.expD="adaptive",document.documentElement.dataset.mask="auto",ce.readerOverlay.classList.remove("is-lcd4"),document.body.dataset.expD="adaptive",ee?.setExperiments({expD:"adaptive"})),ce.readerOverlay.style.setProperty("--lcd-strength",n/70),ee?.setLCD(n),e&&Kn()}function zg(n){S.autoZoom=n,Kn(),Ke.play("toggle")}const Xt=fm({host:ce.readerOverlay,control:Wt,announce:di,audio:Ke,state:S}),Ja=hm({select:Vo,play:n=>Ke.play(n),pressButton:n=>ee?.pressLanguageButton(n),onExpand(n){ee?.setLanguageTray(n)},preview(n){ee?.previewLanguage(n);const e=ce.readerBody.querySelector(".menu-page");e&&S.mode==="landing"&&!zt.open&&To(e,n||Tt),nd(n||Tt,S.hoveredCartridgeId)}}),zt=Qc({state:S,control:Wt,applyAesthetics:qo,applyExperiments:Fa,setAudioEnabled:Zo,setLCD:kg,setAutoZoom:zg,replayBoot:Ko,play:n=>Ke.play(n),setLanguage:Vo,setSwapSpeed(n){td(n),Fa({swapSpeed:n,expC:"insert_ritual"})},setVoice(n){S.breathVoice=n,Ke.setVoice(n,Tt),Kn(),Ke.previewVoice()},stopPreview:()=>Ke.cancelVoicePreview()});function Vo(n){const e=Tt;if(id(n),Tt!==e&&(Ke.setVoice(S.breathVoice,Tt),Ke.play("toggle"),_o(),Ja.sync(),zt.refreshLanguage(),S.publications=xo(So),S.works=S.works.map(t=>{const i=Xa.find(a=>a.id===t.id);return i?Ya(Qi([i])[0]):t}),ea(),delete ce.readerOverlay.dataset.prepared,S.mode!=="boot")){if(S.mode==="landing"){Xt.reset(),To(ce.readerBody.querySelector(".menu-page"),Tt);return}if(S.mode==="shelf_browse"){const t=ce.readerOverlay.dataset.preview;if(delete ce.readerOverlay.dataset.preview,ts(S.hoveredCartridgeId),!S.hoveredCartridgeId&&t&&ns(t),t||S.hoveredCartridgeId||ce.readerOverlay.hidden)return}Gg()}}function Gg(){const n=ce.readerBody,e=()=>[...n.querySelectorAll(".channel,.cv-page a")],t=e().findIndex(h=>h.classList.contains("picked")),i=n.querySelector(".bio-detail:not([hidden]) [aria-pressed=true]")?.dataset.leaf,a=n.querySelector(".project.picked")?.dataset.openWork,s=ce.workDialog.open&&S.works.find(h=>h.id===Gt.currentWorkId),r=["#reader-surface",".leaf:not([hidden])",".catalog ol",".catalog .current article","#work-dialog"].map(h=>[h,document.querySelector(h)?.scrollTop]),o=ce.workDialog.querySelector("video"),l=o?.currentTime,d=o?.paused;if(Di({selectedWork:a,relocalizing:!0}),t>=0&&e().forEach((h,u)=>h.classList.toggle("picked",u===t)),i&&n.querySelector('[data-leaf="'+i+'"]')?.click(),s){Gt.open(s,S.publications);const h=ce.workDialog.querySelector("video");h&&o&&(l&&(h.currentTime=l),d&&h.pause())}for(const[h,u]of r){const c=document.querySelector(h);c&&u!=null&&(c.scrollTop=u)}}function Kn(){ad({lcd:S.lcd,autoZoom:S.autoZoom,breathVoice:S.breathVoice,experiments:S.experiments,aesthetics:S.aesthetics,audioEnabled:S.audioEnabled,screenTheme:S.screenTheme})}function Ri(n){window.location.hash!==n&&(Oa=!0,window.history.replaceState(null,"",`${window.location.pathname}${window.location.search}${n}`),queueMicrotask(()=>{Oa=!1}))}function ea(){if(S.cartridges=im({works:S.works,publications:S.publications}),ee&&typeof ee.updateCartridges=="function")try{ee.updateCartridges(S.cartridges)}catch(n){console.warn("[sunami-handheld] updateCartridges failed:",n)}}function es(n){return n?typeof n=="string"?S.cartridges.find(e=>e.id===n)||{id:n,title:n}:n:null}function Wo(n){const e=String(n||"").replace(/^#\/?/,"").trim();if(!e||e==="landing"||e==="home"||e==="menu")return{cartridgeId:null,section:"landing",paperIndex:null,workId:null,hash:""};if(e.startsWith("paper/")){const a=Number.parseInt(e.slice(6),10),s=Number.isFinite(a)?a:0;return{cartridgeId:`paper/${s}`,section:"research",paperIndex:s,workId:null,hash:`#paper/${s}`}}if(e.startsWith("work/")){const a=e.slice(5);return{cartridgeId:`work/${a}`,section:"works",paperIndex:null,workId:a,hash:`#work/${encodeURIComponent(a)}`}}const i=new Set(["about","research","works","cv","contact"]).has(e)?e:"about";return{cartridgeId:i,section:i,paperIndex:null,workId:null,hash:`#${i}`}}function An(){document.body.toggleAttribute("data-phone",Ot()),S.phase!=="boot_logo"&&(document.getElementById("touch-start").hidden=!0),document.body.dataset.mode=S.mode,Ja.setBusy(S.mode==="transition"),document.body.dataset.phase=S.phase,document.body.dataset.expA=S.experiments.expA,document.body.dataset.expB=S.experiments.expB,document.body.dataset.expC=S.experiments.expC,ce.readerOverlay.style.setProperty("--lcd-strength",S.lcd/70),document.body.dataset.expD=S.experiments.expD,document.body.dataset.form=S.aesthetics.form,document.body.dataset.shell=S.aesthetics.shell,ce.readerOverlay.dataset.screenTheme=S.screenTheme,ce.workDialog.dataset.screenTheme=S.screenTheme;const n=S.mode==="shelf_browse";document.body.dataset.whole=String(S.whole||n),ce.readerOverlay.inert=n,document.body.dataset.webgl=S.stageFailed?"fallback":"on",n||(delete ce.readerOverlay.dataset.preview,ce.readerOverlay.dataset.section=S.section)}function ts(n){const e=es(n);S.hoveredCartridgeId=e?.id||null,S.mode==="shelf_browse"&&e&&ns(e.id);const t=document.getElementById("touch-insert");t.hidden=!e,e&&(t.querySelector("span").textContent=gt("Insert {0}",fo(e.id)))}function bn(){const n=ce.readerOverlay,e=S.mode==="shelf_browse";if(!e&&S.experiments.expA!=="framed_zoom"||S.stageFailed){n.style.transform="",zn=null,Number.isNaN(Gn.left)||(n.style.left="",n.style.top="",n.style.width="",n.style.height="",Gn={left:NaN,top:NaN,width:NaN,height:NaN});return}const t=window.innerWidth,i=window.innerHeight;let a=null;if(ee&&typeof ee.getScreenRectPx=="function")try{a=ee.getScreenRectPx(),S.lastScreenRectPx=a}catch{a=null}let s,r,o,l;const d=a&&a.visible!==!1&&a.width>=72&&a.height>=44,h=Xi(t,i);if(e)s=0,r=0,o=600,l=400;else if(h&&!S.whole&&S.stageReady&&!ee?.viewTween&&!ee?.peek)s=0,r=h,o=t,l=i-h;else if(d)s=Math.max(4,Math.min(t-72,a.left)),r=Math.max(4,Math.min(i-44,a.top)),o=Math.min(t-s-4,a.width),l=Math.min(i-r-(Ot()&&!S.whole?0:4),a.height);else{const c=Math.round(i*.175),p=Math.max(260,i-c-20);o=Math.max(360,Math.min(Math.round(t*.72),Math.round(p*1.5))),l=Math.max(240,Math.min(p,Math.round(o/1.5))),s=(t-o)/2,r=c+(p-l)/2}if(a?.quad&&(e||d&&ee.tracking&&a.width<=t-4&&(S.whole||!Ot()))){const c=[t,i,S.mode,S.whole,S.aesthetics.form,S.section].join("/");if(!zn||zn.key!==c||zn.zoom&&!ee.viewTween){const _=ee.consoleRig.getScreenMetricsLocal();zn={key:c,zoom:!!ee.viewTween,left:s,top:r,width:o,height:o*_.h/_.w}}({left:s,top:r,width:o,height:l}=zn);const[p,M,b,f]=a.quad.map(_=>({x:_.x-s,y:_.y-r})),m=p.x-M.x+b.x-f.x,E=p.y-M.y+b.y-f.y,y=(M.x-b.x)*(f.y-b.y)-(f.x-b.x)*(M.y-b.y),w=(m*(f.y-b.y)-E*(f.x-b.x))/y,I=(E*(M.x-b.x)-m*(M.y-b.y))/y,A=o,N=l;n.style.transformOrigin="0 0",n.style.transform="matrix3d("+[(M.x*(1+w)-p.x)/A,(M.y*(1+w)-p.y)/A,0,w/A,(f.x*(1+I)-p.x)/N,(f.y*(1+I)-p.y)/N,0,I/N,0,0,1,0,p.x,p.y,0,1].join(",")+")"}else n.style.transform="",zn=null;const u=ee?.viewTween?.5:.01;Math.abs(s-Gn.left)<u&&Math.abs(r-Gn.top)<u&&Math.abs(o-Gn.width)<u&&Math.abs(l-Gn.height)<u||(Gn={left:s,top:r,width:o,height:l},n.style.left=`${s.toFixed(1)}px`,n.style.top=`${r.toFixed(1)}px`,n.style.width=`${o.toFixed(1)}px`,n.style.height=`${l.toFixed(1)}px`,Ot()&&n.style.setProperty("--glass-gap",Math.max(0,i-r-l).toFixed(1)+"px"))}function ta(){Qn();const n=()=>!ce.readerOverlay.hidden&&(S.mode==="shelf_browse"||(S.mode==="reading"||S.mode==="landing")&&S.experiments.expA==="framed_zoom");if(!n())return;const e=()=>{n()&&((S.mode==="shelf_browse"||ee?.viewTween||S.viewJustChanged||ee?.tracking&&performance.now()<ee.awakeUntil+160)&&bn(),S.viewJustChanged=!!ee?.viewTween,si=requestAnimationFrame(e))};bn(),si=requestAnimationFrame(e)}function Qn(){si&&(cancelAnimationFrame(si),si=0)}let qn;function Di({selectedWork:n=S.highlightedWorkId,relocalizing:e=!1}={}){Xt.reset();const t=S.experiments.expA==="framed_zoom"&&!S.stageFailed;ce.readerOverlay.classList.toggle("is-framed",t),ce.readerOverlay.classList.toggle("is-breakout",!t),ce.readerOverlay.classList.toggle("is-lcd4",S.experiments.expD==="lcd4"),ce.readerOverlay.dataset.screenTheme=S.screenTheme,!e&&S.highlightedWorkId&&(S.pendingWorkDialogId=S.highlightedWorkId),qn?.dispose?.();const i=ce.readerOverlay.dataset.prepared===S.section;delete ce.readerOverlay.dataset.prepared,qn=Eo({prepared:i,onInput:a=>Wt(a),container:ce.readerBody,section:S.section,publications:S.publications,works:S.works,highlightedPaperIndex:S.highlightedPaperIndex,highlightedWorkId:n,onJumpRoute:a=>Ft(a),onPaperChange:a=>{S.highlightedPaperIndex=a},onPaperRead:a=>Ri(a===null?"#research":"#paper/"+a),onBrowseShelf:()=>Zn(),onOpenWork:a=>jo(a),onWorkChange:(a,s)=>ee?.setWorkLandscape(a,s),onAnnounce:di}),t&&bn()}function Hg(){document.body.offsetHeight,requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.body.classList.remove("no-ui-transition")})})}function Fn({mode:n="reading",phase:e=null,animate:t=!0}={}){clearTimeout(Qa),t||document.body.classList.add("no-ui-transition"),S.mode=n,S.phase=e||(n==="landing"?"landing_zoom":"reading_zoom"),S.lastSectionBeforeBrowse=S.section,S.browseCooldownUntilMs=performance.now()+360,An(),ce.readerOverlay.hidden=!1,ce.readerOverlay.classList.toggle("is-entering",t&&!S.reducedMotion),Di(),t||Hg(),S.experiments.expA==="framed_zoom"?ta():(Qn(),bn());const i=performance.now();if(S.lastReadableAtMs=i,S.lastSelectAtMs!==null&&n==="reading"&&(S.lastSelectToReadableMs=Math.round((i-S.lastSelectAtMs)*100)/100),S.pendingWorkDialogId){const o=S.works.find(l=>l.id===S.pendingWorkDialogId);S.pendingWorkDialogId=null,o&&Gt.open(o,S.publications)}const a=ce.workDialog.open?ce.workDialog:ce.readerBody;(a.querySelector(".picked")||a.querySelector("button:not([type=submit],[data-key]),a[href]"))?.classList.add("picked");const r=document.getElementById("reader-heading");if(Hi){const{leaf:o,href:l,scroll:d}=Hi;Hi=null,o!=null&&a.querySelector(`[data-leaf="${o}"]`)?.click();const h=[...a.querySelectorAll("a[data-related]")].find(c=>c.hash===l);h?.focus({preventScroll:!0});const u=h?.closest(".leaf,article,dialog");u&&(u.scrollTop=d)}else r&&!ce.workDialog.open&&!a.querySelector(".catalog.reading")&&r.focus({preventScroll:!0});di(gt("Opened {0} in handheld archive OS.",Jc(S.section)))}function ns(n){const e=ce.readerOverlay;if(e.dataset.preview===n)return;qn?.dispose?.(),e.dataset.preview=n;const t=Wo(n).section;e.dataset.section=t,e.hidden=!1,qn=Eo({container:ce.readerBody,section:t,publications:S.publications,works:S.works,previewOnly:!0}),si||ta()}function Xo(){clearTimeout(Qa),Qn(),Gt.close(),S.mode="shelf_browse",S.phase="shelf_browse",An(),ce.readerOverlay.classList.remove("is-entering","is-breakout"),ce.readerOverlay.classList.add("is-framed"),S.hoveredCartridgeId?ns(S.hoveredCartridgeId):ce.readerOverlay.hidden||ta(),di(gt("Shelf browse mode active. Move across the top cartridge rack and click to insert."))}function Yo(n="boot_static"){clearTimeout(Qa),Qn(),Gt.close(),S.mode="boot",S.phase=n,An(),qn?.dispose?.(),ce.readerOverlay.hidden=!0}function Zn(){if(Xt.reset(),zt.setOpen(!1),!(S.mode==="shelf_browse"||S.mode==="transition")&&!S.stageFailed)if(S.experiments.expA==="breakout"&&S.mode==="reading"&&(S.lastSectionBeforeBrowse=S.section),ee&&!S.stageFailed&&typeof ee.enterShelfBrowse=="function")try{ee.enterShelfBrowse()}catch(n){console.warn("[sunami-handheld] enterShelfBrowse failed:",n)}else Xo(),Ke.play("browse")}function is(){if(S.mode!=="shelf_browse")return;if(S.section=S.lastSectionBeforeBrowse||"landing",S.browseCooldownUntilMs=performance.now()+450,ee&&!S.stageFailed&&typeof ee.exitShelfBrowse=="function")try{ee.exitShelfBrowse();return}catch(e){console.warn("[sunami-handheld] exitShelfBrowse failed:",e)}const n=S.section==="landing"?"landing":"reading";Fn({mode:n,phase:n==="landing"?"landing_zoom":"reading_zoom",animate:!S.reducedMotion})}function jo(n){if(!S.works.some(e=>e.id===n))return!1;if(S.section==="works"&&S.mode==="reading"){const e=S.works.find(t=>t.id===n);return e?(Ri("#work/"+n),S.highlightedWorkId=n,Gt.open(e,S.publications),!0):!1}return Ft("work/"+n),!0}function fi(){if(S.mode==="boot"){if(Ke.play("toggle"),ee&&!S.stageFailed&&typeof ee.skipBoot=="function")try{ee.skipBoot();return}catch(n){console.warn("[sunami-handheld] skipBoot failed:",n)}S.section="landing",Fn({mode:"landing",phase:"landing_zoom",animate:!1})}}function Ft(n,{instant:e=!1,skipStageCall:t=!1,from:i=null,restore:a=null}={}){yi=i,Hi=a,Xt.reset(),zt.setOpen(!1);const s=Wo(n),r=!!(e||S.reducedMotion);S.lastSelectAtMs=performance.now();const o=S.cartridges.find(l=>l.id===s.cartridgeId);if(S.activeCartridgeId=o?.id??(s.cartridgeId?s.section:null),S.section=s.section,S.highlightedPaperIndex=s.paperIndex,S.highlightedWorkId=s.workId,S.pendingWorkDialogId=s.workId,S.browseCooldownUntilMs=performance.now()+550,Ri(s.hash),Gt.close(),S.pendingWorkDialogId=s.workId,s.section==="landing"){S.insertedCartridgeId="menu",S.stageReady?(S.whole=!S.autoZoom,ee.handoff.whole=S.whole,ee.home()):Fn({mode:"landing",animate:!1});return}Ot()&&S.autoZoom&&S.whole&&S.stageReady&&(S.whole=!1,ee.handoff.whole=!1),!t&&(S.stageReady?ee.openSection(S.activeCartridgeId,{instant:r}):Fn({mode:"reading",animate:!1}))}function Vg(){Zn()}function Fa(n={}){n.expA==="breakout"&&Ba(!1);const e={...n};if(delete e.expB,e.expA==="inframe"&&(e.expA="framed_zoom"),e.expC==="eject850"&&(e.expC="insert_ritual"),S.experiments={...S.experiments,...e},An(),Kn(),ee&&!S.stageFailed&&typeof ee.setExperiments=="function")try{ee.setExperiments(e)}catch(t){console.warn("[sunami-handheld] setExperiments failed:",t)}e.expA&&(S.mode==="reading"||S.mode==="landing")&&(Di(),S.experiments.expA==="framed_zoom"?ta():(Qn(),bn())),Ke.play("toggle")}function qo(n={}){if(n={...n},delete n.form,S.aesthetics={...S.aesthetics,...n},An(),Kn(),ee&&!S.stageFailed&&typeof ee.setAesthetics=="function")try{ee.setAesthetics(n)}catch(e){console.warn("[sunami-handheld] setAesthetics failed:",e)}Object.keys(n).length===1&&n.wear||((S.mode==="reading"||S.mode==="landing")&&S.experiments.expA==="framed_zoom"&&bn(),Ke.play("toggle"))}function Wg(n){S.screenTheme=n==="light"?"light":"dark",An(),Kn(),Ke.play("toggle")}function Zo(n){S.audioEnabled=!!n,Ke.setEnabled(S.audioEnabled),Kn(),S.audioEnabled&&Ke.play("toggle")}function Ko(){Xt.reset(),zt.setOpen(!1),Gt.close(),Ri(""),ee&&!S.stageFailed&&typeof ee.replayBoot=="function"?(Yo("boot_static"),S.whole=!S.autoZoom,ee.handoff.whole=S.whole,S.section="landing",S.highlightedWorkId=null,S.highlightedPaperIndex=null,S.pendingWorkDialogId=null,ee.replayBoot()):(window.location.hash="",window.location.reload())}function Xg(n=1){ee&&!S.stageFailed&&typeof ee.scrollShelf=="function"&&ee.scrollShelf(n),Ke.play("hover")}function qi(n){const e=es(n);ts(e),ee&&!S.stageFailed&&(typeof ee.hoverCartridgeById=="function"?ee.hoverCartridgeById(n||null):typeof ee.focusCartridge=="function"&&ee.focusCartridge(n||null))}function Yg(n={}){const e=String(n.id||`custom-work-${S.works.length+1}`).toLowerCase().replace(/[^a-z0-9-_]/g,"-"),t={id:e,title:n.title||`New Prototype ${S.works.length+1}`,subtitle:n.subtitle||`${n.category||"Prototype"} · ${n.year||"2026"}`,category:n.category||"Prototype",year:String(n.year||"2026"),accentColor:n.accentColor||"#7C3AED",summary:n.summary||"Dynamically added WORKS[] entry for zero-modeling cartridge shelf verification.",detail:n.detail||n.summary||"",tags:Array.isArray(n.tags)?n.tags:["Prototype","Dynamic"],image:n.image||"",imageAlt:n.imageAlt||n.title||e,links:Array.isArray(n.links)?n.links:[],gallery:Array.isArray(n.gallery)?n.gallery:[]},i=S.works.findIndex(a=>a.id===e);return i>=0?S.works[i]=t:S.works.push(t),ea(),(S.mode==="reading"&&S.section==="works"||S.mode==="landing")&&Di(),{workId:e,cartridgeId:`work/${e}`,worksCount:S.works.length,cartridgeCount:S.cartridges.length}}function jg(){return Gt.close(),S.works=Qi(Xa).map(Ya),S.highlightedWorkId&&!S.works.some(n=>n.id===S.highlightedWorkId)&&(S.highlightedWorkId=null),ea(),(S.mode==="reading"&&S.section==="works"||S.mode==="landing")&&Di(),{worksCount:S.works.length,cartridgeCount:S.cartridges.length}}function Ba(n){!S.stageReady||S.experiments.expA==="breakout"||(S.whole=n,ee.setWhole(n),S.viewJustChanged=!0,An())}function Wt(n,e=!1,t=null,i=!1){if(!S.stageReady&&!S.stageFailed)return;if(S.mode==="transition"){if(n==="BtnB"||n==="BtnSelect")return Ft("landing");if(n==="BtnL"||n==="BtnR"){ee.consoleRig.pressButton(n);const c=S.cartridges.map(M=>M.id),p=c.indexOf(S.section);return Ft(c[(p+(n==="BtnL"?-1:1)+c.length)%c.length])}else(n==="BtnStart"||n==="BtnA")&&ee.completeCut();return}const a=["Up","Left","BtnL"].includes(n)?-1:1,s=["Up","Down","Left","Right"].includes(n),r=n==="BtnR"||n==="BtnL";if(n==="settings"&&(n="BtnSelect"),n==="zoom"){["landing","reading"].includes(S.mode)&&Ba(!S.whole);return}if(s&&S.mode==="boot"&&ee?.startAt!=null&&ee.skipBoot(),s?ee?.consoleRig?.activeEntry?.pad?.press(n,t):ee?.consoleRig?.pressButton(n),zt.open)return zt.handle(n);if(S.mode==="landing"&&Xt.press(n,i))return;if(n==="BtnSelect"&&S.mode==="landing"){zt.setOpen(!0),Ke.play("toggle");return}if(S.mode==="boot"){if(e&&s&&!Ot())return Ba(!0),fi();n==="BtnSelect"||s||r?(Zn(),qi(S.cartridges[0].id)):n==="BtnB"?fi():ee?.startTitle();return}if(S.mode==="shelf_browse"){const c=ee?.shelf?.rackCards??S.cartridges,p=c.findIndex(M=>M.id===S.hoveredCartridgeId);if(n==="BtnB"||n==="BtnSelect"||n==="BtnStart")return is();if(n==="BtnA"&&p>=0)return Ft(c[p].id);qi(c[p<0?0:(p+a+c.length)%c.length].id);return}if(ce.workDialog.open&&Gt.viewer?.(n)||n==="BtnB"&&!ce.workDialog.open&&S.section==="research"&&$a())return;if(!ce.workDialog.open&&qn?.(n)){s&&Ke.play("hover");return}if(n==="BtnSelect")return Zn();if(n==="BtnStart")return Ft("landing");if(n==="BtnB")return ce.workDialog.open?Gt.close():S.section==="landing"?void 0:Ft("landing");if(r){const c=S.cartridges.map(p=>p.id);return S.section==="landing"?Wt(a<0?"Up":"Down",!1,null,!0):Ft(c[(c.indexOf(S.section)+a+c.length)%c.length])}const o=ce.workDialog.open?ce.workDialog:ce.readerBody,l=ce.readerBody.querySelector(".resume"),d=ce.workDialog.open?ce.workDialog:l?.scrollHeight>l?.clientHeight?l:ce.readerBody.parentElement,h=[...o.querySelectorAll("button:not([type=submit],[data-key]),a[href],video")].filter(c=>c.getClientRects().length),u=h.findIndex(c=>c.classList.contains("picked"));if(n==="BtnA"){const c=h[Math.max(0,u)];c?.tagName==="VIDEO"?c.paused?c.play():c.pause():c?.click();return}if(s){if((!h.length||["about","cv"].includes(S.section)||ce.workDialog.open)&&["Up","Down"].includes(n)){d.scrollBy({top:a*d.clientHeight*.62,behavior:S.reducedMotion?"instant":"smooth"});return}if(!h.length)return;const c=h[(u+a+h.length)%h.length];for(const p of h)p.classList.toggle("picked",p===c);c.focus({preventScroll:!0}),c.matches(".doi-link")&&!c.parentElement.matches(".current")&&c.dispatchEvent(new Event("padmove")),c.scrollIntoView({block:c.matches(".doi-link")?"start":"nearest"}),Ke.play("hover")}}function qg(){document.getElementById("touch-start").onclick=()=>Wt("BtnStart");const n=document.getElementById("touch-zoom");n.insertAdjacentHTML("afterbegin",$c),n.onclick=()=>Wt("zoom"),document.getElementById("touch-skip").onclick=()=>ee?.completeCut(!0),document.getElementById("touch-cancel").onclick=is,document.getElementById("touch-insert").onclick=()=>Wt("BtnA"),ce.readerOverlay.addEventListener("click",i=>{!Ot()||!S.whole||Xt.active||!i.detail||S.stageFailed||(i.preventDefault(),i.stopImmediatePropagation(),Wt("zoom"))},!0);for(const i of["pointerdown","pointerup","keydown"])window.addEventListener(i,a=>{a.isTrusted&&(a.type!=="pointerdown"||a.pointerType==="mouse")&&Ke.unlock()},{capture:!0});ce.workDialog.addEventListener("click",i=>{i.target.closest("[data-key=zoom]")&&Wt("zoom")}),ce.readerOverlay.addEventListener("click",i=>{const a=i.target.closest("a[data-related]");if(!a||i.defaultPrevented||i.ctrlKey||i.metaKey||i.altKey||i.shiftKey)return;i.preventDefault();const s=a.hash.slice(1);if(yi?.route===s)return $a();Ft(s,{from:{route:location.hash.slice(1)||S.section,leaf:a.closest(".leaf")?ce.readerBody.querySelector("[data-leaf][aria-pressed=true]")?.dataset.leaf:null,href:a.hash,scroll:a.closest(".leaf,article,dialog")?.scrollTop||0}})}),ce.readerOverlay.addEventListener("dblclick",i=>{!Xt.active&&!i.target.closest("a,button,video,dialog,input,label,#device-settings")&&!window.getSelection()?.toString()&&Wt("zoom")});let e=null;window.addEventListener("pointerdown",i=>{if(ce.workDialog.open&&ce.workDialog.setAttribute("closedby",i.target.closest("#language-rack")||Ja.open&&i.target===ce.canvas?"closerequest":"any"),i.pointerType==="mouse"||!i.isPrimary||e)return;const a=i.target.closest(`#touch-dock button,.commands :is(a,button),.work-dialog-header button,
      .viewer-controls button,.options button,.bio-detail nav button,.identity [data-bio],
      .projects .selector button,.see-more,.copy,.channel`);!a||Ot()&&S.whole&&ce.readerOverlay.contains(a)&&!Xt.active||(e={id:i.pointerId,key:a},a.classList.add("touch-held"))},!0);const t=i=>{e&&(i===void 0||i===e.id)&&(e.key.classList.remove("touch-held"),e=null),ee?.consoleRig?.activeEntry?.pad?.release(i)};window.addEventListener("keyup",i=>t(i.key));for(const i of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(i,a=>t(a.pointerId),!0);window.addEventListener("blur",()=>t()),window.addEventListener("keydown",i=>{if(ce.workDialog.open&&i.target.closest?.("video")&&!i.ctrlKey&&!i.altKey&&!i.metaKey&&!i.defaultPrevented){const r={escape:"BtnB",backspace:"BtnB",b:"BtnB",z:"zoom",a:"BtnA"}[i.key.toLowerCase()];if(r&&!document.fullscreenElement){i.preventDefault(),i.repeat||Wt(r);return}}if(i.defaultPrevented||i.ctrlKey||i.altKey||i.metaKey||!zt.open&&i.target.closest?.("input,textarea,select,video")||i.target.isContentEditable||["Enter"," "].includes(i.key)&&!Xt.expectsA&&(!zt.open||!i.target.closest(".settings-list"))&&i.target.closest?.("button,a")&&!i.target.matches(".doi-link")&&i.target.matches(":focus-visible"))return;const a=i.key==="Process"&&S.mode==="landing"&&!zt.open&&({KeyA:"a",KeyB:"b",KeyS:"s"}[i.code]||i.code)||i.key,s={ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right",Enter:"BtnA"," ":"BtnA",Escape:"BtnB",Backspace:"BtnB",a:"BtnA",b:"BtnB",s:"BtnSelect",l:"BtnL",r:"BtnR",z:"zoom",",":"settings"}[a.length===1?a.toLowerCase():a];s&&(i.preventDefault(),(!i.repeat||["Up","Down","Left","Right"].includes(s))&&Wt(s,!1,i.key,i.repeat))}),window.addEventListener("hashchange",()=>{if(Oa)return;const i=Mo(window.location.hash);i.type==="shelf"?Zn():i.type==="landing"?Ft("landing",{instant:!0}):Ft(i.raw,{instant:!0})}),window.addEventListener("resize",()=>{document.body.toggleAttribute("data-phone",Ot()),requestAnimationFrame(()=>{ce.readerOverlay.hidden||bn()}),(S.mode==="reading"||S.mode==="landing")&&S.experiments.expA==="framed_zoom"&&bn()}),Ho.addEventListener("change",i=>{S.reducedMotion=i.matches,ee&&(ee.reducedMotion=i.matches,ee.shelf&&(ee.shelf.reducedMotion=i.matches)),Gt.setReducedMotion(i.matches),i.matches&&S.mode==="boot"&&fi()})}function Zg(){window.__SUNAMI_DEBUG__={getState(){const n=ee&&typeof ee.getDiagnostics=="function"?ee.getDiagnostics():{},e=ce.readerOverlay.hidden?null:ce.readerOverlay.getBoundingClientRect();return{mode:S.mode,phase:n.phase||S.phase,section:S.section,insertedCartridgeId:ee?n.insertedCartridgeId:S.insertedCartridgeId,activeCartridgeId:S.activeCartridgeId,hoveredCartridgeId:S.hoveredCartridgeId,consolePitchDeg:n.consolePitchDeg??null,bootElapsedMs:n.bootElapsedMs??null,highlightedPaperIndex:S.highlightedPaperIndex,highlightedWorkId:S.highlightedWorkId,openDialogWorkId:Gt.currentWorkId,experiments:{...S.experiments},aesthetics:{...S.aesthetics},screenTheme:S.screenTheme,audioEnabled:S.audioEnabled,breathVoice:S.breathVoice,locale:Tt,autoZoom:S.autoZoom,lcd:S.lcd,settingsOpen:zt.open,whole:S.whole,reducedMotion:S.reducedMotion,stageReady:S.stageReady,stageFailed:S.stageFailed,worksCount:S.works.length,publicationsCount:S.publications.length,cartridgeCount:S.cartridges.length,cartridgeIds:S.cartridges.map(t=>t.id),lastSelectToReadableMs:S.lastSelectToReadableMs,readerVisible:!ce.readerOverlay.hidden,readerRectPx:e?{left:Math.round(e.left),top:Math.round(e.top),width:Math.round(e.width),height:Math.round(e.height)}:null,screenRectPx:n.screenRectPx||(ee&&typeof ee.getScreenRectPx=="function"?ee.getScreenRectPx():S.lastScreenRectPx),motionSpecSource:S.motionSpec?.source||"fallback-default"}},getDiagnostics(){const n=ee&&typeof ee.getDiagnostics=="function"?ee.getDiagnostics():{};return{...n,state:n.state||S.mode,phase:n.phase||S.phase,padRotation:ee?.consoleRig?.activeEntry?.pad?.pivot.rotation.toArray().slice(0,2),insertedCartridgeId:n.insertedCartridgeId??S.insertedCartridgeId,activeForm:n.activeForm||S.aesthetics.form,activeShell:n.activeShell||S.aesthetics.shell,experiments:n.experiments||{...S.experiments},screenTheme:S.screenTheme,cartridgeCount:S.cartridges.length,lastSelectToReadableMs:S.lastSelectToReadableMs,motionSpecSource:S.motionSpec?.source||"fallback-default"}},setExperiments:n=>Fa(n),setAesthetics:n=>qo(n),setScreenTheme:n=>Wg(n),skipBoot:()=>fi(),replayBoot:()=>Ko(),enterShelfBrowse:()=>Zn(),exitShelfBrowse:()=>is(),hoverCartridge:n=>qi(n),focusCartridge:n=>qi(n),scrollShelf:n=>Xg(n),inspectCartridge(n,e=!1,t=!1,i=0){const{shelf:a,shelfScene:s}=ee;if(s.getObjectByName("Cutaway")?.removeFromParent(),ee.consoleRig.root.visible=!n,ee.wake(),!n)return;const r=a.findById(n),o=r.pivot.clone();o.name="Cutaway",o.position.set(0,-.062,1.52),o.rotation.set(i?.28:.095,e?Math.PI+.16+i:-.16+i,i?-.14:0),o.scale.setScalar(3.18),o.visible=!0,o.traverse(h=>{h.isMesh&&(h.raycast=()=>{},h.visible=!t||h.material.name==="Mat_CartCircuit"||h.material===a.goldPinsMat)}),s.add(o);const l=[...a.slots.map(h=>h.pivot.children.find(u=>u.material===h.shellMat)),a.flyingShellMesh,a.seatedShellMesh];return{shared:!a.isFallback&&l.every(h=>h?.geometry===a.sharedShellGeo&&h.material.normalMap===a.sharedLettering&&h.material.aoMap===a.sharedShellAoMap),resin:r.shellMat.userData.resin.value,atlas:a.finish.circuit.value?.name}},inspectSlot(n=0,e=0,t=0){const i=ee.consoleRig.root;n||e?ce.readerOverlay.style.setProperty("display","none","important"):ce.readerOverlay.style.removeProperty("display"),i.rotation.set(e,n,0,"XYZ"),ee.wake();const a=ee.consoleRig.getSlotMount(),s=ee.shelf.seatedGroup;return s.position.y=a.userData.seatedOffsetY+t,{lip:a.position.toArray(),seat:s.position.toArray(),yaw:s.rotation.y}},openSection:(n,e)=>Ft(n,e),selectCartridge:(n,e)=>Ft(n,e),returnToShelf:()=>Vg(),openWorkDetail:n=>jo(n),closeWorkDetail:()=>Gt.close(),addWorkItem:n=>Yg(n),resetWorks:()=>jg(),setSettingsOpen:n=>{Xt.reset(),zt.setOpen(n)},setAudioEnabled:n=>Zo(n),getCartridges:()=>S.cartridges.map(n=>({...n})),getWorks:()=>Qi(S.works)}}function Kg(n){const e=typeof n=="string"?n:n?.state,t=typeof n=="object"?n?.phase:null;e&&e!=="boot"&&window.skipPrimer?.(),e!=="reading"&&e!=="landing"&&delete ce.readerOverlay.dataset.prepared,e&&e!=="landing"&&(Xt.reset(),zt.setOpen(!1)),t==="cart_flip_insert"&&n?.cartridge?.id==="contact"&&!ee?.contactClean&&Ke.prepareRepair(),S.phase==="contact_fail"&&t!=="contact_fail"&&Ke.stopSample(Ke.lineSample),S.phase==="contact_blow"&&t!=="contact_blow"&&Ke.stopSample(Ke.breathSample),t&&(S.phase=t,document.body.dataset.phase=t),(e==="boot"||e==="landing")&&(S.insertedCartridgeId="menu"),typeof n=="object"&&n?.cartridge?.id&&(e==="reading"||t==="cart_seated")&&(S.insertedCartridgeId=n.cartridge.id),e==="reading"?Fn({mode:"reading",phase:t||"reading_zoom",animate:S.stageReady&&!S.reducedMotion}):e==="landing"||t==="landing_zoom"?(S.section="landing",Fn({mode:"landing",phase:"landing_zoom",animate:!1})):e==="shelf"||e==="shelf_browse"||t==="shelf_browse"?Xo():e==="boot"?Yo(t||"boot_static"):e==="transition"&&(Qn(),qn?.dispose?.(),ce.readerOverlay.hidden=!0,S.mode="transition",t==="cart_title"&&(ce.readerOverlay.dataset.prepared=S.section,ed(ce.readerBody,S)),t==="contact_fail"&&di(gt("The cartridge did not start. Retrying automatically. B returns to the menu.")),t==="contact_pins"&&di(gt("Blowing dust off the contacts.")),t&&(S.phase=t),An())}async function Qg(){const n=new URLSearchParams(location.search);An(),qg(),Zg(),n.has("inspect")&&(window.__SUNAMI_DEBUG__.inspection=()=>ee),S.motionSpec=await am(),Ke.setMotionSpec(S.motionSpec),ea();const e=ht.type!=="landing";(ht.type==="section"||ht.type==="paper"||ht.type==="work")&&(S.section=ht.section,S.highlightedPaperIndex=ht.paperIndex,S.highlightedWorkId=ht.workId,S.pendingWorkDialogId=ht.type==="work"?ht.workId:null,S.insertedCartridgeId=ht.type==="paper"?`paper/${ht.paperIndex}`:ht.type==="work"?`work/${ht.workId}`:ht.section);try{ee=new Fg(ce.canvas,{motionSpec:S.motionSpec,cartridges:S.cartridges,experiments:{...S.experiments},aesthetics:{...S.aesthetics},reducedMotion:S.reducedMotion,initialRoute:e?ht.raw:null,whole:S.whole,lcd:S.lcd,onFirstFrame:()=>window.showStage(e||ee.state!=="boot"),onGeometryChange:()=>{S.viewJustChanged=!0},onControl:Wt,onTitleReady:()=>{document.getElementById("touch-start").hidden=!1},onStateChange:Kg,onCartridgeHover:i=>ts(i),onCartridgeSelect:i=>{const a=es(i);a?.id&&Ft(a.id,{skipStageCall:!0})},onBootComplete:()=>{!e&&S.mode==="boot"&&(S.section="landing",Fn({mode:"landing",phase:"landing_zoom",animate:!1}))},onAudioCue:(i,a)=>Ke.play(i,a)}),await ee.init(),S.stageReady=!0;const t=window.consumeIntent?.();t&&!e&&!S.reducedMotion&&requestAnimationFrame(()=>{ee.state==="boot"&&(t!=="start"&&t.clientY<innerHeight*.18&&ee._handlePointerDown(t),ee.state==="boot"&&fi())}),ht.type==="shelf"?Zn():e?bn():S.reducedMotion&&fi()}catch(t){window.consumeIntent?.(),S.stageFailed=!0,window.showStage(!0),console.warn("[sunami-handheld] HandheldStage initialization fallback:",t),ce.webglFallback.hidden=!1;const i=e?"reading":"landing";Fn({mode:i,phase:i==="reading"?"reading_zoom":"landing_zoom",animate:!1})}}window.addEventListener("beforeunload",()=>{Qn(),Xt.reset(),Ke.dispose(),ee&&typeof ee.dispose=="function"&&ee.dispose()});Qg();export{Da as P};
