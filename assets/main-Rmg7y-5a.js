const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./starFerry-DEFtG0nt.js","./lake-CxvLT5tk.js","./starFerry-FHy1TJ3t.css","./OpticsStudy-ByJT6lhr.js","./preload-helper-B5U0W3t5.js","./urlState-s1RakYF5.js","./urlState-DvmEgrC5.css"])))=>i.map(i=>d[i]);
import{_ as Cr}from"./preload-helper-B5U0W3t5.js";import{U as un,c as ko,N as hn,S as Qt,C as Ee,R as Go,e as ot,w as Ze,V as St,l as ns,M as Nt,F as Ir,W as is,a as an,b as dt,L as tn,H as Nn,D as Xt,B as Gt,d as qt,f as J,p as Ho,g as ni,h as ci,i as as,j as zo,k as qe,O as Wi,m as rt,E as Vo,P as ei,A as Wo,n as $i,o as je,q as _n,r as Jn,s as ii,t as Ti,u as Wn,v as Xo,x as Pr,y as ai,z as Ct,G as ki,I as yi,J as si,K as Sn,Q as Yt,T as qo,X as Gn,Y as ss,Z as Yo,_ as Ko,$ as ui,a0 as Zo,a1 as jo,a2 as $o,a3 as Qo,a4 as Jo,a5 as el,a6 as tl,a7 as nl,a8 as il,a9 as al,aa as sl,ab as rl,ac as ol,ad as ll,ae as cl,af as Dr,ag as Xn,ah as Li,ai as gi,aj as Lr,ak as xn,al as dl,am as fl,an as Pa,ao as ul,ap as Da,aq as hl,ar as pl,as as ml,at as Ve,au as gl,av as vl,aw as _l,ax as yt,ay as nn,az as Ni,aA as xl,aB as Mn,aC as vi,aD as Dn,aE as Sl,aF as Nr,aG as Ur,aH as Fr,aI as Gi,aJ as Or,aK as Br,aL as kr,aM as jt,aN as Xi,aO as sn,aP as Ml,aQ as bl,aR as El,aS as Tl,aT as Gr,aU as yl,aV as wl,aW as Al,aX as Qi,aY as Ji,aZ as ea,a_ as ta,a$ as rs,b0 as os,b1 as ls,b2 as cs,b3 as ds,b4 as fs,b5 as us,b6 as hs,b7 as ps,b8 as va,b9 as ms,ba as gs,bb as vs,bc as _s,bd as xs,be as Ss,bf as Ms,bg as bs,bh as Es,bi as Ts,bj as ys,bk as ws,bl as As,bm as Rs,bn as Cs,bo as Is,bp as Ps,bq as Ds,br as Ls,bs as Ns,bt as _a,bu as Us,bv as Rl,bw as Cl,bx as Il,by as Pl,bz as Dl,bA as Ll,bB as Nl,bC as Ul,bD as Fs,bE as Fl,bF as Ui,bG as Ol,bH as Os,bI as Bs,bJ as xa,bK as Hr,bL as Bl,bM as ks,bN as kl,bO as zr,bP as Sa,bQ as Vr,bR as Gl,bS as Wr,bT as Xr,bU as qr,bV as La,bW as Yr,bX as Kr,bY as Zr,bZ as Gs,b_ as jr,b$ as na,c0 as ia,c1 as Hl,c2 as zl,c3 as Hs,c4 as Ut,c5 as Vl,c6 as Wl,c7 as Xl,c8 as ql,c9 as Yl,ca as Kl,cb as Ma,cc as Zl,cd as jl,ce as $l,cf as Dt,cg as xi,ch as Ql,ci as We,cj as Ae,ck as Jl,cl as ba,cm as $r,cn as ec,co as Si,cp as Qr,cq as rn,cr as tc,cs as nc,ct as In,cu as ic,cv as Na,cw as ac,cx as Jr,cy as Ua,cz as sc,cA as rc,cB as oc,cC as aa,cD as lc,cE as Et,cF as cc,cG as dc,cH as fc,cI as uc,cJ as hc,cK as eo,cL as It,cM as pn,cN as pc,cO as mc,cP as gc,cQ as vc,cR as to,cS as _c,cT as zs,cU as Vs,cV as Ws,cW as xc,cX as en,cY as Sc,cZ as di,c_ as wi,c$ as Fa,d0 as Pn,d1 as Mc,d2 as Mi,d3 as Oa,d4 as Kt,d5 as bc,d6 as Ec,d7 as Ht,d8 as Xs,d9 as Ii,da as no,db as Hi,dc as Ft,dd as qs,de as Ys,df as Tc,dg as Ks,dh as yc,di as wc,dj as Ac,dk as Rc,dl as Cc,dm as io,dn as Ba,dp as Ic,dq as ao,dr as Pc,ds as Dc,dt as Lc,du as Nc,dv as Uc,dw as Fc}from"./urlState-s1RakYF5.js";import{l as Oc}from"./lake-CxvLT5tk.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function so(){let n=null,e=!1,t=null,i=null;function a(s,r){t(s,r),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Bc(n){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){const u=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,u);else{f.sort((p,h)=>p.start-h.start);let d=0;for(let p=1;p<f.length;p++){const h=f[d],b=f[p];b.start<=h.start+h.count+1?h.count=Math.max(h.count,b.start+b.count-h.start):(++d,f[d]=b)}f.length=d+1;for(let p=0,h=f.length;p<h;p++){const b=f[p];n.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:a,remove:s,update:r}}var kc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gc=`#ifdef USE_ALPHAHASH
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
#endif`,Hc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xc=`#ifdef USE_AOMAP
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
#endif`,qc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yc=`#ifdef USE_BATCHING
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
#endif`,Kc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$c=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qc=`#ifdef USE_IRIDESCENCE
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
#endif`,Jc=`#ifdef USE_BUMPMAP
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ld=`#define PI 3.141592653589793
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
} // validated`,cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dd=`vec3 transformedNormal = objectNormal;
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
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,md="gl_FragColor = linearToOutputTexel( gl_FragColor );",gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wd=`#ifdef USE_GRADIENTMAP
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
}`,Ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Id=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fd=`PhysicalMaterial material;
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
#endif`,Od=`uniform sampler2D dfgLUT;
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
}`,Bd=`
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hd=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zd=`#if defined( USE_POINTS_UV )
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
#endif`,jd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tf=`#ifdef USE_MORPHTARGETS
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
#endif`,nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cf=`#ifdef USE_NORMALMAP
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
#endif`,df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yf=`float getShadowMask() {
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
}`,wf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Af=`#ifdef USE_SKINNING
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
#endif`,Rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cf=`#ifdef USE_SKINNING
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
#endif`,If=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nf=`#ifdef USE_TRANSMISSION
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
#endif`,Uf=`#ifdef USE_TRANSMISSION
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hf=`uniform sampler2D t2D;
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`#include <common>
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
}`,Yf=`#if DEPTH_PACKING == 3200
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
}`,Kf=`#define DISTANCE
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
}`,Zf=`#define DISTANCE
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$f=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qf=`uniform float scale;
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
}`,Jf=`uniform vec3 diffuse;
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
}`,eu=`#include <common>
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
}`,tu=`uniform vec3 diffuse;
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
}`,nu=`#define LAMBERT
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
}`,iu=`#define LAMBERT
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
}`,au=`#define MATCAP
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
}`,su=`#define MATCAP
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
}`,ru=`#define NORMAL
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
}`,ou=`#define NORMAL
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
}`,lu=`#define PHONG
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
}`,cu=`#define PHONG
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
}`,du=`#define STANDARD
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
}`,fu=`#define STANDARD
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
}`,uu=`#define TOON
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
}`,hu=`#define TOON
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
}`,pu=`uniform float size;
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
}`,mu=`uniform vec3 diffuse;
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
}`,gu=`#include <common>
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
}`,vu=`uniform vec3 color;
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
}`,_u=`uniform float rotation;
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
}`,xu=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:kc,alphahash_pars_fragment:Gc,alphamap_fragment:Hc,alphamap_pars_fragment:zc,alphatest_fragment:Vc,alphatest_pars_fragment:Wc,aomap_fragment:Xc,aomap_pars_fragment:qc,batching_pars_vertex:Yc,batching_vertex:Kc,begin_vertex:Zc,beginnormal_vertex:jc,bsdfs:$c,iridescence_fragment:Qc,bumpmap_pars_fragment:Jc,clipping_planes_fragment:ed,clipping_planes_pars_fragment:td,clipping_planes_pars_vertex:nd,clipping_planes_vertex:id,color_fragment:ad,color_pars_fragment:sd,color_pars_vertex:rd,color_vertex:od,common:ld,cube_uv_reflection_fragment:cd,defaultnormal_vertex:dd,displacementmap_pars_vertex:fd,displacementmap_vertex:ud,emissivemap_fragment:hd,emissivemap_pars_fragment:pd,colorspace_fragment:md,colorspace_pars_fragment:gd,envmap_fragment:vd,envmap_common_pars_fragment:_d,envmap_pars_fragment:xd,envmap_pars_vertex:Sd,envmap_physical_pars_fragment:Pd,envmap_vertex:Md,fog_vertex:bd,fog_pars_vertex:Ed,fog_fragment:Td,fog_pars_fragment:yd,gradientmap_pars_fragment:wd,lightmap_pars_fragment:Ad,lights_lambert_fragment:Rd,lights_lambert_pars_fragment:Cd,lights_pars_begin:Id,lights_toon_fragment:Dd,lights_toon_pars_fragment:Ld,lights_phong_fragment:Nd,lights_phong_pars_fragment:Ud,lights_physical_fragment:Fd,lights_physical_pars_fragment:Od,lights_fragment_begin:Bd,lights_fragment_maps:kd,lights_fragment_end:Gd,lightprobes_pars_fragment:Hd,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:Wd,logdepthbuf_vertex:Xd,map_fragment:qd,map_pars_fragment:Yd,map_particle_fragment:Kd,map_particle_pars_fragment:Zd,metalnessmap_fragment:jd,metalnessmap_pars_fragment:$d,morphinstance_vertex:Qd,morphcolor_vertex:Jd,morphnormal_vertex:ef,morphtarget_pars_vertex:tf,morphtarget_vertex:nf,normal_fragment_begin:af,normal_fragment_maps:sf,normal_pars_fragment:rf,normal_pars_vertex:of,normal_vertex:lf,normalmap_pars_fragment:cf,clearcoat_normal_fragment_begin:df,clearcoat_normal_fragment_maps:ff,clearcoat_pars_fragment:uf,iridescence_pars_fragment:hf,opaque_fragment:pf,packing:mf,premultiplied_alpha_fragment:gf,project_vertex:vf,dithering_fragment:_f,dithering_pars_fragment:xf,roughnessmap_fragment:Sf,roughnessmap_pars_fragment:Mf,shadowmap_pars_fragment:bf,shadowmap_pars_vertex:Ef,shadowmap_vertex:Tf,shadowmask_pars_fragment:yf,skinbase_vertex:wf,skinning_pars_vertex:Af,skinning_vertex:Rf,skinnormal_vertex:Cf,specularmap_fragment:If,specularmap_pars_fragment:Pf,tonemapping_fragment:Df,tonemapping_pars_fragment:Lf,transmission_fragment:Nf,transmission_pars_fragment:Uf,uv_pars_fragment:Ff,uv_pars_vertex:Of,uv_vertex:Bf,worldpos_vertex:kf,background_vert:Gf,background_frag:Hf,backgroundCube_vert:zf,backgroundCube_frag:Vf,cube_vert:Wf,cube_frag:Xf,depth_vert:qf,depth_frag:Yf,distance_vert:Kf,distance_frag:Zf,equirect_vert:jf,equirect_frag:$f,linedashed_vert:Qf,linedashed_frag:Jf,meshbasic_vert:eu,meshbasic_frag:tu,meshlambert_vert:nu,meshlambert_frag:iu,meshmatcap_vert:au,meshmatcap_frag:su,meshnormal_vert:ru,meshnormal_frag:ou,meshphong_vert:lu,meshphong_frag:cu,meshphysical_vert:du,meshphysical_frag:fu,meshtoon_vert:uu,meshtoon_frag:hu,points_vert:pu,points_frag:mu,shadow_vert:gu,shadow_frag:vu,sprite_vert:_u,sprite_frag:xu},de={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},fn={basic:{uniforms:Ut([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Ut([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Ut([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Ut([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Ut([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Ut([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Ut([de.points,de.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Ut([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Ut([de.common,de.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Ut([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Ut([de.sprite,de.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:Ut([de.common,de.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:Ut([de.lights,de.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};fn.physical={uniforms:Ut([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Pi={r:0,b:0,g:0},Su=new Nt,ro=new Ve;ro.set(-1,0,0,0,1,0,0,0,1);function Mu(n,e,t,i,a,s){const r=new Ee(0);let o=a===!0?0:1,c,l,u=null,f=0,d=null;function p(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){const w=E.backgroundBlurriness>0;y=e.get(y,w)}return y}function h(E){let y=!1;const w=p(E);w===null?v(r,o):w&&w.isColor&&(v(w,1),y=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(E,y){const w=p(y);w&&(w.isCubeTexture||w.mapping===Xi)?(l===void 0&&(l=new qe(new Sn(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:Sa(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Su.makeRotationFromEuler(y.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ro),l.material.toneMapped=dt.getTransfer(w.colorSpace)!==rt,(u!==w||f!==w.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new qe(new jt(2,2),new yt({name:"BackgroundMaterial",uniforms:Sa(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=dt.getTransfer(w.colorSpace)!==rt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function v(E,y){E.getRGB(Pi,zr(n)),t.buffers.color.setClear(Pi.r,Pi.g,Pi.b,y,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(E,y=1){r.set(E),o=y,v(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,v(r,o)},render:h,addToRenderList:b,dispose:m}}function bu(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=d(null);let s=a,r=!1;function o(I,O,W,V,N){let B=!1;const H=f(I,V,W,O);s!==H&&(s=H,l(s.object)),B=p(I,V,W,N),B&&h(I,V,W,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,w(I,O,W,V),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function f(I,O,W,V){const N=V.wireframe===!0;let B=i[O.id];B===void 0&&(B={},i[O.id]=B);const H=I.isInstancedMesh===!0?I.id:0;let j=B[H];j===void 0&&(j={},B[H]=j);let le=j[W.id];le===void 0&&(le={},j[W.id]=le);let fe=le[N];return fe===void 0&&(fe=d(c()),le[N]=fe),fe}function d(I){const O=[],W=[],V=[];for(let N=0;N<t;N++)O[N]=0,W[N]=0,V[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:V,object:I,attributes:{},index:null}}function p(I,O,W,V){const N=s.attributes,B=O.attributes;let H=0;const j=W.getAttributes();for(const le in j)if(j[le].location>=0){const Se=N[le];let Re=B[le];if(Re===void 0&&(le==="instanceMatrix"&&I.instanceMatrix&&(Re=I.instanceMatrix),le==="instanceColor"&&I.instanceColor&&(Re=I.instanceColor)),Se===void 0||Se.attribute!==Re||Re&&Se.data!==Re.data)return!0;H++}return s.attributesNum!==H||s.index!==V}function h(I,O,W,V){const N={},B=O.attributes;let H=0;const j=W.getAttributes();for(const le in j)if(j[le].location>=0){let Se=B[le];Se===void 0&&(le==="instanceMatrix"&&I.instanceMatrix&&(Se=I.instanceMatrix),le==="instanceColor"&&I.instanceColor&&(Se=I.instanceColor));const Re={};Re.attribute=Se,Se&&Se.data&&(Re.data=Se.data),N[le]=Re,H++}s.attributes=N,s.attributesNum=H,s.index=V}function b(){const I=s.newAttributes;for(let O=0,W=I.length;O<W;O++)I[O]=0}function v(I){m(I,0)}function m(I,O){const W=s.newAttributes,V=s.enabledAttributes,N=s.attributeDivisors;W[I]=1,V[I]===0&&(n.enableVertexAttribArray(I),V[I]=1),N[I]!==O&&(n.vertexAttribDivisor(I,O),N[I]=O)}function E(){const I=s.newAttributes,O=s.enabledAttributes;for(let W=0,V=O.length;W<V;W++)O[W]!==I[W]&&(n.disableVertexAttribArray(W),O[W]=0)}function y(I,O,W,V,N,B,H){H===!0?n.vertexAttribIPointer(I,O,W,N,B):n.vertexAttribPointer(I,O,W,V,N,B)}function w(I,O,W,V){b();const N=V.attributes,B=W.getAttributes(),H=O.defaultAttributeValues;for(const j in B){const le=B[j];if(le.location>=0){let fe=N[j];if(fe===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(fe=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(fe=I.instanceColor)),fe!==void 0){const Se=fe.normalized,Re=fe.itemSize,Ke=e.get(fe);if(Ke===void 0)continue;const it=Ke.buffer,Be=Ke.type,Z=Ke.bytesPerElement,pe=Be===n.INT||Be===n.UNSIGNED_INT||fe.gpuType===Gr;if(fe.isInterleavedBufferAttribute){const ae=fe.data,Ce=ae.stride,De=fe.offset;if(ae.isInstancedInterleavedBuffer){for(let Ie=0;Ie<le.locationSize;Ie++)m(le.location+Ie,ae.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ie=0;Ie<le.locationSize;Ie++)v(le.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,it);for(let Ie=0;Ie<le.locationSize;Ie++)y(le.location+Ie,Re/le.locationSize,Be,Se,Ce*Z,(De+Re/le.locationSize*Ie)*Z,pe)}else{if(fe.isInstancedBufferAttribute){for(let ae=0;ae<le.locationSize;ae++)m(le.location+ae,fe.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ae=0;ae<le.locationSize;ae++)v(le.location+ae);n.bindBuffer(n.ARRAY_BUFFER,it);for(let ae=0;ae<le.locationSize;ae++)y(le.location+ae,Re/le.locationSize,Be,Se,Re*Z,Re/le.locationSize*ae*Z,pe)}}else if(H!==void 0){const Se=H[j];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(le.location,Se);break;case 3:n.vertexAttrib3fv(le.location,Se);break;case 4:n.vertexAttrib4fv(le.location,Se);break;default:n.vertexAttrib1fv(le.location,Se)}}}}E()}function R(){A();for(const I in i){const O=i[I];for(const W in O){const V=O[W];for(const N in V){const B=V[N];for(const H in B)u(B[H].object),delete B[H];delete V[N]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;const O=i[I.id];for(const W in O){const V=O[W];for(const N in V){const B=V[N];for(const H in B)u(B[H].object),delete B[H];delete V[N]}}delete i[I.id]}function P(I){for(const O in i){const W=i[O];for(const V in W){const N=W[V];if(N[I.id]===void 0)continue;const B=N[I.id];for(const H in B)u(B[H].object),delete B[H];delete N[I.id]}}}function x(I){for(const O in i){const W=i[O],V=I.isInstancedMesh===!0?I.id:0,N=W[V];if(N!==void 0){for(const B in N){const H=N[B];for(const j in H)u(H[j].object),delete H[j];delete N[B]}delete W[V],Object.keys(W).length===0&&delete i[O]}}}function A(){F(),r=!0,s!==a&&(s=a,l(s.object))}function F(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:F,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:P,initAttributes:b,enableAttribute:v,disableUnusedAttributes:E}}function Eu(n,e,t){let i;function a(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function r(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];t.update(d,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Tu(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(P){return!(P!==_n&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const x=P===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==un&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Dn&&!x)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:h,maxTextureSize:b,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:w,maxSamples:R,samples:T}}function yu(n){const e=this;let t=null,i=0,a=!1,s=!1;const r=new gl,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||a;return a=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){const h=f.clippingPlanes,b=f.clipIntersection,v=f.clipShadows,m=n.get(f);if(!a||h===null||h.length===0||s&&!v)s?u(null):l();else{const E=s?0:i,y=E*4;let w=m.clippingState||null;c.value=w,w=u(h,d,y,p);for(let R=0;R!==y;++R)w[R]=t[R];m.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,h){const b=f!==null?f.length:0;let v=null;if(b!==0){if(v=c.value,h!==!0||v===null){const m=p+b*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(v===null||v.length<m)&&(v=new Float32Array(m));for(let y=0,w=p;y!==b;++y,w+=4)r.copy(f[y]).applyMatrix4(E,o),r.normal.toArray(v,w),v[w+3]=r.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,v}}const Ln=4,Zs=[.125,.215,.35,.446,.526,.582],Hn=20,wu=256,hi=new Wi,js=new Ee;let sa=null,ra=0,oa=0,la=!1;const Au=new J;class Ea{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){const{size:r=256,position:o=Au}=s;sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,a,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Js(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(sa,ra,oa),this._renderer.xr.enabled=la,e.scissorTest=!1,$n(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yi||e.mapping===si?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:Nn,format:_n,colorSpace:sn,depthBuffer:!1},a=$s(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$s(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ru(s)),this._blurMaterial=Iu(s,e,t),this._ggxMaterial=Cu(s,e,t)}return a}_compileMaterial(e){const t=new qe(new ci,e);this._renderer.compile(t,hi)}_sceneToCubeUV(e,t,i,a,s){const c=new ei(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(js),f.toneMapping=hn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(a),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new qe(new Sn,new Yt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,v=b.material;let m=!1;const E=e.background;E?E.isColor&&(v.color.copy(E),e.background=null,m=!0):(v.color.copy(js),m=!0);for(let y=0;y<6;y++){const w=y%3;w===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[y],s.y,s.z)):w===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[y]));const R=this._cubeSize;$n(a,w*R,y>2?R:0,R,R),f.setRenderTarget(a),m&&f.render(b,c),f.render(e,c)}f.toneMapping=p,f.autoClear=d,e.background=E}_textureToCubeUV(e,t){const i=this._renderer,a=e.mapping===yi||e.mapping===si;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Js()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qs());const s=a?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;$n(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(r,hi)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let s=1;s<a;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const a=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;const c=r.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-u*u),d=0+l*1.25,p=f*d,{_lodMax:h}=this,b=this._sizeLods[i],v=3*b*(i>h-Ln?i-h+Ln:0),m=4*(this._cubeSize-b);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=h-t,$n(s,v,m,3*b,2*b),a.setRenderTarget(s),a.render(o,hi),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=h-i,$n(e,v,m,3*b,2*b),a.setRenderTarget(e),a.render(o,hi)}_blur(e,t,i,a,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,a,"latitudinal",s),this._halfBlur(r,e,i,i,a,"longitudinal",s)}_halfBlur(e,t,i,a,s,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&ot("blur direction must be either latitudinal or longitudinal!");const u=3,f=this._lodMeshes[a];f.material=l;const d=l.uniforms,p=this._sizeLods[i]-1,h=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Hn-1),b=s/h,v=isFinite(s)?1+Math.floor(u*b):Hn;v>Hn&&Ze(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Hn}`);const m=[];let E=0;for(let P=0;P<Hn;++P){const x=P/b,A=Math.exp(-x*x/2);m.push(A),P===0?E+=A:P<v&&(E+=2*A)}for(let P=0;P<m.length;P++)m[P]=m[P]/E;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=h,d.mipInt.value=y-i;const w=this._sizeLods[a],R=3*w*(a>y-Ln?a-y+Ln:0),T=4*(this._cubeSize-w);$n(t,R,T,3*w,2*w),c.setRenderTarget(t),c.render(f,hi)}}function Ru(n){const e=[],t=[],i=[];let a=n;const s=n-Ln+1+Zs.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);e.push(o);let c=1/o;r>n-Ln?c=Zs[r-n+Ln-1]:r===0&&(c=0),t.push(c);const l=1/(o-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,h=6,b=3,v=2,m=1,E=new Float32Array(b*h*p),y=new Float32Array(v*h*p),w=new Float32Array(m*h*p);for(let T=0;T<p;T++){const P=T%3*2/3-1,x=T>2?0:-1,A=[P,x,0,P+2/3,x,0,P+2/3,x+1,0,P,x,0,P+2/3,x+1,0,P,x+1,0];E.set(A,b*h*T),y.set(d,v*h*T);const F=[T,T,T,T,T,T];w.set(F,m*h*T)}const R=new ci;R.setAttribute("position",new nn(E,b)),R.setAttribute("uv",new nn(y,v)),R.setAttribute("faceIndex",new nn(w,m)),i.push(new qe(R,null)),a>Ln&&a--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function $s(n,e,t){const i=new an(n,e,t);return i.texture.mapping=Xi,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $n(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function Cu(n,e,t){return new yt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wu,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:qi(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Iu(n,e,t){const i=new Float32Array(Hn),a=new J(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Hn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:qi(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Qs(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qi(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Js(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function qi(){return`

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
	`}class oo extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Vr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Sn(5,5,5),s=new yt({name:"CubemapFromEquirect",uniforms:Sa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:Mn});s.uniforms.tEquirect.value=t;const r=new qe(a,s),o=t.minFilter;return t.minFilter===tn&&(t.minFilter=Ct),new Gl(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}}function Pu(n){let e=new WeakMap,t=new WeakMap,i=null;function a(d,p=!1){return d==null?null:p?r(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===na||p===ia)if(e.has(d)){const h=e.get(d).texture;return o(h,d.mapping)}else{const h=d.image;if(h&&h.height>0){const b=new oo(h.height);return b.fromEquirectangularTexture(n,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const p=d.mapping,h=p===na||p===ia,b=p===yi||p===si;if(h||b){let v=t.get(d);const m=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ea(n)),v=h?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{const E=d.image;return h&&E&&E.height>0||b&&E&&c(E)?(i===null&&(i=new Ea(n)),v=h?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",u),v.texture):null}}}return d}function o(d,p){return p===na?d.mapping=yi:p===ia&&(d.mapping=si),d}function c(d){let p=0;const h=6;for(let b=0;b<h;b++)d[b]!==void 0&&p++;return p===h}function l(d){const p=d.target;p.removeEventListener("dispose",l);const h=e.get(p);h!==void 0&&(e.delete(p),h.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const h=t.get(p);h!==void 0&&(t.delete(p),h.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function Du(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&qo("WebGLRenderer: "+i+" extension not supported."),a}}}function Lu(n,e,t,i){const a={},s=new WeakMap;function r(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const h in d.attributes)e.remove(d.attributes[h]);d.removeEventListener("dispose",r),delete a[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return a[d.id]===!0||(d.addEventListener("dispose",r),a[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(f){const d=[],p=f.index,h=f.attributes.position;let b=0;if(h===void 0)return;if(p!==null){const E=p.array;b=p.version;for(let y=0,w=E.length;y<w;y+=3){const R=E[y+0],T=E[y+1],P=E[y+2];d.push(R,T,T,P,P,R)}}else{const E=h.array;b=h.version;for(let y=0,w=E.length/3-1;y<w;y+=3){const R=y+0,T=y+1,P=y+2;d.push(R,T,T,P,P,R)}}const v=new(h.count>=65535?Hl:zl)(d,1);v.version=b;const m=s.get(f);m&&e.remove(m),s.set(f,v)}function u(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function Nu(n,e,t){let i;function a(f){i=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*r),t.update(d,i,1)}function l(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,f*r,p),t.update(d,i,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,p);let b=0;for(let v=0;v<p;v++)b+=d[v];t.update(b,i,1)}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Uu(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:ot("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Fu(n,e,t){const i=new WeakMap,a=new St;function s(r,o,c){const l=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let A=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),h===!0&&(y=2),b===!0&&(y=3);let w=o.attributes.position.count*y,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const T=new Float32Array(w*R*4*f),P=new Hr(T,w,R,f);P.type=Dn,P.needsUpdate=!0;const x=y*4;for(let F=0;F<f;F++){const I=v[F],O=m[F],W=E[F],V=w*R*4*F;for(let N=0;N<I.count;N++){const B=N*x;p===!0&&(a.fromBufferAttribute(I,N),T[V+B+0]=a.x,T[V+B+1]=a.y,T[V+B+2]=a.z,T[V+B+3]=0),h===!0&&(a.fromBufferAttribute(O,N),T[V+B+4]=a.x,T[V+B+5]=a.y,T[V+B+6]=a.z,T[V+B+7]=0),b===!0&&(a.fromBufferAttribute(W,N),T[V+B+8]=a.x,T[V+B+9]=a.y,T[V+B+10]=a.z,T[V+B+11]=W.itemSize===4?a.w:1)}}d={count:f,texture:P,size:new je(w,R)},i.set(o,d),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];const h=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",h),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Ou(n,e,t,i,a){let s=new WeakMap;function r(l){const u=a.render.frame,f=l.geometry,d=e.get(l,f);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function o(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const Bu={[Zr]:"LINEAR_TONE_MAPPING",[Kr]:"REINHARD_TONE_MAPPING",[Yr]:"CINEON_TONE_MAPPING",[La]:"ACES_FILMIC_TONE_MAPPING",[qr]:"AGX_TONE_MAPPING",[Xr]:"NEUTRAL_TONE_MAPPING",[Wr]:"CUSTOM_TONE_MAPPING"};function ku(n,e,t,i,a){const s=new an(e,t,{type:n,depthBuffer:i,stencilBuffer:a,depthTexture:i?new ni(e,t):void 0}),r=new an(e,t,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),o=new ci;o.setAttribute("position",new as([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new as([0,2,0,0,2,0],2));const c=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new qe(o,c),u=new Wi(-1,1,1,-1,0,1);let f=null,d=null,p=!1,h,b=null,v=[],m=!1;this.setSize=function(E,y){s.setSize(E,y),r.setSize(E,y);for(let w=0;w<v.length;w++){const R=v[w];R.setSize&&R.setSize(E,y)}},this.setEffects=function(E){v=E,m=v.length>0&&v[0].isRenderPass===!0;const y=s.width,w=s.height;for(let R=0;R<v.length;R++){const T=v[R];T.setSize&&T.setSize(y,w)}},this.begin=function(E,y){if(p||E.toneMapping===hn&&v.length===0)return!1;if(b=y,y!==null){const w=y.width,R=y.height;(s.width!==w||s.height!==R)&&this.setSize(w,R)}return m===!1&&E.setRenderTarget(s),h=E.toneMapping,E.toneMapping=hn,!0},this.hasRenderPass=function(){return m},this.end=function(E,y){E.toneMapping=h,p=!0;let w=s,R=r;for(let T=0;T<v.length;T++){const P=v[T];if(P.enabled!==!1&&(P.render(E,R,w,y),P.needsSwap!==!1)){const x=w;w=R,R=x}}if(f!==E.outputColorSpace||d!==E.toneMapping){f=E.outputColorSpace,d=E.toneMapping,c.defines={},dt.getTransfer(f)===rt&&(c.defines.SRGB_TRANSFER="");const T=Bu[d];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=w.texture,E.setRenderTarget(b),E.render(l,u),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),r.dispose(),o.dispose(),c.dispose()}}const lo=new Ma,Ta=new ni(1,1),co=new Hr,fo=new Wl,uo=new Vr,er=[],tr=[],nr=new Float32Array(16),ir=new Float32Array(9),ar=new Float32Array(4);function fi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let s=er[a];if(s===void 0&&(s=new Float32Array(a),er[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yi(n,e){let t=tr[e];t===void 0&&(t=new Int32Array(e),tr[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Gu(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Hu(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function zu(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function Vu(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function Wu(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(wt(t,i))return;ar.set(i),n.uniformMatrix2fv(this.addr,!1,ar),At(t,i)}}function Xu(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(wt(t,i))return;ir.set(i),n.uniformMatrix3fv(this.addr,!1,ir),At(t,i)}}function qu(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(wt(t,i))return;nr.set(i),n.uniformMatrix4fv(this.addr,!1,nr),At(t,i)}}function Yu(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ku(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function Zu(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function ju(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function $u(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Qu(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function Ju(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function eh(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function th(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?(Ta.compareFunction=t.isReversedDepthBuffer()?Pa:Da,s=Ta):s=lo,t.setTexture2D(e||s,a)}function nh(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||fo,a)}function ih(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||uo,a)}function ah(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||co,a)}function sh(n){switch(n){case 5126:return Gu;case 35664:return Hu;case 35665:return zu;case 35666:return Vu;case 35674:return Wu;case 35675:return Xu;case 35676:return qu;case 5124:case 35670:return Yu;case 35667:case 35671:return Ku;case 35668:case 35672:return Zu;case 35669:case 35673:return ju;case 5125:return $u;case 36294:return Qu;case 36295:return Ju;case 36296:return eh;case 35678:case 36198:case 36298:case 36306:case 35682:return th;case 35679:case 36299:case 36307:return nh;case 35680:case 36300:case 36308:case 36293:return ih;case 36289:case 36303:case 36311:case 36292:return ah}}function rh(n,e){n.uniform1fv(this.addr,e)}function oh(n,e){const t=fi(e,this.size,2);n.uniform2fv(this.addr,t)}function lh(n,e){const t=fi(e,this.size,3);n.uniform3fv(this.addr,t)}function ch(n,e){const t=fi(e,this.size,4);n.uniform4fv(this.addr,t)}function dh(n,e){const t=fi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fh(n,e){const t=fi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function uh(n,e){const t=fi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hh(n,e){n.uniform1iv(this.addr,e)}function ph(n,e){n.uniform2iv(this.addr,e)}function mh(n,e){n.uniform3iv(this.addr,e)}function gh(n,e){n.uniform4iv(this.addr,e)}function vh(n,e){n.uniform1uiv(this.addr,e)}function _h(n,e){n.uniform2uiv(this.addr,e)}function xh(n,e){n.uniform3uiv(this.addr,e)}function Sh(n,e){n.uniform4uiv(this.addr,e)}function Mh(n,e,t){const i=this.cache,a=e.length,s=Yi(t,a);wt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=Ta:r=lo;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function bh(n,e,t){const i=this.cache,a=e.length,s=Yi(t,a);wt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||fo,s[r])}function Eh(n,e,t){const i=this.cache,a=e.length,s=Yi(t,a);wt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let r=0;r!==a;++r)t.setTextureCube(e[r]||uo,s[r])}function Th(n,e,t){const i=this.cache,a=e.length,s=Yi(t,a);wt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||co,s[r])}function yh(n){switch(n){case 5126:return rh;case 35664:return oh;case 35665:return lh;case 35666:return ch;case 35674:return dh;case 35675:return fh;case 35676:return uh;case 5124:case 35670:return hh;case 35667:case 35671:return ph;case 35668:case 35672:return mh;case 35669:case 35673:return gh;case 5125:return vh;case 36294:return _h;case 36295:return xh;case 36296:return Sh;case 35678:case 36198:case 36298:case 36306:case 35682:return Mh;case 35679:case 36299:case 36307:return bh;case 35680:case 36300:case 36308:case 36293:return Eh;case 36289:case 36303:case 36311:case 36292:return Th}}class wh{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=sh(t.type)}}class Ah{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yh(t.type)}}class Rh{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],i)}}}const ca=/(\w+)(\])?(\[|\.)?/g;function sr(n,e){n.seq.push(e),n.map[e.id]=e}function Ch(n,e,t){const i=n.name,a=i.length;for(ca.lastIndex=0;;){const s=ca.exec(i),r=ca.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===a){sr(t,l===void 0?new wh(o,n,e):new Ah(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Rh(o),sr(t,f)),t=f}}}class Fi{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);Ch(o,c,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&i.push(r)}return i}}function rr(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ih=37297;let Ph=0;function Dh(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const or=new Ve;function Lh(n){dt._getMatrix(or,dt.workingColorSpace,n);const e=`mat3( ${or.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case jr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lr(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Dh(n.getShaderSource(e),o)}else return s}function Nh(n,e){const t=Lh(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Uh={[Zr]:"Linear",[Kr]:"Reinhard",[Yr]:"Cineon",[La]:"ACESFilmic",[qr]:"AgX",[Xr]:"Neutral",[Wr]:"Custom"};function Fh(n,e){const t=Uh[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Di=new J;function Oh(){dt.getLuminanceCoefficients(Di);const n=Di.x.toFixed(4),e=Di.y.toFixed(4),t=Di.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bh(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_i).join(`
`)}function kh(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Gh(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(e,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function _i(n){return n!==""}function cr(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dr(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Hh=/^[ \t]*#include +<([\w\d./]+)>/gm;function ya(n){return n.replace(Hh,Vh)}const zh=new Map;function Vh(n,e){let t=Fe[e];if(t===void 0){const i=zh.get(e);if(i!==void 0)t=Fe[i],Ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ya(t)}const Wh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fr(n){return n.replace(Wh,Xh)}function Xh(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function ur(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const qh={[Ni]:"SHADOWMAP_TYPE_PCF",[vi]:"SHADOWMAP_TYPE_VSM"};function Yh(n){return qh[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kh={[yi]:"ENVMAP_TYPE_CUBE",[si]:"ENVMAP_TYPE_CUBE",[Xi]:"ENVMAP_TYPE_CUBE_UV"};function Zh(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Kh[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const jh={[si]:"ENVMAP_MODE_REFRACTION"};function $h(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jh[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Qh={[Kl]:"ENVMAP_BLENDING_MULTIPLY",[Yl]:"ENVMAP_BLENDING_MIX",[ql]:"ENVMAP_BLENDING_ADD"};function Jh(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Qh[n.combine]||"ENVMAP_BLENDING_NONE"}function ep(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function tp(n,e,t,i){const a=n.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=Yh(t),l=Zh(t),u=$h(t),f=Jh(t),d=ep(t),p=Bh(t),h=kh(s),b=a.createProgram();let v,m,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(_i).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(_i).join(`
`),m.length>0&&(m+=`
`)):(v=[ur(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_i).join(`
`),m=[ur(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hn?"#define TONE_MAPPING":"",t.toneMapping!==hn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==hn?Fh("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Nh("linearToOutputTexel",t.outputColorSpace),Oh(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_i).join(`
`)),r=ya(r),r=cr(r,t),r=dr(r,t),o=ya(o),o=cr(o,t),o=dr(o,t),r=fr(r),o=fr(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Hs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=E+v+r,w=E+m+o,R=rr(a,a.VERTEX_SHADER,y),T=rr(a,a.FRAGMENT_SHADER,w);a.attachShader(b,R),a.attachShader(b,T),t.index0AttributeName!==void 0?a.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(b,0,"position"),a.linkProgram(b);function P(I){if(n.debug.checkShaderErrors){const O=a.getProgramInfoLog(b)||"",W=a.getShaderInfoLog(R)||"",V=a.getShaderInfoLog(T)||"",N=O.trim(),B=W.trim(),H=V.trim();let j=!0,le=!0;if(a.getProgramParameter(b,a.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,b,R,T);else{const fe=lr(a,R,"vertex"),Se=lr(a,T,"fragment");ot("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(b,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+fe+`
`+Se)}else N!==""?Ze("WebGLProgram: Program Info Log:",N):(B===""||H==="")&&(le=!1);le&&(I.diagnostics={runnable:j,programLog:N,vertexShader:{log:B,prefix:v},fragmentShader:{log:H,prefix:m}})}a.deleteShader(R),a.deleteShader(T),x=new Fi(a,b),A=Gh(a,b)}let x;this.getUniforms=function(){return x===void 0&&P(this),x};let A;this.getAttributes=function(){return A===void 0&&P(this),A};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=a.getProgramParameter(b,Ih)),F},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ph++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=R,this.fragmentShader=T,this}let np=0;class ip{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ap(e),t.set(e,i)),i}}class ap{constructor(e){this.id=np++,this.code=e,this.usedTimes=0}}function sp(n){return n===ai||n===va||n===_a}function rp(n,e,t,i,a,s){const r=new Vl,o=new ip,c=new Set,l=[],u=new Map,f=i.logarithmicDepthBuffer;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return c.add(x),x===0?"uv":`uv${x}`}function b(x,A,F,I,O,W){const V=I.fog,N=O.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=e.get(x.envMap||B,H),le=j&&j.mapping===Xi?j.image.height:null,fe=p[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const Se=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Re=Se!==void 0?Se.length:0;let Ke=0;N.morphAttributes.position!==void 0&&(Ke=1),N.morphAttributes.normal!==void 0&&(Ke=2),N.morphAttributes.color!==void 0&&(Ke=3);let it,Be,Z,pe;if(fe){const Le=fn[fe];it=Le.vertexShader,Be=Le.fragmentShader}else it=x.vertexShader,Be=x.fragmentShader,o.update(x),Z=o.getVertexShaderID(x),pe=o.getFragmentShaderID(x);const ae=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),De=O.isInstancedMesh===!0,Ie=O.isBatchedMesh===!0,ft=!!x.map,He=!!x.matcap,$e=!!j,lt=!!x.aoMap,Ge=!!x.lightMap,Mt=!!x.bumpMap,ut=!!x.normalMap,Ot=!!x.displacementMap,D=!!x.emissiveMap,bt=!!x.metalnessMap,ze=!!x.roughnessMap,at=x.anisotropy>0,ce=x.clearcoat>0,pt=x.dispersion>0,S=x.iridescence>0,g=x.sheen>0,U=x.transmission>0,Y=at&&!!x.anisotropyMap,Q=ce&&!!x.clearcoatMap,te=ce&&!!x.clearcoatNormalMap,oe=ce&&!!x.clearcoatRoughnessMap,X=S&&!!x.iridescenceMap,K=S&&!!x.iridescenceThicknessMap,me=g&&!!x.sheenColorMap,_e=g&&!!x.sheenRoughnessMap,se=!!x.specularMap,ne=!!x.specularColorMap,Pe=!!x.specularIntensityMap,Ue=U&&!!x.transmissionMap,Ye=U&&!!x.thicknessMap,C=!!x.gradientMap,ie=!!x.alphaMap,q=x.alphaTest>0,ge=!!x.alphaHash,re=!!x.extensions;let $=hn;x.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&($=n.toneMapping);const Te={shaderID:fe,shaderType:x.type,shaderName:x.name,vertexShader:it,fragmentShader:Be,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&O._colorsTexture!==null,instancing:De,instancingColor:De&&O.instanceColor!==null,instancingMorph:De&&O.morphTexture!==null,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ft,matcap:He,envMap:$e,envMapMode:$e&&j.mapping,envMapCubeUVHeight:le,aoMap:lt,lightMap:Ge,bumpMap:Mt,normalMap:ut,displacementMap:Ot,emissiveMap:D,normalMapObjectSpace:ut&&x.normalMapType===kl,normalMapTangentSpace:ut&&x.normalMapType===ks,packedNormalMap:ut&&x.normalMapType===ks&&sp(x.normalMap.format),metalnessMap:bt,roughnessMap:ze,anisotropy:at,anisotropyMap:Y,clearcoat:ce,clearcoatMap:Q,clearcoatNormalMap:te,clearcoatRoughnessMap:oe,dispersion:pt,iridescence:S,iridescenceMap:X,iridescenceThicknessMap:K,sheen:g,sheenColorMap:me,sheenRoughnessMap:_e,specularMap:se,specularColorMap:ne,specularIntensityMap:Pe,transmission:U,transmissionMap:Ue,thicknessMap:Ye,gradientMap:C,opaque:x.transparent===!1&&x.blending===Ui&&x.alphaToCoverage===!1,alphaMap:ie,alphaTest:q,alphaHash:ge,combine:x.combine,mapUv:ft&&h(x.map.channel),aoMapUv:lt&&h(x.aoMap.channel),lightMapUv:Ge&&h(x.lightMap.channel),bumpMapUv:Mt&&h(x.bumpMap.channel),normalMapUv:ut&&h(x.normalMap.channel),displacementMapUv:Ot&&h(x.displacementMap.channel),emissiveMapUv:D&&h(x.emissiveMap.channel),metalnessMapUv:bt&&h(x.metalnessMap.channel),roughnessMapUv:ze&&h(x.roughnessMap.channel),anisotropyMapUv:Y&&h(x.anisotropyMap.channel),clearcoatMapUv:Q&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:te&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&h(x.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:_e&&h(x.sheenRoughnessMap.channel),specularMapUv:se&&h(x.specularMap.channel),specularColorMapUv:ne&&h(x.specularColorMap.channel),specularIntensityMapUv:Pe&&h(x.specularIntensityMap.channel),transmissionMapUv:Ue&&h(x.transmissionMap.channel),thicknessMapUv:Ye&&h(x.thicknessMap.channel),alphaMapUv:ie&&h(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ut||at),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(ft||ie),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ce,skinning:O.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Ke,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:$,decodeVideoTexture:ft&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===rt,decodeVideoTextureEmissive:D&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xt,flipSided:x.side===Gt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:re&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&x.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function v(x){const A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(const F in x.defines)A.push(F),A.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(A,x),E(A,x),A.push(n.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function E(x,A){r.disableAll(),A.instancing&&r.enable(0),A.instancingColor&&r.enable(1),A.instancingMorph&&r.enable(2),A.matcap&&r.enable(3),A.envMap&&r.enable(4),A.normalMapObjectSpace&&r.enable(5),A.normalMapTangentSpace&&r.enable(6),A.clearcoat&&r.enable(7),A.iridescence&&r.enable(8),A.alphaTest&&r.enable(9),A.vertexColors&&r.enable(10),A.vertexAlphas&&r.enable(11),A.vertexUv1s&&r.enable(12),A.vertexUv2s&&r.enable(13),A.vertexUv3s&&r.enable(14),A.vertexTangents&&r.enable(15),A.anisotropy&&r.enable(16),A.alphaHash&&r.enable(17),A.batching&&r.enable(18),A.dispersion&&r.enable(19),A.batchingColor&&r.enable(20),A.gradientMap&&r.enable(21),A.packedNormalMap&&r.enable(22),A.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),A.fog&&r.enable(0),A.useFog&&r.enable(1),A.flatShading&&r.enable(2),A.logarithmicDepthBuffer&&r.enable(3),A.reversedDepthBuffer&&r.enable(4),A.skinning&&r.enable(5),A.morphTargets&&r.enable(6),A.morphNormals&&r.enable(7),A.morphColors&&r.enable(8),A.premultipliedAlpha&&r.enable(9),A.shadowMapEnabled&&r.enable(10),A.doubleSided&&r.enable(11),A.flipSided&&r.enable(12),A.useDepthPacking&&r.enable(13),A.dithering&&r.enable(14),A.transmission&&r.enable(15),A.sheen&&r.enable(16),A.opaque&&r.enable(17),A.pointsUvs&&r.enable(18),A.decodeVideoTexture&&r.enable(19),A.decodeVideoTextureEmissive&&r.enable(20),A.alphaToCoverage&&r.enable(21),A.numLightProbeGrids>0&&r.enable(22),x.push(r.mask)}function y(x){const A=p[x.type];let F;if(A){const I=fn[A];F=Bl.clone(I.uniforms)}else F=x.uniforms;return F}function w(x,A){let F=u.get(A);return F!==void 0?++F.usedTimes:(F=new tp(n,A,x,a),l.push(F),u.set(A,F)),F}function R(x){if(--x.usedTimes===0){const A=l.indexOf(x);l[A]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function P(){o.dispose()}return{getParameters:b,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:R,releaseShaderCache:T,programs:l,dispose:P}}function op(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,c){n.get(r)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function lp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hr(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pr(){const n=[];let e=0;const t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,h,b,v,m){let E=n[e];return E===void 0?(E={id:d.id,object:d,geometry:p,material:h,materialVariant:r(d),groupOrder:b,renderOrder:d.renderOrder,z:v,group:m},n[e]=E):(E.id=d.id,E.object=d,E.geometry=p,E.material=h,E.materialVariant=r(d),E.groupOrder=b,E.renderOrder=d.renderOrder,E.z=v,E.group=m),e++,E}function c(d,p,h,b,v,m){const E=o(d,p,h,b,v,m);h.transmission>0?i.push(E):h.transparent===!0?a.push(E):t.push(E)}function l(d,p,h,b,v,m){const E=o(d,p,h,b,v,m);h.transmission>0?i.unshift(E):h.transparent===!0?a.unshift(E):t.unshift(E)}function u(d,p){t.length>1&&t.sort(d||lp),i.length>1&&i.sort(p||hr),a.length>1&&a.sort(p||hr)}function f(){for(let d=e,p=n.length;d<p;d++){const h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:c,unshift:l,finish:f,sort:u}}function cp(){let n=new WeakMap;function e(i,a){const s=n.get(i);let r;return s===void 0?(r=new pr,n.set(i,[r])):a>=s.length?(r=new pr,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function dp(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new Ee};break;case"SpotLight":t={position:new J,direction:new J,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function fp(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let up=0;function hp(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pp(n){const e=new dp,t=fp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new J);const a=new J,s=new Nt,r=new Nt;function o(l){let u=0,f=0,d=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,h=0,b=0,v=0,m=0,E=0,y=0,w=0,R=0,T=0,P=0;l.sort(hp);for(let A=0,F=l.length;A<F;A++){const I=l[A],O=I.color,W=I.intensity,V=I.distance;let N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ai?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=O.r*W,f+=O.g*W,d+=O.b*W;else if(I.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(I.sh.coefficients[B],W);P++}else if(I.isDirectionalLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const H=I.shadow,j=t.get(I);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=I.shadow.matrix,E++}i.directional[p]=B,p++}else if(I.isSpotLight){const B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(O).multiplyScalar(W),B.distance=V,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,i.spot[b]=B;const H=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,H.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[b]=H.matrix,I.castShadow){const j=t.get(I);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.spotShadow[b]=j,i.spotShadowMap[b]=N,w++}b++}else if(I.isRectAreaLight){const B=e.get(I);B.color.copy(O).multiplyScalar(W),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),i.rectArea[v]=B,v++}else if(I.isPointLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){const H=I.shadow,j=t.get(I);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,i.pointShadow[h]=j,i.pointShadowMap[h]=N,i.pointShadowMatrix[h]=I.shadow.matrix,y++}i.point[h]=B,h++}else if(I.isHemisphereLight){const B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(W),B.groundColor.copy(I.groundColor).multiplyScalar(W),i.hemi[m]=B,m++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const x=i.hash;(x.directionalLength!==p||x.pointLength!==h||x.spotLength!==b||x.rectAreaLength!==v||x.hemiLength!==m||x.numDirectionalShadows!==E||x.numPointShadows!==y||x.numSpotShadows!==w||x.numSpotMaps!==R||x.numLightProbes!==P)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=v,i.point.length=h,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=w+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,x.directionalLength=p,x.pointLength=h,x.spotLength=b,x.rectAreaLength=v,x.hemiLength=m,x.numDirectionalShadows=E,x.numPointShadows=y,x.numSpotShadows=w,x.numSpotMaps=R,x.numLightProbes=P,i.version=up++)}function c(l,u){let f=0,d=0,p=0,h=0,b=0;const v=u.matrixWorldInverse;for(let m=0,E=l.length;m<E;m++){const y=l[m];if(y.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(v),f++}else if(y.isSpotLight){const w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(v),w.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(v),p++}else if(y.isRectAreaLight){const w=i.rectArea[h];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(v),r.identity(),s.copy(y.matrixWorld),s.premultiply(v),r.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),h++}else if(y.isPointLight){const w=i.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(v),d++}else if(y.isHemisphereLight){const w=i.hemi[b];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(v),b++}}}return{setup:o,setupView:c,state:i}}function mr(n){const e=new pp(n),t=[],i=[],a=[];function s(d){f.camera=d,t.length=0,i.length=0,a.length=0}function r(d){t.push(d)}function o(d){i.push(d)}function c(d){a.push(d)}function l(){e.setup(t)}function u(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o,pushLightProbeGrid:c}}function mp(n){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new mr(n),e.set(a,[o])):s>=r.length?(o=new mr(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const gp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vp=`uniform sampler2D shadow_pass;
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
}`,_p=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],xp=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],gr=new Nt,pi=new J,da=new J;function Sp(n,e,t){let i=new Ir;const a=new je,s=new je,r=new St,o=new vl,c=new _l,l={},u=t.maxTextureSize,f={[qt]:Gt,[Gt]:qt,[Xt]:Xt},d=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:gp,fragmentShader:vp}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const h=new ci;h.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new qe(h,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ni;let m=this.type;this.render=function(T,P,x){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===xl&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ni);const A=n.getRenderTarget(),F=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Mn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const W=m!==this.type;W&&P.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(N=>N.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,N=T.length;V<N;V++){const B=T[V],H=B.shadow;if(H===void 0){Ze("WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const j=H.getFrameExtents();a.multiply(j),s.copy(H.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/j.x),a.x=s.x*j.x,H.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/j.y),a.y=s.y*j.y,H.mapSize.y=s.y));const le=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=le,H.map===null||W===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===vi){if(B.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new an(a.x,a.y,{format:ai,type:Nn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),H.map.texture.name=B.name+".shadowMap",H.map.depthTexture=new ni(a.x,a.y,Dn),H.map.depthTexture.name=B.name+".shadowMapDepth",H.map.depthTexture.format=ii,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn}else B.isPointLight?(H.map=new oo(a.x),H.map.depthTexture=new Sl(a.x,Wn)):(H.map=new an(a.x,a.y),H.map.depthTexture=new ni(a.x,a.y,Wn)),H.map.depthTexture.name=B.name+".shadowMap",H.map.depthTexture.format=ii,this.type===Ni?(H.map.depthTexture.compareFunction=le?Pa:Da,H.map.depthTexture.minFilter=Ct,H.map.depthTexture.magFilter=Ct):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn);H.camera.updateProjectionMatrix()}const fe=H.map.isWebGLCubeRenderTarget?6:1;for(let Se=0;Se<fe;Se++){if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(H.map),n.clear());const Re=H.getViewport(Se);r.set(s.x*Re.x,s.y*Re.y,s.x*Re.z,s.y*Re.w),O.viewport(r)}if(B.isPointLight){const Re=H.camera,Ke=H.matrix,it=B.distance||Re.far;it!==Re.far&&(Re.far=it,Re.updateProjectionMatrix()),pi.setFromMatrixPosition(B.matrixWorld),Re.position.copy(pi),da.copy(Re.position),da.add(_p[Se]),Re.up.copy(xp[Se]),Re.lookAt(da),Re.updateMatrixWorld(),Ke.makeTranslation(-pi.x,-pi.y,-pi.z),gr.multiplyMatrices(Re.projectionMatrix,Re.matrixWorldInverse),H._frustum.setFromProjectionMatrix(gr,Re.coordinateSystem,Re.reversedDepth)}else H.updateMatrices(B);i=H.getFrustum(),w(P,x,H.camera,B,this.type)}H.isPointLightShadow!==!0&&this.type===vi&&E(H,x),H.needsUpdate=!1}m=this.type,v.needsUpdate=!1,n.setRenderTarget(A,F,I)};function E(T,P){const x=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new an(a.x,a.y,{format:ai,type:Nn})),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(P,null,x,d,b,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(P,null,x,p,b,null)}function y(T,P,x,A){let F=null;const I=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)F=I;else if(F=x.isPointLight===!0?c:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const O=F.uuid,W=P.uuid;let V=l[O];V===void 0&&(V={},l[O]=V);let N=V[W];N===void 0&&(N=F.clone(),V[W]=N,P.addEventListener("dispose",R)),F=N}if(F.visible=P.visible,F.wireframe=P.wireframe,A===vi?F.side=P.shadowSide!==null?P.shadowSide:P.side:F.side=P.shadowSide!==null?P.shadowSide:f[P.side],F.alphaMap=P.alphaMap,F.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,F.map=P.map,F.clipShadows=P.clipShadows,F.clippingPlanes=P.clippingPlanes,F.clipIntersection=P.clipIntersection,F.displacementMap=P.displacementMap,F.displacementScale=P.displacementScale,F.displacementBias=P.displacementBias,F.wireframeLinewidth=P.wireframeLinewidth,F.linewidth=P.linewidth,x.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const O=n.properties.get(F);O.light=x}return F}function w(T,P,x,A,F){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===vi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);const W=e.update(T),V=T.material;if(Array.isArray(V)){const N=W.groups;for(let B=0,H=N.length;B<H;B++){const j=N[B],le=V[j.materialIndex];if(le&&le.visible){const fe=y(T,le,A,F);T.onBeforeShadow(n,T,P,x,W,fe,j),n.renderBufferDirect(x,null,W,fe,T,j),T.onAfterShadow(n,T,P,x,W,fe,j)}}}else if(V.visible){const N=y(T,V,A,F);T.onBeforeShadow(n,T,P,x,W,N,null),n.renderBufferDirect(x,null,W,N,T,null),T.onAfterShadow(n,T,P,x,W,N,null)}}const O=T.children;for(let W=0,V=O.length;W<V;W++)w(O[W],P,x,A,F)}function R(T){T.target.removeEventListener("dispose",R);for(const x in l){const A=l[x],F=T.target.uuid;F in A&&(A[F].dispose(),delete A[F])}}}function Mp(n,e){function t(){let C=!1;const ie=new St;let q=null;const ge=new St(0,0,0,0);return{setMask:function(re){q!==re&&!C&&(n.colorMask(re,re,re,re),q=re)},setLocked:function(re){C=re},setClear:function(re,$,Te,Le,gt){gt===!0&&(re*=Le,$*=Le,Te*=Le),ie.set(re,$,Te,Le),ge.equals(ie)===!1&&(n.clearColor(re,$,Te,Le),ge.copy(ie))},reset:function(){C=!1,q=null,ge.set(-1,0,0,0)}}}function i(){let C=!1,ie=!1,q=null,ge=null,re=null;return{setReversed:function($){if(ie!==$){const Te=e.get("EXT_clip_control");$?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),ie=$;const Le=re;re=null,this.setClear(Le)}},getReversed:function(){return ie},setTest:function($){$?ae(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function($){q!==$&&!C&&(n.depthMask($),q=$)},setFunc:function($){if(ie&&($=Zl[$]),ge!==$){switch($){case Nl:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case ss:n.depthFunc(n.LEQUAL);break;case Pl:n.depthFunc(n.EQUAL);break;case Il:n.depthFunc(n.GEQUAL);break;case Cl:n.depthFunc(n.GREATER);break;case Rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=$}},setLocked:function($){C=$},setClear:function($){re!==$&&(re=$,ie&&($=1-$),n.clearDepth($))},reset:function(){C=!1,q=null,ge=null,re=null,ie=!1}}}function a(){let C=!1,ie=null,q=null,ge=null,re=null,$=null,Te=null,Le=null,gt=null;return{setTest:function(Qe){C||(Qe?ae(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(Qe){ie!==Qe&&!C&&(n.stencilMask(Qe),ie=Qe)},setFunc:function(Qe,gn,on){(q!==Qe||ge!==gn||re!==on)&&(n.stencilFunc(Qe,gn,on),q=Qe,ge=gn,re=on)},setOp:function(Qe,gn,on){($!==Qe||Te!==gn||Le!==on)&&(n.stencilOp(Qe,gn,on),$=Qe,Te=gn,Le=on)},setLocked:function(Qe){C=Qe},setClear:function(Qe){gt!==Qe&&(n.clearStencil(Qe),gt=Qe)},reset:function(){C=!1,ie=null,q=null,ge=null,re=null,$=null,Te=null,Le=null,gt=null}}}const s=new t,r=new i,o=new a,c=new WeakMap,l=new WeakMap;let u={},f={},d={},p=new WeakMap,h=[],b=null,v=!1,m=null,E=null,y=null,w=null,R=null,T=null,P=null,x=new Ee(0,0,0),A=0,F=!1,I=null,O=null,W=null,V=null,N=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,j=0;const le=n.getParameter(n.VERSION);le.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(le)[1]),H=j>=1):le.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),H=j>=2);let fe=null,Se={};const Re=n.getParameter(n.SCISSOR_BOX),Ke=n.getParameter(n.VIEWPORT),it=new St().fromArray(Re),Be=new St().fromArray(Ke);function Z(C,ie,q,ge){const re=new Uint8Array(4),$=n.createTexture();n.bindTexture(C,$),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<q;Te++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(ie+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return $}const pe={};pe[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),r.setFunc(ss),Mt(!1),ut(Fs),ae(n.CULL_FACE),lt(Mn);function ae(C){u[C]!==!0&&(n.enable(C),u[C]=!0)}function Ce(C){u[C]!==!1&&(n.disable(C),u[C]=!1)}function De(C,ie){return d[C]!==ie?(n.bindFramebuffer(C,ie),d[C]=ie,C===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ie),C===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ie(C,ie){let q=h,ge=!1;if(C){q=p.get(ie),q===void 0&&(q=[],p.set(ie,q));const re=C.textures;if(q.length!==re.length||q[0]!==n.COLOR_ATTACHMENT0){for(let $=0,Te=re.length;$<Te;$++)q[$]=n.COLOR_ATTACHMENT0+$;q.length=re.length,ge=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,ge=!0);ge&&n.drawBuffers(q)}function ft(C){return b!==C?(n.useProgram(C),b=C,!0):!1}const He={[ui]:n.FUNC_ADD,[Ko]:n.FUNC_SUBTRACT,[Yo]:n.FUNC_REVERSE_SUBTRACT};He[jl]=n.MIN,He[$l]=n.MAX;const $e={[cl]:n.ZERO,[ll]:n.ONE,[ol]:n.SRC_COLOR,[rl]:n.SRC_ALPHA,[sl]:n.SRC_ALPHA_SATURATE,[al]:n.DST_COLOR,[il]:n.DST_ALPHA,[nl]:n.ONE_MINUS_SRC_COLOR,[tl]:n.ONE_MINUS_SRC_ALPHA,[el]:n.ONE_MINUS_DST_COLOR,[Jo]:n.ONE_MINUS_DST_ALPHA,[Qo]:n.CONSTANT_COLOR,[$o]:n.ONE_MINUS_CONSTANT_COLOR,[jo]:n.CONSTANT_ALPHA,[Zo]:n.ONE_MINUS_CONSTANT_ALPHA};function lt(C,ie,q,ge,re,$,Te,Le,gt,Qe){if(C===Mn){v===!0&&(Ce(n.BLEND),v=!1);return}if(v===!1&&(ae(n.BLEND),v=!0),C!==Ol){if(C!==m||Qe!==F){if((E!==ui||R!==ui)&&(n.blendEquation(n.FUNC_ADD),E=ui,R=ui),Qe)switch(C){case Ui:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xa:n.blendFunc(n.ONE,n.ONE);break;case Bs:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Os:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ot("WebGLState: Invalid blending: ",C);break}else switch(C){case Ui:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bs:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Os:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",C);break}y=null,w=null,T=null,P=null,x.set(0,0,0),A=0,m=C,F=Qe}return}re=re||ie,$=$||q,Te=Te||ge,(ie!==E||re!==R)&&(n.blendEquationSeparate(He[ie],He[re]),E=ie,R=re),(q!==y||ge!==w||$!==T||Te!==P)&&(n.blendFuncSeparate($e[q],$e[ge],$e[$],$e[Te]),y=q,w=ge,T=$,P=Te),(Le.equals(x)===!1||gt!==A)&&(n.blendColor(Le.r,Le.g,Le.b,gt),x.copy(Le),A=gt),m=C,F=!1}function Ge(C,ie){C.side===Xt?Ce(n.CULL_FACE):ae(n.CULL_FACE);let q=C.side===Gt;ie&&(q=!q),Mt(q),C.blending===Ui&&C.transparent===!1?lt(Mn):lt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),s.setMask(C.colorWrite);const ge=C.stencilWrite;o.setTest(ge),ge&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),D(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(C){I!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),I=C)}function ut(C){C!==Ul?(ae(n.CULL_FACE),C!==O&&(C===Fs?n.cullFace(n.BACK):C===Fl?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),O=C}function Ot(C){C!==W&&(H&&n.lineWidth(C),W=C)}function D(C,ie,q){C?(ae(n.POLYGON_OFFSET_FILL),(V!==ie||N!==q)&&(V=ie,N=q,r.getReversed()&&(ie=-ie),n.polygonOffset(ie,q))):Ce(n.POLYGON_OFFSET_FILL)}function bt(C){C?ae(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function ze(C){C===void 0&&(C=n.TEXTURE0+B-1),fe!==C&&(n.activeTexture(C),fe=C)}function at(C,ie,q){q===void 0&&(fe===null?q=n.TEXTURE0+B-1:q=fe);let ge=Se[q];ge===void 0&&(ge={type:void 0,texture:void 0},Se[q]=ge),(ge.type!==C||ge.texture!==ie)&&(fe!==q&&(n.activeTexture(q),fe=q),n.bindTexture(C,ie||pe[C]),ge.type=C,ge.texture=ie)}function ce(){const C=Se[fe];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function pt(){try{n.compressedTexImage2D(...arguments)}catch(C){ot("WebGLState:",C)}}function S(){try{n.compressedTexImage3D(...arguments)}catch(C){ot("WebGLState:",C)}}function g(){try{n.texSubImage2D(...arguments)}catch(C){ot("WebGLState:",C)}}function U(){try{n.texSubImage3D(...arguments)}catch(C){ot("WebGLState:",C)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(C){ot("WebGLState:",C)}}function Q(){try{n.compressedTexSubImage3D(...arguments)}catch(C){ot("WebGLState:",C)}}function te(){try{n.texStorage2D(...arguments)}catch(C){ot("WebGLState:",C)}}function oe(){try{n.texStorage3D(...arguments)}catch(C){ot("WebGLState:",C)}}function X(){try{n.texImage2D(...arguments)}catch(C){ot("WebGLState:",C)}}function K(){try{n.texImage3D(...arguments)}catch(C){ot("WebGLState:",C)}}function me(C){return f[C]!==void 0?f[C]:n.getParameter(C)}function _e(C,ie){f[C]!==ie&&(n.pixelStorei(C,ie),f[C]=ie)}function se(C){it.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),it.copy(C))}function ne(C){Be.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),Be.copy(C))}function Pe(C,ie){let q=l.get(ie);q===void 0&&(q=new WeakMap,l.set(ie,q));let ge=q.get(C);ge===void 0&&(ge=n.getUniformBlockIndex(ie,C.name),q.set(C,ge))}function Ue(C,ie){const ge=l.get(ie).get(C);c.get(ie)!==ge&&(n.uniformBlockBinding(ie,ge,C.__bindingPointIndex),c.set(ie,ge))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},fe=null,Se={},d={},p=new WeakMap,h=[],b=null,v=!1,m=null,E=null,y=null,w=null,R=null,T=null,P=null,x=new Ee(0,0,0),A=0,F=!1,I=null,O=null,W=null,V=null,N=null,it.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ae,disable:Ce,bindFramebuffer:De,drawBuffers:Ie,useProgram:ft,setBlending:lt,setMaterial:Ge,setFlipSided:Mt,setCullFace:ut,setLineWidth:Ot,setPolygonOffset:D,setScissorTest:bt,activeTexture:ze,bindTexture:at,unbindTexture:ce,compressedTexImage2D:pt,compressedTexImage3D:S,texImage2D:X,texImage3D:K,pixelStorei:_e,getParameter:me,updateUBOMapping:Pe,uniformBlockBinding:Ue,texStorage2D:te,texStorage3D:oe,texSubImage2D:g,texSubImage3D:U,compressedTexSubImage2D:Y,compressedTexSubImage3D:Q,scissor:se,viewport:ne,reset:Ye}}function bp(n,e,t,i,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,u=new WeakMap,f=new Set;let d;const p=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(S,g){return h?new OffscreenCanvas(S,g):Xl("canvas")}function v(S,g,U){let Y=1;const Q=pt(S);if((Q.width>U||Q.height>U)&&(Y=U/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const te=Math.floor(Y*Q.width),oe=Math.floor(Y*Q.height);d===void 0&&(d=b(te,oe));const X=g?b(te,oe):d;return X.width=te,X.height=oe,X.getContext("2d").drawImage(S,0,0,te,oe),Ze("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+te+"x"+oe+")."),X}else return"data"in S&&Ze("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),S;return S}function m(S){return S.generateMipmaps}function E(S){n.generateMipmap(S)}function y(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(S,g,U,Y,Q,te=!1){if(S!==null){if(n[S]!==void 0)return n[S];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let oe;Y&&(oe=e.get("EXT_texture_norm16"),oe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=g;if(g===n.RED&&(U===n.FLOAT&&(X=n.R32F),U===n.HALF_FLOAT&&(X=n.R16F),U===n.UNSIGNED_BYTE&&(X=n.R8),U===n.UNSIGNED_SHORT&&oe&&(X=oe.R16_EXT),U===n.SHORT&&oe&&(X=oe.R16_SNORM_EXT)),g===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.R8UI),U===n.UNSIGNED_SHORT&&(X=n.R16UI),U===n.UNSIGNED_INT&&(X=n.R32UI),U===n.BYTE&&(X=n.R8I),U===n.SHORT&&(X=n.R16I),U===n.INT&&(X=n.R32I)),g===n.RG&&(U===n.FLOAT&&(X=n.RG32F),U===n.HALF_FLOAT&&(X=n.RG16F),U===n.UNSIGNED_BYTE&&(X=n.RG8),U===n.UNSIGNED_SHORT&&oe&&(X=oe.RG16_EXT),U===n.SHORT&&oe&&(X=oe.RG16_SNORM_EXT)),g===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.RG8UI),U===n.UNSIGNED_SHORT&&(X=n.RG16UI),U===n.UNSIGNED_INT&&(X=n.RG32UI),U===n.BYTE&&(X=n.RG8I),U===n.SHORT&&(X=n.RG16I),U===n.INT&&(X=n.RG32I)),g===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.RGB8UI),U===n.UNSIGNED_SHORT&&(X=n.RGB16UI),U===n.UNSIGNED_INT&&(X=n.RGB32UI),U===n.BYTE&&(X=n.RGB8I),U===n.SHORT&&(X=n.RGB16I),U===n.INT&&(X=n.RGB32I)),g===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),U===n.UNSIGNED_INT&&(X=n.RGBA32UI),U===n.BYTE&&(X=n.RGBA8I),U===n.SHORT&&(X=n.RGBA16I),U===n.INT&&(X=n.RGBA32I)),g===n.RGB&&(U===n.UNSIGNED_SHORT&&oe&&(X=oe.RGB16_EXT),U===n.SHORT&&oe&&(X=oe.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),g===n.RGBA){const K=te?jr:dt.getTransfer(Q);U===n.FLOAT&&(X=n.RGBA32F),U===n.HALF_FLOAT&&(X=n.RGBA16F),U===n.UNSIGNED_BYTE&&(X=K===rt?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&oe&&(X=oe.RGBA16_EXT),U===n.SHORT&&oe&&(X=oe.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function R(S,g){let U;return S?g===null||g===Wn||g===Ti?U=n.DEPTH24_STENCIL8:g===Dn?U=n.DEPTH32F_STENCIL8:g===Gi&&(U=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Wn||g===Ti?U=n.DEPTH_COMPONENT24:g===Dn?U=n.DEPTH_COMPONENT32F:g===Gi&&(U=n.DEPTH_COMPONENT16),U}function T(S,g){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==xn&&S.minFilter!==Ct?Math.log2(Math.max(g.width,g.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?g.mipmaps.length:1}function P(S){const g=S.target;g.removeEventListener("dispose",P),A(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&f.delete(g)}function x(S){const g=S.target;g.removeEventListener("dispose",x),I(g)}function A(S){const g=i.get(S);if(g.__webglInit===void 0)return;const U=S.source,Y=p.get(U);if(Y){const Q=Y[g.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(S),Object.keys(Y).length===0&&p.delete(U)}i.remove(S)}function F(S){const g=i.get(S);n.deleteTexture(g.__webglTexture);const U=S.source,Y=p.get(U);delete Y[g.__cacheKey],r.memory.textures--}function I(S){const g=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(g.__webglFramebuffer[Y]))for(let Q=0;Q<g.__webglFramebuffer[Y].length;Q++)n.deleteFramebuffer(g.__webglFramebuffer[Y][Q]);else n.deleteFramebuffer(g.__webglFramebuffer[Y]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[Y])}else{if(Array.isArray(g.__webglFramebuffer))for(let Y=0;Y<g.__webglFramebuffer.length;Y++)n.deleteFramebuffer(g.__webglFramebuffer[Y]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Y=0;Y<g.__webglColorRenderbuffer.length;Y++)g.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[Y]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const U=S.textures;for(let Y=0,Q=U.length;Y<Q;Y++){const te=i.get(U[Y]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),r.memory.textures--),i.remove(U[Y])}i.remove(S)}let O=0;function W(){O=0}function V(){return O}function N(S){O=S}function B(){const S=O;return S>=a.maxTextures&&Ze("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+a.maxTextures),O+=1,S}function H(S){const g=[];return g.push(S.wrapS),g.push(S.wrapT),g.push(S.wrapR||0),g.push(S.magFilter),g.push(S.minFilter),g.push(S.anisotropy),g.push(S.internalFormat),g.push(S.format),g.push(S.type),g.push(S.generateMipmaps),g.push(S.premultiplyAlpha),g.push(S.flipY),g.push(S.unpackAlignment),g.push(S.colorSpace),g.join()}function j(S,g){const U=i.get(S);if(S.isVideoTexture&&at(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&U.__version!==S.version){const Y=S.image;if(Y===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(U,S,g);return}}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+g)}function le(S,g){const U=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){Ce(U,S,g);return}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+g)}function fe(S,g){const U=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){Ce(U,S,g);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+g)}function Se(S,g){const U=i.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&U.__version!==S.version){De(U,S,g);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+g)}const Re={[Xn]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[Dr]:n.MIRRORED_REPEAT},Ke={[xn]:n.NEAREST,[Lr]:n.NEAREST_MIPMAP_NEAREST,[gi]:n.NEAREST_MIPMAP_LINEAR,[Ct]:n.LINEAR,[Li]:n.LINEAR_MIPMAP_NEAREST,[tn]:n.LINEAR_MIPMAP_LINEAR},it={[ml]:n.NEVER,[pl]:n.ALWAYS,[hl]:n.LESS,[Da]:n.LEQUAL,[ul]:n.EQUAL,[Pa]:n.GEQUAL,[fl]:n.GREATER,[dl]:n.NOTEQUAL};function Be(S,g){if(g.type===Dn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===Ct||g.magFilter===Li||g.magFilter===gi||g.magFilter===tn||g.minFilter===Ct||g.minFilter===Li||g.minFilter===gi||g.minFilter===tn)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,Re[g.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,Re[g.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,Re[g.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,Ke[g.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,Ke[g.minFilter]),g.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,it[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===xn||g.minFilter!==gi&&g.minFilter!==tn||g.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,a.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Z(S,g){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,g.addEventListener("dispose",P));const Y=g.source;let Q=p.get(Y);Q===void 0&&(Q={},p.set(Y,Q));const te=H(g);if(te!==S.__cacheKey){Q[te]===void 0&&(Q[te]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,U=!0),Q[te].usedTimes++;const oe=Q[S.__cacheKey];oe!==void 0&&(Q[S.__cacheKey].usedTimes--,oe.usedTimes===0&&F(g)),S.__cacheKey=te,S.__webglTexture=Q[te].texture}return U}function pe(S,g,U){return Math.floor(Math.floor(S/U)/g)}function ae(S,g,U,Y){const te=S.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,g.width,g.height,U,Y,g.data);else{te.sort((_e,se)=>_e.start-se.start);let oe=0;for(let _e=1;_e<te.length;_e++){const se=te[oe],ne=te[_e],Pe=se.start+se.count,Ue=pe(ne.start,g.width,4),Ye=pe(se.start,g.width,4);ne.start<=Pe+1&&Ue===Ye&&pe(ne.start+ne.count-1,g.width,4)===Ue?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++oe,te[oe]=ne)}te.length=oe+1;const X=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,g.width);for(let _e=0,se=te.length;_e<se;_e++){const ne=te[_e],Pe=Math.floor(ne.start/4),Ue=Math.ceil(ne.count/4),Ye=Pe%g.width,C=Math.floor(Pe/g.width),ie=Ue,q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,C),t.texSubImage2D(n.TEXTURE_2D,0,Ye,C,ie,q,U,Y,g.data)}S.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,X),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Ce(S,g,U){let Y=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Y=n.TEXTURE_3D);const Q=Z(S,g),te=g.source;t.bindTexture(Y,S.__webglTexture,n.TEXTURE0+U);const oe=i.get(te);if(te.version!==oe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const q=dt.getPrimaries(dt.workingColorSpace),ge=g.colorSpace===Gn?null:dt.getPrimaries(g.colorSpace),re=g.colorSpace===Gn||q===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}t.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment);let K=v(g.image,!1,a.maxTextureSize);K=ce(g,K);const me=s.convert(g.format,g.colorSpace),_e=s.convert(g.type);let se=w(g.internalFormat,me,_e,g.normalized,g.colorSpace,g.isVideoTexture);Be(Y,g);let ne;const Pe=g.mipmaps,Ue=g.isVideoTexture!==!0,Ye=oe.__version===void 0||Q===!0,C=te.dataReady,ie=T(g,K);if(g.isDepthTexture)se=R(g.format===Jn,g.type),Ye&&(Ue?t.texStorage2D(n.TEXTURE_2D,1,se,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,se,K.width,K.height,0,me,_e,null));else if(g.isDataTexture)if(Pe.length>0){Ue&&Ye&&t.texStorage2D(n.TEXTURE_2D,ie,se,Pe[0].width,Pe[0].height);for(let q=0,ge=Pe.length;q<ge;q++)ne=Pe[q],Ue?C&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,me,_e,ne.data):t.texImage2D(n.TEXTURE_2D,q,se,ne.width,ne.height,0,me,_e,ne.data);g.generateMipmaps=!1}else Ue?(Ye&&t.texStorage2D(n.TEXTURE_2D,ie,se,K.width,K.height),C&&ae(g,K,me,_e)):t.texImage2D(n.TEXTURE_2D,0,se,K.width,K.height,0,me,_e,K.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Ue&&Ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ie,se,Pe[0].width,Pe[0].height,K.depth);for(let q=0,ge=Pe.length;q<ge;q++)if(ne=Pe[q],g.format!==_n)if(me!==null)if(Ue){if(C)if(g.layerUpdates.size>0){const re=Gs(ne.width,ne.height,g.format,g.type);for(const $ of g.layerUpdates){const Te=ne.data.subarray($*re/ne.data.BYTES_PER_ELEMENT,($+1)*re/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,$,ne.width,ne.height,1,me,Te)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ne.width,ne.height,K.depth,me,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,se,ne.width,ne.height,K.depth,0,ne.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?C&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ne.width,ne.height,K.depth,me,_e,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,se,ne.width,ne.height,K.depth,0,me,_e,ne.data)}else{Ue&&Ye&&t.texStorage2D(n.TEXTURE_2D,ie,se,Pe[0].width,Pe[0].height);for(let q=0,ge=Pe.length;q<ge;q++)ne=Pe[q],g.format!==_n?me!==null?Ue?C&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,me,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,q,se,ne.width,ne.height,0,ne.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?C&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,me,_e,ne.data):t.texImage2D(n.TEXTURE_2D,q,se,ne.width,ne.height,0,me,_e,ne.data)}else if(g.isDataArrayTexture)if(Ue){if(Ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ie,se,K.width,K.height,K.depth),C)if(g.layerUpdates.size>0){const q=Gs(K.width,K.height,g.format,g.type);for(const ge of g.layerUpdates){const re=K.data.subarray(ge*q/K.data.BYTES_PER_ELEMENT,(ge+1)*q/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,K.width,K.height,1,me,_e,re)}g.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,me,_e,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,K.width,K.height,K.depth,0,me,_e,K.data);else if(g.isData3DTexture)Ue?(Ye&&t.texStorage3D(n.TEXTURE_3D,ie,se,K.width,K.height,K.depth),C&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,me,_e,K.data)):t.texImage3D(n.TEXTURE_3D,0,se,K.width,K.height,K.depth,0,me,_e,K.data);else if(g.isFramebufferTexture){if(Ye)if(Ue)t.texStorage2D(n.TEXTURE_2D,ie,se,K.width,K.height);else{let q=K.width,ge=K.height;for(let re=0;re<ie;re++)t.texImage2D(n.TEXTURE_2D,re,se,q,ge,0,me,_e,null),q>>=1,ge>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in n){const q=n.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),K.parentNode!==q){q.appendChild(K),f.add(g),q.onpaint=Le=>{const gt=Le.changedElements;for(const Qe of f)gt.includes(Qe.image)&&(Qe.needsUpdate=!0)},q.requestPaint();return}const ge=0,re=n.RGBA,$=n.RGBA,Te=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,ge,re,$,Te,K),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Ue&&Ye){const q=pt(Pe[0]);t.texStorage2D(n.TEXTURE_2D,ie,se,q.width,q.height)}for(let q=0,ge=Pe.length;q<ge;q++)ne=Pe[q],Ue?C&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,me,_e,ne):t.texImage2D(n.TEXTURE_2D,q,se,me,_e,ne);g.generateMipmaps=!1}else if(Ue){if(Ye){const q=pt(K);t.texStorage2D(n.TEXTURE_2D,ie,se,q.width,q.height)}C&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,_e,K)}else t.texImage2D(n.TEXTURE_2D,0,se,me,_e,K);m(g)&&E(Y),oe.__version=te.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function De(S,g,U){if(g.image.length!==6)return;const Y=Z(S,g),Q=g.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+U);const te=i.get(Q);if(Q.version!==te.__version||Y===!0){t.activeTexture(n.TEXTURE0+U);const oe=dt.getPrimaries(dt.workingColorSpace),X=g.colorSpace===Gn?null:dt.getPrimaries(g.colorSpace),K=g.colorSpace===Gn||oe===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const me=g.isCompressedTexture||g.image[0].isCompressedTexture,_e=g.image[0]&&g.image[0].isDataTexture,se=[];for(let $=0;$<6;$++)!me&&!_e?se[$]=v(g.image[$],!0,a.maxCubemapSize):se[$]=_e?g.image[$].image:g.image[$],se[$]=ce(g,se[$]);const ne=se[0],Pe=s.convert(g.format,g.colorSpace),Ue=s.convert(g.type),Ye=w(g.internalFormat,Pe,Ue,g.normalized,g.colorSpace),C=g.isVideoTexture!==!0,ie=te.__version===void 0||Y===!0,q=Q.dataReady;let ge=T(g,ne);Be(n.TEXTURE_CUBE_MAP,g);let re;if(me){C&&ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ye,ne.width,ne.height);for(let $=0;$<6;$++){re=se[$].mipmaps;for(let Te=0;Te<re.length;Te++){const Le=re[Te];g.format!==_n?Pe!==null?C?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te,0,0,Le.width,Le.height,Pe,Le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te,Ye,Le.width,Le.height,0,Le.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te,0,0,Le.width,Le.height,Pe,Ue,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te,Ye,Le.width,Le.height,0,Pe,Ue,Le.data)}}}else{if(re=g.mipmaps,C&&ie){re.length>0&&ge++;const $=pt(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ye,$.width,$.height)}for(let $=0;$<6;$++)if(_e){C?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,se[$].width,se[$].height,Pe,Ue,se[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,se[$].width,se[$].height,0,Pe,Ue,se[$].data);for(let Te=0;Te<re.length;Te++){const gt=re[Te].image[$].image;C?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te+1,0,0,gt.width,gt.height,Pe,Ue,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te+1,Ye,gt.width,gt.height,0,Pe,Ue,gt.data)}}else{C?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Pe,Ue,se[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,Pe,Ue,se[$]);for(let Te=0;Te<re.length;Te++){const Le=re[Te];C?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te+1,0,0,Pe,Ue,Le.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te+1,Ye,Pe,Ue,Le.image[$])}}}m(g)&&E(n.TEXTURE_CUBE_MAP),te.__version=Q.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function Ie(S,g,U,Y,Q,te){const oe=s.convert(U.format,U.colorSpace),X=s.convert(U.type),K=w(U.internalFormat,oe,X,U.normalized,U.colorSpace),me=i.get(g),_e=i.get(U);if(_e.__renderTarget=g,!me.__hasExternalTextures){const se=Math.max(1,g.width>>te),ne=Math.max(1,g.height>>te);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,te,K,se,ne,g.depth,0,oe,X,null):t.texImage2D(Q,te,K,se,ne,0,oe,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),ze(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,_e.__webglTexture,0,bt(g)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,_e.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(S,g,U){if(n.bindRenderbuffer(n.RENDERBUFFER,S),g.depthBuffer){const Y=g.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,te=R(g.stencilBuffer,Q),oe=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ze(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt(g),te,g.width,g.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt(g),te,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,te,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,S)}else{const Y=g.textures;for(let Q=0;Q<Y.length;Q++){const te=Y[Q],oe=s.convert(te.format,te.colorSpace),X=s.convert(te.type),K=w(te.internalFormat,oe,X,te.normalized,te.colorSpace);ze(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt(g),K,g.width,g.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt(g),K,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,K,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(S,g,U){const Y=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(g.depthTexture);if(Q.__renderTarget=g,(!Q.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Y){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,g.depthTexture.addEventListener("dispose",P)),Q.__webglTexture===void 0){Q.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Be(n.TEXTURE_CUBE_MAP,g.depthTexture);const me=s.convert(g.depthTexture.format),_e=s.convert(g.depthTexture.type);let se;g.depthTexture.format===ii?se=n.DEPTH_COMPONENT24:g.depthTexture.format===Jn&&(se=n.DEPTH24_STENCIL8);for(let ne=0;ne<6;ne++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,se,g.width,g.height,0,me,_e,null)}}else j(g.depthTexture,0);const te=Q.__webglTexture,oe=bt(g),X=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,K=g.depthTexture.format===Jn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(g.depthTexture.format===ii)ze(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,X,te,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,K,X,te,0);else if(g.depthTexture.format===Jn)ze(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,X,te,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,K,X,te,0);else throw new Error("Unknown depthTexture format")}function $e(S){const g=i.get(S),U=S.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==S.depthTexture){const Y=S.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Y){const Q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),g.__depthDisposeCallback=Q}g.__boundDepthTexture=Y}if(S.depthTexture&&!g.__autoAllocateDepthBuffer)if(U)for(let Y=0;Y<6;Y++)He(g.__webglFramebuffer[Y],S,Y);else{const Y=S.texture.mipmaps;Y&&Y.length>0?He(g.__webglFramebuffer[0],S,0):He(g.__webglFramebuffer,S,0)}else if(U){g.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[Y]),g.__webglDepthbuffer[Y]===void 0)g.__webglDepthbuffer[Y]=n.createRenderbuffer(),ft(g.__webglDepthbuffer[Y],S,!1);else{const Q=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=g.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,te)}}else{const Y=S.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),ft(g.__webglDepthbuffer,S,!1);else{const Q=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(S,g,U){const Y=i.get(S);g!==void 0&&Ie(Y.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&$e(S)}function Ge(S){const g=S.texture,U=i.get(S),Y=i.get(g);S.addEventListener("dispose",x);const Q=S.textures,te=S.isWebGLCubeRenderTarget===!0,oe=Q.length>1;if(oe||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=g.version,r.memory.textures++),te){U.__webglFramebuffer=[];for(let X=0;X<6;X++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[X]=[];for(let K=0;K<g.mipmaps.length;K++)U.__webglFramebuffer[X][K]=n.createFramebuffer()}else U.__webglFramebuffer[X]=n.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let X=0;X<g.mipmaps.length;X++)U.__webglFramebuffer[X]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(oe)for(let X=0,K=Q.length;X<K;X++){const me=i.get(Q[X]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),r.memory.textures++)}if(S.samples>0&&ze(S)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let X=0;X<Q.length;X++){const K=Q[X];U.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[X]);const me=s.convert(K.format,K.colorSpace),_e=s.convert(K.type),se=w(K.internalFormat,me,_e,K.normalized,K.colorSpace,S.isXRRenderTarget===!0),ne=bt(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,se,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,U.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(U.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Be(n.TEXTURE_CUBE_MAP,g);for(let X=0;X<6;X++)if(g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)Ie(U.__webglFramebuffer[X][K],S,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else Ie(U.__webglFramebuffer[X],S,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);m(g)&&E(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let X=0,K=Q.length;X<K;X++){const me=Q[X],_e=i.get(me);let se=n.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(se=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,_e.__webglTexture),Be(se,me),Ie(U.__webglFramebuffer,S,me,n.COLOR_ATTACHMENT0+X,se,0),m(me)&&E(se)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(X=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,Y.__webglTexture),Be(X,g),g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)Ie(U.__webglFramebuffer[K],S,g,n.COLOR_ATTACHMENT0,X,K);else Ie(U.__webglFramebuffer,S,g,n.COLOR_ATTACHMENT0,X,0);m(g)&&E(X),t.unbindTexture()}S.depthBuffer&&$e(S)}function Mt(S){const g=S.textures;for(let U=0,Y=g.length;U<Y;U++){const Q=g[U];if(m(Q)){const te=y(S),oe=i.get(Q).__webglTexture;t.bindTexture(te,oe),E(te),t.unbindTexture()}}}const ut=[],Ot=[];function D(S){if(S.samples>0){if(ze(S)===!1){const g=S.textures,U=S.width,Y=S.height;let Q=n.COLOR_BUFFER_BIT;const te=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(S),X=g.length>1;if(X)for(let me=0;me<g.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);const K=S.texture.mipmaps;K&&K.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let me=0;me<g.length;me++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[me]);const _e=i.get(g[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,U,Y,0,0,U,Y,Q,n.NEAREST),c===!0&&(ut.length=0,Ot.length=0,ut.push(n.COLOR_ATTACHMENT0+me),S.depthBuffer&&S.resolveDepthBuffer===!1&&(ut.push(te),Ot.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let me=0;me<g.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,oe.__webglColorRenderbuffer[me]);const _e=i.get(g[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){const g=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function bt(S){return Math.min(a.maxSamples,S.samples)}function ze(S){const g=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function at(S){const g=r.render.frame;u.get(S)!==g&&(u.set(S,g),S.update())}function ce(S,g){const U=S.colorSpace,Y=S.format,Q=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||U!==sn&&U!==Gn&&(dt.getTransfer(U)===rt?(Y!==_n||Q!==un)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",U)),g}function pt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=W,this.getTextureUnits=V,this.setTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=le,this.setTexture3D=fe,this.setTextureCube=Se,this.rebindTextures=lt,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ze,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ep(n,e){function t(i,a=Gn){let s;const r=dt.getTransfer(a);if(i===un)return n.UNSIGNED_BYTE;if(i===Or)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Br)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ml)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===El)return n.BYTE;if(i===Tl)return n.SHORT;if(i===Gi)return n.UNSIGNED_SHORT;if(i===Gr)return n.INT;if(i===Wn)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===yl)return n.ALPHA;if(i===wl)return n.RGB;if(i===_n)return n.RGBA;if(i===ii)return n.DEPTH_COMPONENT;if(i===Jn)return n.DEPTH_STENCIL;if(i===Al)return n.RED;if(i===Fr)return n.RED_INTEGER;if(i===ai)return n.RG;if(i===Ur)return n.RG_INTEGER;if(i===Nr)return n.RGBA_INTEGER;if(i===Qi||i===Ji||i===ea||i===ta)if(r===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Qi)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ji)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Qi)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ji)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rs||i===os||i===ls||i===cs)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===rs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===os)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ls)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cs)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ds||i===fs||i===us||i===hs||i===ps||i===va||i===ms)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ds||i===fs)return r===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===us)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===hs)return s.COMPRESSED_R11_EAC;if(i===ps)return s.COMPRESSED_SIGNED_R11_EAC;if(i===va)return s.COMPRESSED_RG11_EAC;if(i===ms)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gs||i===vs||i===_s||i===xs||i===Ss||i===Ms||i===bs||i===Es||i===Ts||i===ys||i===ws||i===As||i===Rs||i===Cs)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gs)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vs)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_s)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xs)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ss)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ms)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bs)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Es)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ts)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ys)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ws)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===As)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rs)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cs)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Is||i===Ps||i===Ds)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Is)return r===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ps)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ds)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ls||i===Ns||i===_a||i===Us)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ls)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ns)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_a)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Us)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ti?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Tp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yp=`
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

}`;class wp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new yt({vertexShader:Tp,fragmentShader:yp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ap extends Vo{constructor(e,t){super();const i=this;let a=null,s=1,r=null,o="local-floor",c=1,l=null,u=null,f=null,d=null,p=null,h=null;const b=typeof XRWebGLBinding<"u",v=new wp,m={},E=t.getContextAttributes();let y=null,w=null;const R=[],T=[],P=new je;let x=null;const A=new ei;A.viewport=new St;const F=new ei;F.viewport=new St;const I=[A,F],O=new Wo;let W=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=R[Z];return pe===void 0&&(pe=new $i,R[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=R[Z];return pe===void 0&&(pe=new $i,R[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=R[Z];return pe===void 0&&(pe=new $i,R[Z]=pe),pe.getHandSpace()};function N(Z){const pe=T.indexOf(Z.inputSource);if(pe===-1)return;const ae=R[pe];ae!==void 0&&(ae.update(Z.inputSource,Z.frame,l||r),ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){a.removeEventListener("select",N),a.removeEventListener("selectstart",N),a.removeEventListener("selectend",N),a.removeEventListener("squeeze",N),a.removeEventListener("squeezestart",N),a.removeEventListener("squeezeend",N),a.removeEventListener("end",B),a.removeEventListener("inputsourceschange",H);for(let Z=0;Z<R.length;Z++){const pe=T[Z];pe!==null&&(T[Z]=null,R[Z].disconnect(pe))}W=null,V=null,v.reset();for(const Z in m)delete m[Z];e.setRenderTarget(y),p=null,d=null,f=null,a=null,w=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(a,t)),f},this.getFrame=function(){return h},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(y=e.getRenderTarget(),a.addEventListener("select",N),a.addEventListener("selectstart",N),a.addEventListener("selectend",N),a.addEventListener("squeeze",N),a.addEventListener("squeezestart",N),a.addEventListener("squeezeend",N),a.addEventListener("end",B),a.addEventListener("inputsourceschange",H),E.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(P),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ce=null,De=null;E.depth&&(De=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=E.stencil?Jn:ii,Ce=E.stencil?Ti:Wn);const Ie={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ie),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new an(d.textureWidth,d.textureHeight,{format:_n,type:un,depthTexture:new ni(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,t,ae),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new an(p.framebufferWidth,p.framebufferHeight,{format:_n,type:un,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await a.requestReferenceSpace(o),Be.setContext(a),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(Z){for(let pe=0;pe<Z.removed.length;pe++){const ae=Z.removed[pe],Ce=T.indexOf(ae);Ce>=0&&(T[Ce]=null,R[Ce].disconnect(ae))}for(let pe=0;pe<Z.added.length;pe++){const ae=Z.added[pe];let Ce=T.indexOf(ae);if(Ce===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=T.length){T.push(ae),Ce=Ie;break}else if(T[Ie]===null){T[Ie]=ae,Ce=Ie;break}if(Ce===-1)break}const De=R[Ce];De&&De.connect(ae)}}const j=new J,le=new J;function fe(Z,pe,ae){j.setFromMatrixPosition(pe.matrixWorld),le.setFromMatrixPosition(ae.matrixWorld);const Ce=j.distanceTo(le),De=pe.projectionMatrix.elements,Ie=ae.projectionMatrix.elements,ft=De[14]/(De[10]-1),He=De[14]/(De[10]+1),$e=(De[9]+1)/De[5],lt=(De[9]-1)/De[5],Ge=(De[8]-1)/De[0],Mt=(Ie[8]+1)/Ie[0],ut=ft*Ge,Ot=ft*Mt,D=Ce/(-Ge+Mt),bt=D*-Ge;if(pe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(bt),Z.translateZ(D),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),De[10]===-1)Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const ze=ft+D,at=He+D,ce=ut-bt,pt=Ot+(Ce-bt),S=$e*He/at*ze,g=lt*He/at*ze;Z.projectionMatrix.makePerspective(ce,pt,S,g,ze,at),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Se(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let pe=Z.near,ae=Z.far;v.texture!==null&&(v.depthNear>0&&(pe=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),O.near=F.near=A.near=pe,O.far=F.far=A.far=ae,(W!==O.near||V!==O.far)&&(a.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,V=O.far),O.layers.mask=Z.layers.mask|6,A.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;const Ce=Z.parent,De=O.cameras;Se(O,Ce);for(let Ie=0;Ie<De.length;Ie++)Se(De[Ie],Ce);De.length===2?fe(O,A,F):O.projectionMatrix.copy(A.projectionMatrix),Re(Z,O,Ce)};function Re(Z,pe,ae){ae===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Xo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(O)},this.getCameraTexture=function(Z){return m[Z]};let Ke=null;function it(Z,pe){if(u=pe.getViewerPose(l||r),h=pe,u!==null){const ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let Ce=!1;ae.length!==O.cameras.length&&(O.cameras.length=0,Ce=!0);for(let He=0;He<ae.length;He++){const $e=ae[He];let lt=null;if(p!==null)lt=p.getViewport($e);else{const Mt=f.getViewSubImage(d,$e);lt=Mt.viewport,He===0&&(e.setRenderTargetTextures(w,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(w))}let Ge=I[He];Ge===void 0&&(Ge=new ei,Ge.layers.enable(He),Ge.viewport=new St,I[He]=Ge),Ge.matrix.fromArray($e.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray($e.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(lt.x,lt.y,lt.width,lt.height),He===0&&(O.matrix.copy(Ge.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ce===!0&&O.cameras.push(Ge)}const De=a.enabledFeatures;if(De&&De.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&b){f=i.getBinding();const He=f.getDepthInformation(ae[0]);He&&He.isValid&&He.texture&&v.init(He,a.renderState)}if(De&&De.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let He=0;He<ae.length;He++){const $e=ae[He].camera;if($e){let lt=m[$e];lt||(lt=new kr,m[$e]=lt);const Ge=f.getCameraImage($e);lt.sourceTexture=Ge}}}}for(let ae=0;ae<R.length;ae++){const Ce=T[ae],De=R[ae];Ce!==null&&De!==void 0&&De.update(Ce,pe,l||r)}Ke&&Ke(Z,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),h=null}const Be=new so;Be.setAnimationLoop(it),this.setAnimationLoop=function(Z){Ke=Z},this.dispose=function(){}}}const Rp=new Nt,ho=new Ve;ho.set(-1,0,0,0,1,0,0,0,1);function Cp(n,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,zr(n)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function a(v,m,E,y,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(v,m):m.isMeshLambertMaterial?(s(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(v,m),f(v,m)):m.isMeshPhongMaterial?(s(v,m),u(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(v,m),d(v,m),m.isMeshPhysicalMaterial&&p(v,m,w)):m.isMeshMatcapMaterial?(s(v,m),h(v,m)):m.isMeshDepthMaterial?s(v,m):m.isMeshDistanceMaterial?(s(v,m),b(v,m)):m.isMeshNormalMaterial?s(v,m):m.isLineBasicMaterial?(r(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?c(v,m,E,y):m.isSpriteMaterial?l(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Gt&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Gt&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const E=e.get(m),y=E.envMap,w=E.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(Rp.makeRotationFromEuler(w)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(ho),v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function r(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function c(v,m,E,y){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*E,v.scale.value=y*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function l(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function f(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function d(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,E){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gt&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=E.texture,v.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function h(v,m){m.matcap&&(v.matcap.value=m.matcap)}function b(v,m){const E=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(E.matrixWorld),v.nearDistance.value=E.shadow.camera.near,v.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Ip(n,e,t,i){let a={},s={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,y){const w=y.program;i.uniformBlockBinding(E,w)}function l(E,y){let w=a[E.id];w===void 0&&(h(E),w=u(E),a[E.id]=w,E.addEventListener("dispose",v));const R=y.program;i.updateUBOMapping(E,R);const T=e.render.frame;s[E.id]!==T&&(d(E),s[E.id]=T)}function u(E){const y=f();E.__bindingPointIndex=y;const w=n.createBuffer(),R=E.__size,T=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,w),w}function f(){for(let E=0;E<o;E++)if(r.indexOf(E)===-1)return r.push(E),E;return ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const y=a[E.id],w=E.uniforms,R=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,P=w.length;T<P;T++){const x=Array.isArray(w[T])?w[T]:[w[T]];for(let A=0,F=x.length;A<F;A++){const I=x[A];if(p(I,T,A,R)===!0){const O=I.__offset,W=Array.isArray(I.value)?I.value:[I.value];let V=0;for(let N=0;N<W.length;N++){const B=W[N],H=b(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,O+V,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):ArrayBuffer.isView(B)?I.__data.set(new B.constructor(B.buffer,B.byteOffset,I.__data.length)):(B.toArray(I.__data,V),V+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,y,w,R){const T=E.value,P=y+"_"+w;if(R[P]===void 0)return typeof T=="number"||typeof T=="boolean"?R[P]=T:ArrayBuffer.isView(T)?R[P]=T.slice():R[P]=T.clone(),!0;{const x=R[P];if(typeof T=="number"||typeof T=="boolean"){if(x!==T)return R[P]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(x.equals(T)===!1)return x.copy(T),!0}}return!1}function h(E){const y=E.uniforms;let w=0;const R=16;for(let P=0,x=y.length;P<x;P++){const A=Array.isArray(y[P])?y[P]:[y[P]];for(let F=0,I=A.length;F<I;F++){const O=A[F],W=Array.isArray(O.value)?O.value:[O.value];for(let V=0,N=W.length;V<N;V++){const B=W[V],H=b(B),j=w%R,le=j%H.boundary,fe=j+le;w+=le,fe!==0&&R-fe<H.storage&&(w+=R-fe),O.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=w,w+=H.storage}}}const T=w%R;return T>0&&(w+=R-T),E.__size=w,E.__cache={},this}function b(E){const y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(y.boundary=16,y.storage=E.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",E),y}function v(E){const y=E.target;y.removeEventListener("dispose",v);const w=r.indexOf(y.__bindingPointIndex);r.splice(w,1),n.deleteBuffer(a[y.id]),delete a[y.id],delete s[y.id]}function m(){for(const E in a)n.deleteBuffer(a[E]);r=[],a={},s={}}return{bind:c,update:l,dispose:m}}const Pp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let cn=null;function Dp(){return cn===null&&(cn=new Pr(Pp,16,16,ai,Nn),cn.name="DFG_LUT",cn.minFilter=Ct,cn.magFilter=Ct,cn.wrapS=ki,cn.wrapT=ki,cn.generateMipmaps=!1,cn.needsUpdate=!0),cn}class Lp{constructor(e={}){const{canvas:t=ko(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=un}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=r;const b=p,v=new Set([Nr,Ur,Fr]),m=new Set([un,Wn,Gi,Ti,Or,Br]),E=new Uint32Array(4),y=new Int32Array(4),w=new J;let R=null,T=null;const P=[],x=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let I=!1,O=null;this._outputColorSpace=Qt;let W=0,V=0,N=null,B=-1,H=null;const j=new St,le=new St;let fe=null;const Se=new Ee(0);let Re=0,Ke=t.width,it=t.height,Be=1,Z=null,pe=null;const ae=new St(0,0,Ke,it),Ce=new St(0,0,Ke,it);let De=!1;const Ie=new Ir;let ft=!1,He=!1;const $e=new Nt,lt=new J,Ge=new St,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function Ot(){return N===null?Be:1}let D=i;function bt(_,L){return t.getContext(_,L)}try{const _={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Go}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Le,!1),D===null){const L="webgl2";if(D=bt(L,_),D===null)throw bt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw ot("WebGLRenderer: "+_.message),_}let ze,at,ce,pt,S,g,U,Y,Q,te,oe,X,K,me,_e,se,ne,Pe,Ue,Ye,C,ie,q;function ge(){ze=new Du(D),ze.init(),C=new Ep(D,ze),at=new Tu(D,ze,e,C),ce=new Mp(D,ze),at.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),pt=new Uu(D),S=new op,g=new bp(D,ze,ce,S,at,C,pt),U=new Pu(F),Y=new Bc(D),ie=new bu(D,Y),Q=new Lu(D,Y,pt,ie),te=new Ou(D,Q,Y,ie,pt),Pe=new Fu(D,at,g),_e=new yu(S),oe=new rp(F,U,ze,at,ie,_e),X=new Cp(F,S),K=new cp,me=new mp(ze),ne=new Mu(F,U,ce,te,h,c),se=new Sp(F,te,at),q=new Ip(D,pt,at,ce),Ue=new Eu(D,ze,pt),Ye=new Nu(D,ze,pt),pt.programs=oe.programs,F.capabilities=at,F.extensions=ze,F.properties=S,F.renderLists=K,F.shadowMap=se,F.state=ce,F.info=pt}ge(),b!==un&&(A=new ku(b,t.width,t.height,a,s));const re=new Ap(F,D);this.xr=re,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const _=ze.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=ze.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(_){_!==void 0&&(Be=_,this.setSize(Ke,it,!1))},this.getSize=function(_){return _.set(Ke,it)},this.setSize=function(_,L,z=!0){if(re.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ke=_,it=L,t.width=Math.floor(_*Be),t.height=Math.floor(L*Be),z===!0&&(t.style.width=_+"px",t.style.height=L+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(Ke*Be,it*Be).floor()},this.setDrawingBufferSize=function(_,L,z){Ke=_,it=L,Be=z,t.width=Math.floor(_*z),t.height=Math.floor(L*z),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(b===un){ot("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){Ze("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(j)},this.getViewport=function(_){return _.copy(ae)},this.setViewport=function(_,L,z,k){_.isVector4?ae.set(_.x,_.y,_.z,_.w):ae.set(_,L,z,k),ce.viewport(j.copy(ae).multiplyScalar(Be).round())},this.getScissor=function(_){return _.copy(Ce)},this.setScissor=function(_,L,z,k){_.isVector4?Ce.set(_.x,_.y,_.z,_.w):Ce.set(_,L,z,k),ce.scissor(le.copy(Ce).multiplyScalar(Be).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(_){ce.setScissorTest(De=_)},this.setOpaqueSort=function(_){Z=_},this.setTransparentSort=function(_){pe=_},this.getClearColor=function(_){return _.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,z=!0){let k=0;if(_){let G=!1;if(N!==null){const he=N.texture.format;G=v.has(he)}if(G){const he=N.texture.type,xe=m.has(he),ue=ne.getClearColor(),be=ne.getClearAlpha(),ye=ue.r,Ne=ue.g,Oe=ue.b;xe?(E[0]=ye,E[1]=Ne,E[2]=Oe,E[3]=be,D.clearBufferuiv(D.COLOR,0,E)):(y[0]=ye,y[1]=Ne,y[2]=Oe,y[3]=be,D.clearBufferiv(D.COLOR,0,y))}else k|=D.COLOR_BUFFER_BIT}L&&(k|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),O=_},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ne.dispose(),K.dispose(),me.dispose(),S.dispose(),U.dispose(),te.dispose(),ie.dispose(),q.dispose(),oe.dispose(),re.dispose(),re.removeEventListener("sessionstart",Ka),re.removeEventListener("sessionend",Za),Fn.stop()};function $(_){_.preventDefault(),ns("WebGLRenderer: Context Lost."),I=!0}function Te(){ns("WebGLRenderer: Context Restored."),I=!1;const _=pt.autoReset,L=se.enabled,z=se.autoUpdate,k=se.needsUpdate,G=se.type;ge(),pt.autoReset=_,se.enabled=L,se.autoUpdate=z,se.needsUpdate=k,se.type=G}function Le(_){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function gt(_){const L=_.target;L.removeEventListener("dispose",gt),Qe(L)}function Qe(_){gn(_),S.remove(_)}function gn(_){const L=S.get(_).programs;L!==void 0&&(L.forEach(function(z){oe.releaseProgram(z)}),_.isShaderMaterial&&oe.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,z,k,G,he){L===null&&(L=Mt);const xe=G.isMesh&&G.matrixWorld.determinant()<0,ue=Lo(_,L,z,k,G);ce.setMaterial(k,xe);let be=z.index,ye=1;if(k.wireframe===!0){if(be=Q.getWireframeAttribute(z),be===void 0)return;ye=2}const Ne=z.drawRange,Oe=z.attributes.position;let we=Ne.start*ye,Je=(Ne.start+Ne.count)*ye;he!==null&&(we=Math.max(we,he.start*ye),Je=Math.min(Je,(he.start+he.count)*ye)),be!==null?(we=Math.max(we,0),Je=Math.min(Je,be.count)):Oe!=null&&(we=Math.max(we,0),Je=Math.min(Je,Oe.count));const vt=Je-we;if(vt<0||vt===1/0)return;ie.setup(G,k,ue,z,be);let mt,et=Ue;if(be!==null&&(mt=Y.get(be),et=Ye,et.setIndex(mt)),G.isMesh)k.wireframe===!0?(ce.setLineWidth(k.wireframeLinewidth*Ot()),et.setMode(D.LINES)):et.setMode(D.TRIANGLES);else if(G.isLine){let Pt=k.linewidth;Pt===void 0&&(Pt=1),ce.setLineWidth(Pt*Ot()),G.isLineSegments?et.setMode(D.LINES):G.isLineLoop?et.setMode(D.LINE_LOOP):et.setMode(D.LINE_STRIP)}else G.isPoints?et.setMode(D.POINTS):G.isSprite&&et.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))et.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Pt=G._multiDrawStarts,ve=G._multiDrawCounts,Bt=G._multiDrawCount,Xe=be?Y.get(be).bytesPerElement:1,zt=S.get(k).currentProgram.getUniforms();for(let ln=0;ln<Bt;ln++)zt.setValue(D,"_gl_DrawID",ln),et.render(Pt[ln]/Xe,ve[ln])}else if(G.isInstancedMesh)et.renderInstances(we,vt,G.count);else if(z.isInstancedBufferGeometry){const Pt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ve=Math.min(z.instanceCount,Pt);et.renderInstances(we,vt,ve)}else et.render(we,vt)};function on(_,L,z){_.transparent===!0&&_.side===Xt&&_.forceSinglePass===!1?(_.side=Gt,_.needsUpdate=!0,Ci(_,L,z),_.side=qt,_.needsUpdate=!0,Ci(_,L,z),_.side=Xt):Ci(_,L,z)}this.compile=function(_,L,z=null){z===null&&(z=_),T=me.get(z),T.init(L),x.push(T),z.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),_!==z&&_.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights();const k=new Set;return _.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const he=G.material;if(he)if(Array.isArray(he))for(let xe=0;xe<he.length;xe++){const ue=he[xe];on(ue,z,G),k.add(ue)}else on(he,z,G),k.add(he)}),T=x.pop(),k},this.compileAsync=function(_,L,z=null){const k=this.compile(_,L,z);return new Promise(G=>{function he(){if(k.forEach(function(xe){S.get(xe).currentProgram.isReady()&&k.delete(xe)}),k.size===0){G(_);return}setTimeout(he,10)}ze.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Zi=null;function Po(_){Zi&&Zi(_)}function Ka(){Fn.stop()}function Za(){Fn.start()}const Fn=new so;Fn.setAnimationLoop(Po),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(_){Zi=_,re.setAnimationLoop(_),_===null?Fn.stop():Fn.start()},re.addEventListener("sessionstart",Ka),re.addEventListener("sessionend",Za),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(_,L);const z=re.enabled===!0&&re.isPresenting===!0,k=A!==null&&(N===null||z)&&A.begin(F,N);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),_.isScene===!0&&_.onBeforeRender(F,_,L,N),T=me.get(_,x.length),T.init(L),T.state.textureUnits=g.getTextureUnits(),x.push(T),$e.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Ie.setFromProjectionMatrix($e,is,L.reversedDepth),He=this.localClippingEnabled,ft=_e.init(this.clippingPlanes,He),R=K.get(_,P.length),R.init(),P.push(R),re.enabled===!0&&re.isPresenting===!0){const xe=F.xr.getDepthSensingMesh();xe!==null&&ji(xe,L,-1/0,F.sortObjects)}ji(_,L,0,F.sortObjects),R.finish(),F.sortObjects===!0&&R.sort(Z,pe),ut=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ut&&ne.addToRenderList(R,_),this.info.render.frame++,ft===!0&&_e.beginShadows();const G=T.state.shadowsArray;if(se.render(G,_,L),ft===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(k&&A.hasRenderPass())===!1){const xe=R.opaque,ue=R.transmissive;if(T.setupLights(),L.isArrayCamera){const be=L.cameras;if(ue.length>0)for(let ye=0,Ne=be.length;ye<Ne;ye++){const Oe=be[ye];$a(xe,ue,_,Oe)}ut&&ne.render(_);for(let ye=0,Ne=be.length;ye<Ne;ye++){const Oe=be[ye];ja(R,_,Oe,Oe.viewport)}}else ue.length>0&&$a(xe,ue,_,L),ut&&ne.render(_),ja(R,_,L)}N!==null&&V===0&&(g.updateMultisampleRenderTarget(N),g.updateRenderTargetMipmap(N)),k&&A.end(F),_.isScene===!0&&_.onAfterRender(F,_,L),ie.resetDefaultState(),B=-1,H=null,x.pop(),x.length>0?(T=x[x.length-1],g.setTextureUnits(T.state.textureUnits),ft===!0&&_e.setGlobalState(F.clippingPlanes,T.state.camera)):T=null,P.pop(),P.length>0?R=P[P.length-1]:R=null,O!==null&&O.renderEnd()};function ji(_,L,z,k){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLightProbeGrid)T.pushLightProbeGrid(_);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Ie.intersectsSprite(_)){k&&Ge.setFromMatrixPosition(_.matrixWorld).applyMatrix4($e);const xe=te.update(_),ue=_.material;ue.visible&&R.push(_,xe,ue,z,Ge.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Ie.intersectsObject(_))){const xe=te.update(_),ue=_.material;if(k&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ge.copy(_.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ge.copy(xe.boundingSphere.center)),Ge.applyMatrix4(_.matrixWorld).applyMatrix4($e)),Array.isArray(ue)){const be=xe.groups;for(let ye=0,Ne=be.length;ye<Ne;ye++){const Oe=be[ye],we=ue[Oe.materialIndex];we&&we.visible&&R.push(_,xe,we,z,Ge.z,Oe)}}else ue.visible&&R.push(_,xe,ue,z,Ge.z,null)}}const he=_.children;for(let xe=0,ue=he.length;xe<ue;xe++)ji(he[xe],L,z,k)}function ja(_,L,z,k){const{opaque:G,transmissive:he,transparent:xe}=_;T.setupLightsView(z),ft===!0&&_e.setGlobalState(F.clippingPlanes,z),k&&ce.viewport(j.copy(k)),G.length>0&&Ri(G,L,z),he.length>0&&Ri(he,L,z),xe.length>0&&Ri(xe,L,z),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function $a(_,L,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){const we=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new an(1,1,{generateMipmaps:!0,type:we?Nn:un,minFilter:tn,samples:Math.max(4,at.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const he=T.state.transmissionRenderTarget[k.id],xe=k.viewport||j;he.setSize(xe.z*F.transmissionResolutionScale,xe.w*F.transmissionResolutionScale);const ue=F.getRenderTarget(),be=F.getActiveCubeFace(),ye=F.getActiveMipmapLevel();F.setRenderTarget(he),F.getClearColor(Se),Re=F.getClearAlpha(),Re<1&&F.setClearColor(16777215,.5),F.clear(),ut&&ne.render(z);const Ne=F.toneMapping;F.toneMapping=hn;const Oe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),ft===!0&&_e.setGlobalState(F.clippingPlanes,k),Ri(_,z,k),g.updateMultisampleRenderTarget(he),g.updateRenderTargetMipmap(he),ze.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Je=0,vt=L.length;Je<vt;Je++){const mt=L[Je],{object:et,geometry:Pt,material:ve,group:Bt}=mt;if(ve.side===Xt&&et.layers.test(k.layers)){const Xe=ve.side;ve.side=Gt,ve.needsUpdate=!0,Qa(et,z,k,Pt,ve,Bt),ve.side=Xe,ve.needsUpdate=!0,we=!0}}we===!0&&(g.updateMultisampleRenderTarget(he),g.updateRenderTargetMipmap(he))}F.setRenderTarget(ue,be,ye),F.setClearColor(Se,Re),Oe!==void 0&&(k.viewport=Oe),F.toneMapping=Ne}function Ri(_,L,z){const k=L.isScene===!0?L.overrideMaterial:null;for(let G=0,he=_.length;G<he;G++){const xe=_[G],{object:ue,geometry:be,group:ye}=xe;let Ne=xe.material;Ne.allowOverride===!0&&k!==null&&(Ne=k),ue.layers.test(z.layers)&&Qa(ue,L,z,be,Ne,ye)}}function Qa(_,L,z,k,G,he){_.onBeforeRender(F,L,z,k,G,he),_.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),G.onBeforeRender(F,L,z,k,_,he),G.transparent===!0&&G.side===Xt&&G.forceSinglePass===!1?(G.side=Gt,G.needsUpdate=!0,F.renderBufferDirect(z,L,k,G,_,he),G.side=qt,G.needsUpdate=!0,F.renderBufferDirect(z,L,k,G,_,he),G.side=Xt):F.renderBufferDirect(z,L,k,G,_,he),_.onAfterRender(F,L,z,k,G,he)}function Ci(_,L,z){L.isScene!==!0&&(L=Mt);const k=S.get(_),G=T.state.lights,he=T.state.shadowsArray,xe=G.state.version,ue=oe.getParameters(_,G.state,he,L,z,T.state.lightProbeGridArray),be=oe.getProgramCacheKey(ue);let ye=k.programs;k.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;const Ne=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;k.envMap=U.get(_.envMap||k.environment,Ne),k.envMapRotation=k.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,ye===void 0&&(_.addEventListener("dispose",gt),ye=new Map,k.programs=ye);let Oe=ye.get(be);if(Oe!==void 0){if(k.currentProgram===Oe&&k.lightsStateVersion===xe)return es(_,ue),Oe}else ue.uniforms=oe.getUniforms(_),O!==null&&_.isNodeMaterial&&O.build(_,z,ue),_.onBeforeCompile(ue,F),Oe=oe.acquireProgram(ue,be),ye.set(be,Oe),k.uniforms=ue.uniforms;const we=k.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(we.clippingPlanes=_e.uniform),es(_,ue),k.needsLights=Uo(_),k.lightsStateVersion=xe,k.needsLights&&(we.ambientLightColor.value=G.state.ambient,we.lightProbe.value=G.state.probe,we.directionalLights.value=G.state.directional,we.directionalLightShadows.value=G.state.directionalShadow,we.spotLights.value=G.state.spot,we.spotLightShadows.value=G.state.spotShadow,we.rectAreaLights.value=G.state.rectArea,we.ltc_1.value=G.state.rectAreaLTC1,we.ltc_2.value=G.state.rectAreaLTC2,we.pointLights.value=G.state.point,we.pointLightShadows.value=G.state.pointShadow,we.hemisphereLights.value=G.state.hemi,we.directionalShadowMatrix.value=G.state.directionalShadowMatrix,we.spotLightMatrix.value=G.state.spotLightMatrix,we.spotLightMap.value=G.state.spotLightMap,we.pointShadowMatrix.value=G.state.pointShadowMatrix),k.lightProbeGrid=T.state.lightProbeGridArray.length>0,k.currentProgram=Oe,k.uniformsList=null,Oe}function Ja(_){if(_.uniformsList===null){const L=_.currentProgram.getUniforms();_.uniformsList=Fi.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function es(_,L){const z=S.get(_);z.outputColorSpace=L.outputColorSpace,z.batching=L.batching,z.batchingColor=L.batchingColor,z.instancing=L.instancing,z.instancingColor=L.instancingColor,z.instancingMorph=L.instancingMorph,z.skinning=L.skinning,z.morphTargets=L.morphTargets,z.morphNormals=L.morphNormals,z.morphColors=L.morphColors,z.morphTargetsCount=L.morphTargetsCount,z.numClippingPlanes=L.numClippingPlanes,z.numIntersection=L.numClipIntersection,z.vertexAlphas=L.vertexAlphas,z.vertexTangents=L.vertexTangents,z.toneMapping=L.toneMapping}function Do(_,L){if(_.length===0)return null;if(_.length===1)return _[0].texture!==null?_[0]:null;w.setFromMatrixPosition(L.matrixWorld);for(let z=0,k=_.length;z<k;z++){const G=_[z];if(G.texture!==null&&G.boundingBox.containsPoint(w))return G}return null}function Lo(_,L,z,k,G){L.isScene!==!0&&(L=Mt),g.resetTextureUnits();const he=L.fog,xe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,ue=N===null?F.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:dt.workingColorSpace,be=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,ye=U.get(k.envMap||xe,be),Ne=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Oe=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),we=!!z.morphAttributes.position,Je=!!z.morphAttributes.normal,vt=!!z.morphAttributes.color;let mt=hn;k.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(mt=F.toneMapping);const et=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Pt=et!==void 0?et.length:0,ve=S.get(k),Bt=T.state.lights;if(ft===!0&&(He===!0||_!==H)){const st=_===H&&k.id===B;_e.setState(k,_,st)}let Xe=!1;k.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==Bt.state.version||ve.outputColorSpace!==ue||G.isBatchedMesh&&ve.batching===!1||!G.isBatchedMesh&&ve.batching===!0||G.isBatchedMesh&&ve.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ve.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ve.instancing===!1||!G.isInstancedMesh&&ve.instancing===!0||G.isSkinnedMesh&&ve.skinning===!1||!G.isSkinnedMesh&&ve.skinning===!0||G.isInstancedMesh&&ve.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ve.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ve.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ve.instancingMorph===!1&&G.morphTexture!==null||ve.envMap!==ye||k.fog===!0&&ve.fog!==he||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==_e.numPlanes||ve.numIntersection!==_e.numIntersection)||ve.vertexAlphas!==Ne||ve.vertexTangents!==Oe||ve.morphTargets!==we||ve.morphNormals!==Je||ve.morphColors!==vt||ve.toneMapping!==mt||ve.morphTargetsCount!==Pt||!!ve.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(Xe=!0):(Xe=!0,ve.__version=k.version);let zt=ve.currentProgram;Xe===!0&&(zt=Ci(k,L,G),O&&k.isNodeMaterial&&O.onUpdateProgram(k,zt,ve));let ln=!1,Tn=!1,Zn=!1;const tt=zt.getUniforms(),_t=ve.uniforms;if(ce.useProgram(zt.program)&&(ln=!0,Tn=!0,Zn=!0),k.id!==B&&(B=k.id,Tn=!0),ve.needsLights){const st=Do(T.state.lightProbeGridArray,G);ve.lightProbeGrid!==st&&(ve.lightProbeGrid=st,Tn=!0)}if(ln||H!==_){ce.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),tt.setValue(D,"projectionMatrix",_.projectionMatrix),tt.setValue(D,"viewMatrix",_.matrixWorldInverse);const wn=tt.map.cameraPosition;wn!==void 0&&wn.setValue(D,lt.setFromMatrixPosition(_.matrixWorld)),at.logarithmicDepthBuffer&&tt.setValue(D,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&tt.setValue(D,"isOrthographic",_.isOrthographicCamera===!0),H!==_&&(H=_,Tn=!0,Zn=!0)}if(ve.needsLights&&(Bt.state.directionalShadowMap.length>0&&tt.setValue(D,"directionalShadowMap",Bt.state.directionalShadowMap,g),Bt.state.spotShadowMap.length>0&&tt.setValue(D,"spotShadowMap",Bt.state.spotShadowMap,g),Bt.state.pointShadowMap.length>0&&tt.setValue(D,"pointShadowMap",Bt.state.pointShadowMap,g)),G.isSkinnedMesh){tt.setOptional(D,G,"bindMatrix"),tt.setOptional(D,G,"bindMatrixInverse");const st=G.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),tt.setValue(D,"boneTexture",st.boneTexture,g))}G.isBatchedMesh&&(tt.setOptional(D,G,"batchingTexture"),tt.setValue(D,"batchingTexture",G._matricesTexture,g),tt.setOptional(D,G,"batchingIdTexture"),tt.setValue(D,"batchingIdTexture",G._indirectTexture,g),tt.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&tt.setValue(D,"batchingColorTexture",G._colorsTexture,g));const yn=z.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Pe.update(G,z,zt),(Tn||ve.receiveShadow!==G.receiveShadow)&&(ve.receiveShadow=G.receiveShadow,tt.setValue(D,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(_t.envMapIntensity.value=L.environmentIntensity),_t.dfgLUT!==void 0&&(_t.dfgLUT.value=Dp()),Tn){if(tt.setValue(D,"toneMappingExposure",F.toneMappingExposure),ve.needsLights&&No(_t,Zn),he&&k.fog===!0&&X.refreshFogUniforms(_t,he),X.refreshMaterialUniforms(_t,k,Be,it,T.state.transmissionRenderTarget[_.id]),ve.needsLights&&ve.lightProbeGrid){const st=ve.lightProbeGrid;_t.probesSH.value=st.texture,_t.probesMin.value.copy(st.boundingBox.min),_t.probesMax.value.copy(st.boundingBox.max),_t.probesResolution.value.copy(st.resolution)}Fi.upload(D,Ja(ve),_t,g)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Fi.upload(D,Ja(ve),_t,g),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&tt.setValue(D,"center",G.center),tt.setValue(D,"modelViewMatrix",G.modelViewMatrix),tt.setValue(D,"normalMatrix",G.normalMatrix),tt.setValue(D,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){const st=k.uniformsGroups;for(let wn=0,jn=st.length;wn<jn;wn++){const ts=st[wn];q.update(ts,zt),q.bind(ts,zt)}}return zt}function No(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function Uo(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(_,L,z){const k=S.get(_);k.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),S.get(_.texture).__webglTexture=L,S.get(_.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){const z=S.get(_);z.__webglFramebuffer=L,z.__useDefaultFramebuffer=L===void 0};const Fo=D.createFramebuffer();this.setRenderTarget=function(_,L=0,z=0){N=_,W=L,V=z;let k=null,G=!1,he=!1;if(_){const ue=S.get(_);if(ue.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(D.FRAMEBUFFER,ue.__webglFramebuffer),j.copy(_.viewport),le.copy(_.scissor),fe=_.scissorTest,ce.viewport(j),ce.scissor(le),ce.setScissorTest(fe),B=-1;return}else if(ue.__webglFramebuffer===void 0)g.setupRenderTarget(_);else if(ue.__hasExternalTextures)g.rebindTextures(_,S.get(_.texture).__webglTexture,S.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Ne=_.depthTexture;if(ue.__boundDepthTexture!==Ne){if(Ne!==null&&S.has(Ne)&&(_.width!==Ne.image.width||_.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(_)}}const be=_.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(he=!0);const ye=S.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ye[L])?k=ye[L][z]:k=ye[L],G=!0):_.samples>0&&g.useMultisampledRTT(_)===!1?k=S.get(_).__webglMultisampledFramebuffer:Array.isArray(ye)?k=ye[z]:k=ye,j.copy(_.viewport),le.copy(_.scissor),fe=_.scissorTest}else j.copy(ae).multiplyScalar(Be).floor(),le.copy(Ce).multiplyScalar(Be).floor(),fe=De;if(z!==0&&(k=Fo),ce.bindFramebuffer(D.FRAMEBUFFER,k)&&ce.drawBuffers(_,k),ce.viewport(j),ce.scissor(le),ce.setScissorTest(fe),G){const ue=S.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,z)}else if(he){const ue=L;for(let be=0;be<_.textures.length;be++){const ye=S.get(_.textures[be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+be,ye.__webglTexture,z,ue)}}else if(_!==null&&z!==0){const ue=S.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ue.__webglTexture,z)}B=-1},this.readRenderTargetPixels=function(_,L,z,k,G,he,xe,ue=0){if(!(_&&_.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=S.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(be=be[xe]),be){ce.bindFramebuffer(D.FRAMEBUFFER,be);try{const ye=_.textures[ue],Ne=ye.format,Oe=ye.type;if(_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ue),!at.textureFormatReadable(Ne)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Oe)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-k&&z>=0&&z<=_.height-G&&D.readPixels(L,z,k,G,C.convert(Ne),C.convert(Oe),he)}finally{const ye=N!==null?S.get(N).__webglFramebuffer:null;ce.bindFramebuffer(D.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(_,L,z,k,G,he,xe,ue=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=S.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(be=be[xe]),be)if(L>=0&&L<=_.width-k&&z>=0&&z<=_.height-G){ce.bindFramebuffer(D.FRAMEBUFFER,be);const ye=_.textures[ue],Ne=ye.format,Oe=ye.type;if(_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ue),!at.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.bufferData(D.PIXEL_PACK_BUFFER,he.byteLength,D.STREAM_READ),D.readPixels(L,z,k,G,C.convert(Ne),C.convert(Oe),0);const Je=N!==null?S.get(N).__webglFramebuffer:null;ce.bindFramebuffer(D.FRAMEBUFFER,Je);const vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ho(D,vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,we),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,he),D.deleteBuffer(we),D.deleteSync(vt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,z=0){const k=Math.pow(2,-z),G=Math.floor(_.image.width*k),he=Math.floor(_.image.height*k),xe=L!==null?L.x:0,ue=L!==null?L.y:0;g.setTexture2D(_,0),D.copyTexSubImage2D(D.TEXTURE_2D,z,0,0,xe,ue,G,he),ce.unbindTexture()};const Oo=D.createFramebuffer(),Bo=D.createFramebuffer();this.copyTextureToTexture=function(_,L,z=null,k=null,G=0,he=0){let xe,ue,be,ye,Ne,Oe,we,Je,vt;const mt=_.isCompressedTexture?_.mipmaps[he]:_.image;if(z!==null)xe=z.max.x-z.min.x,ue=z.max.y-z.min.y,be=z.isBox3?z.max.z-z.min.z:1,ye=z.min.x,Ne=z.min.y,Oe=z.isBox3?z.min.z:0;else{const _t=Math.pow(2,-G);xe=Math.floor(mt.width*_t),ue=Math.floor(mt.height*_t),_.isDataArrayTexture?be=mt.depth:_.isData3DTexture?be=Math.floor(mt.depth*_t):be=1,ye=0,Ne=0,Oe=0}k!==null?(we=k.x,Je=k.y,vt=k.z):(we=0,Je=0,vt=0);const et=C.convert(L.format),Pt=C.convert(L.type);let ve;L.isData3DTexture?(g.setTexture3D(L,0),ve=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(g.setTexture2DArray(L,0),ve=D.TEXTURE_2D_ARRAY):(g.setTexture2D(L,0),ve=D.TEXTURE_2D),ce.activeTexture(D.TEXTURE0),ce.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),ce.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ce.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);const Bt=ce.getParameter(D.UNPACK_ROW_LENGTH),Xe=ce.getParameter(D.UNPACK_IMAGE_HEIGHT),zt=ce.getParameter(D.UNPACK_SKIP_PIXELS),ln=ce.getParameter(D.UNPACK_SKIP_ROWS),Tn=ce.getParameter(D.UNPACK_SKIP_IMAGES);ce.pixelStorei(D.UNPACK_ROW_LENGTH,mt.width),ce.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt.height),ce.pixelStorei(D.UNPACK_SKIP_PIXELS,ye),ce.pixelStorei(D.UNPACK_SKIP_ROWS,Ne),ce.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);const Zn=_.isDataArrayTexture||_.isData3DTexture,tt=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){const _t=S.get(_),yn=S.get(L),st=S.get(_t.__renderTarget),wn=S.get(yn.__renderTarget);ce.bindFramebuffer(D.READ_FRAMEBUFFER,st.__webglFramebuffer),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let jn=0;jn<be;jn++)Zn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,S.get(_).__webglTexture,G,Oe+jn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,S.get(L).__webglTexture,he,vt+jn)),D.blitFramebuffer(ye,Ne,xe,ue,we,Je,xe,ue,D.DEPTH_BUFFER_BIT,D.NEAREST);ce.bindFramebuffer(D.READ_FRAMEBUFFER,null),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||_.isRenderTargetTexture||S.has(_)){const _t=S.get(_),yn=S.get(L);ce.bindFramebuffer(D.READ_FRAMEBUFFER,Oo),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,Bo);for(let st=0;st<be;st++)Zn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.__webglTexture,G,Oe+st):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,G),tt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yn.__webglTexture,he,vt+st):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yn.__webglTexture,he),G!==0?D.blitFramebuffer(ye,Ne,xe,ue,we,Je,xe,ue,D.COLOR_BUFFER_BIT,D.NEAREST):tt?D.copyTexSubImage3D(ve,he,we,Je,vt+st,ye,Ne,xe,ue):D.copyTexSubImage2D(ve,he,we,Je,ye,Ne,xe,ue);ce.bindFramebuffer(D.READ_FRAMEBUFFER,null),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else tt?_.isDataTexture||_.isData3DTexture?D.texSubImage3D(ve,he,we,Je,vt,xe,ue,be,et,Pt,mt.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(ve,he,we,Je,vt,xe,ue,be,et,mt.data):D.texSubImage3D(ve,he,we,Je,vt,xe,ue,be,et,Pt,mt):_.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,he,we,Je,xe,ue,et,Pt,mt.data):_.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,he,we,Je,mt.width,mt.height,et,mt.data):D.texSubImage2D(D.TEXTURE_2D,he,we,Je,xe,ue,et,Pt,mt);ce.pixelStorei(D.UNPACK_ROW_LENGTH,Bt),ce.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xe),ce.pixelStorei(D.UNPACK_SKIP_PIXELS,zt),ce.pixelStorei(D.UNPACK_SKIP_ROWS,ln),ce.pixelStorei(D.UNPACK_SKIP_IMAGES,Tn),he===0&&L.generateMipmaps&&D.generateMipmap(ve),ce.unbindTexture()},this.initRenderTarget=function(_){S.get(_).__webglFramebuffer===void 0&&g.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?g.setTextureCube(_,0):_.isData3DTexture?g.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?g.setTexture2DArray(_,0):g.setTexture2D(_,0),ce.unbindTexture()},this.resetState=function(){W=0,V=0,N=null,ce.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}function Np({works:n=[],publications:e=[]}={}){const t=[{id:"about",code:"SUN-01",title:"BIO",subtitle:"UBC Okanagan · MA IGS",category:"CORE",group:"core",year:"2026",accentColor:"#5B4FE8",shellTint:"#50525a",badge:"BIO",route:"#about",targetSection:"about",summary:"Zhehao Sun — Game Designer & HCI Researcher, supervised by Dr. Megan Smith."},{id:"research",code:"SUN-02",title:"RESEARCH",subtitle:`${e.length} Papers · 2026 DOI`,category:"CORE",group:"core",year:"2026",accentColor:"#1E6FE6",shellTint:"#184596",translucency:.77,badge:`${e.length} DOI`,route:"#research",targetSection:"research",summary:`Complete index of ${e.length} peer-reviewed 2026 publications with verified DOI links.`},{id:"cv",code:"SUN-03",title:"CV",subtitle:"CV · PDF · Contact",category:"CORE",group:"core",year:"2026",accentColor:"#0F8B78",shellTint:"#08794c",translucency:.82,badge:"PDF",route:"#cv",targetSection:"cv",summary:"Embedded CV preview, direct PDF download, and verified academic links."},{id:"works",code:"SUN-04",title:"WORKS",subtitle:`${n.length} Projects · Drawer`,category:"CORE",group:"core",year:"2018–26",accentColor:"#D96B27",shellTint:"#c53922",translucency:.45,badge:`${n.length} PRJ`,route:"#works",targetSection:"works",summary:`Extensible project shelf (${n.length} works). Projects populate the Works selector.`}],[i,a,s,r]=t,o={id:"contact",title:"CONTACT",badge:"MAIL",subtitle:"Contact & Profiles",category:"CORE",group:"core",year:"2026",accentColor:"#ffbb16",shellTint:"#50525a",route:"#contact",targetSection:"contact"};return[{...i,title:"ABOUT"},a,r,s,o].map((c,l)=>({...c,code:"SUN-0"+(l+1),sticker:"textures/labels/"+c.id+".svg"}))}const Rt={source:"fallback-default",boot:{staticNoiseMs:650,logoDropMs:1150,holdLogoMs:1100,zoomIntoScreenMs:750,durationMs:3650,dropDurationMs:1150,holdMs:1100,zoomDurationMs:750,wordmark:"ZhehaoSun",subtitle:"GAME DESIGN",easing:"cubic-bezier(0.22, 1, 0.36, 1)"},rackSpring:{stiffness:340,damping:22,mass:1,overshoot:.097,settleMs:364},stagger:{neighborDelayMs:33,neighborShiftX:.08,maxAffectedNeighbors:3},hover:{pullOutZ:.26,liftY:.14,tiltXDeg:-6.5,scale:1.06},shelfHover:{focusScale:1.82,pullOutZ:.62,pullOutY:-.22,consoleTiltForwardDeg:54,consoleTiltMs:420,staggerMs:33},cartridgeInsert:{detachAndFlip180Ms:340,dropIntoSlotMs:390,seatSnapMs:120,tiltUprightMs:240,screenBootFlashMs:140,zoomToReadingMs:460,totalDurationMs:1690},transitionShutter220:{durationMs:205,scanlineIntensity:.42,rgbOffsetPx:2.5,sparkCount:64},transitionEject850:{durationMs:850,pullBackMs:220,insertMs:380,flashZoomMs:250},zzzArchiveFilter:{accentYellow:"#E8F700",backgroundDim:.34,scanlinePitchPx:3,scanlineOpacity:.06,grainOpacity:.04,unselectedDim:.42},scanline:{opacity:.04,pitchPx:3},chromaticAberration:{maxOffsetPx:2.5,peakAt:.35},palette:{shellGlacier:"#9CA3C4",shellWarmGrey:"#C9C4B8",accentAmber:"#F5B82E",accentYellow:"#E8F700",accentCyan:"#38BDF8",accentLime:"#A7E82B",paperBg:"#F4F5F8",paperInk:"#111622"},audioBootNotes:[{note:"C6",freqHz:1048.58,startMs:0,durationMs:70,gain:.16,wave:"square"},{note:"C7",freqHz:2080.51,startMs:70,durationMs:703,gain:.12,wave:"square"}]};function Vt(n,e){return{...n,...e&&typeof e=="object"?e:{}}}async function Up(){try{const n=await fetch("./data/motion-spec.json",{cache:"no-store"});if(!n.ok)return Rt;const e=await n.json();return!e||typeof e!="object"?Rt:{...Rt,...e,source:"data/motion-spec.json",boot:Vt(Rt.boot,e.boot),rackSpring:Vt(Rt.rackSpring,e.rackSpring),stagger:Vt(Rt.stagger,e.stagger),hover:Vt(Rt.hover,e.hover),shelfHover:Vt(Rt.shelfHover,e.shelfHover),cartridgeInsert:Vt(Rt.cartridgeInsert,e.cartridgeInsert),transitionShutter220:Vt(Rt.transitionShutter220,e.transitionShutter220),transitionEject850:Vt(Rt.transitionEject850,e.transitionEject850),zzzArchiveFilter:Vt(Rt.zzzArchiveFilter,e.zzzArchiveFilter),scanline:Vt(Rt.scanline,e.scanline),chromaticAberration:Vt(Rt.chromaticAberration,e.chromaticAberration),palette:Vt(Rt.palette,e.palette),audioBootNotes:Array.isArray(e.audioBootNotes)&&e.audioBootNotes.length?e.audioBootNotes:Rt.audioBootNotes}}catch{return Rt}}var Fp={male:"not-again",female:"not-again-female"};class Op{constructor(e=null,t="male"){this.enabled=!1,this.ctx=null,this.masterGain=null,this.motionSpec=e,this.lastHoverAt=0,this.mechanical=null,this.samples=new Map,this.loading=new Map,this.previewId=0,this.setVoice(t)}setMotionSpec(e){this.motionSpec=e}setEnabled(e){return this.enabled=!!e,this.enabled?(this._ensureContext(),navigator.userActivation?.hasBeenActive&&this.unlock()):(this.previewId++,this.mechanical?.stop()),this.masterGain&&this.masterGain.gain.setTargetAtTime(this.enabled?.14:0,this.ctx.currentTime,.006),this.enabled}unlock(){if(!this.enabled)return;const e=this._ensureContext();e&&(e.state==="suspended"&&e.resume().catch(()=>{}),this._loadSample("cartridge"))}setVoice(e){this.cancelVoicePreview();const t=e==="female";this.breathSample=t?"breath":"breath-male",this.lineSample=Fp[t?"female":"male"]}async previewVoice(){if(!this.enabled)return;const e=++this.previewId,t=()=>e===this.previewId&&this.enabled&&this.ctx?.state==="running";if(await this.prepareRepair(),!t())return;const i=()=>{t()&&this._playSample(this.breathSample)};this._playSample(this.lineSample)?this.mechanical.addEventListener("ended",i,{once:!0}):i()}cancelVoicePreview(){this.previewId++,this.stopSample(this.lineSample),this.stopSample(this.breathSample)}prepareRepair(){return Promise.all([this.lineSample&&this._loadSample(this.lineSample),this._loadSample(this.breathSample)])}_loadSample(e){const{ctx:t,samples:i,loading:a}=this;if(!this.enabled||!t||i.has(e))return;if(a.has(e))return a.get(e);const s=fetch(`./audio/${e}.wav`).then(r=>{if(!r.ok)throw new Error(`Missing ${e} sample`);return r.arrayBuffer()}).then(r=>t.decodeAudioData(r)).then(r=>i.set(e,r)).catch(()=>{}).finally(()=>a.delete(e));return a.set(e,s),s}stopSample(e){this.mechanical&&this.mechanical.buffer===this.samples.get(e)&&this.mechanical.stop()}_ensureContext(){if(this.ctx)return this.ctx;const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;try{return this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.14,this.masterGain.connect(this.ctx.destination),this.ctx}catch{return null}}_tone({freqHz:e=440,endFreqHz:t=null,startOffsetSec:i=0,durationSec:a=.08,gain:s=.14,wave:r="square"}){const o=this._ensureContext();if(!o||!this.masterGain)return;const c=o.currentTime+Math.max(0,i),l=o.createOscillator(),u=o.createGain();l.type=r,l.frequency.setValueAtTime(e,c),t&&t>0&&l.frequency.exponentialRampToValueAtTime(t,c+a),u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(s,c+.006),u.gain.exponentialRampToValueAtTime(1e-4,c+a),l.connect(u),u.connect(this.masterGain),l.start(c),l.stop(c+a+.02)}_noiseBurst({startOffsetSec:e=0,durationSec:t=.09,gain:i=.05,filterFreqHz:a=1800}){const s=this._ensureContext();if(!s||!this.masterGain)return;const r=Math.max(128,Math.floor(s.sampleRate*t)),o=s.createBuffer(1,r,s.sampleRate),c=o.getChannelData(0);for(let p=0;p<r;p+=1)c[p]=(Math.random()*2-1)*(1-p/r);const l=s.createBufferSource();l.buffer=o;const u=s.createBiquadFilter();u.type="bandpass",u.frequency.value=a,u.Q.value=1.4;const f=s.createGain(),d=s.currentTime+Math.max(0,e);f.gain.setValueAtTime(i,d),f.gain.exponentialRampToValueAtTime(1e-4,d+t),l.connect(u),u.connect(f),f.connect(this.masterGain),l.start(d),l.stop(d+t+.02)}_playSample(e,t=0,i,a=1){const s=this.samples.get(e);if(!s)return!1;this.mechanical?.stop();const r=this.ctx.createBufferSource(),o=this.ctx.createGain();return this.mechanical=r,r.buffer=s,o.gain.value=a,r.connect(o),o.connect(this.masterGain),r.onended=()=>{this.mechanical===r&&(this.mechanical=null)},r.start(0,t,i??s.duration),!0}play(e,t){const i=this.ctx;if(!(!this.enabled||!i||i.state!=="running")){if(e==="secret"||e.startsWith("star-")){(e==="secret"?[392,523.25,659.25,1046.5]:e==="star-5"?[1174.66,987.77,1174.66,1567.98,2093]:[[523.25,659.25,783.99,987.77,1174.66][Number(e.slice(-1))-1]]).forEach((r,o)=>{this._tone({freqHz:r,wave:"triangle",gain:.23,durationSec:.46,startOffsetSec:o*.098}),this._tone({freqHz:r*2.002,wave:"sine",gain:.053,durationSec:.23,startOffsetSec:o*.098})});return}switch(e){case"static":{this._noiseBurst({durationSec:.14,gain:.045,filterFreqHz:2200});break}case"boot":case"logo":{const a=e==="logo"?.24*(t??825)/825:1;if(i.state==="suspended")break;[698,880,1047,698,880,1047,466].forEach((s,r)=>{const o=r*.049*a,c=(r===6?2.1:.69)*a;this._tone({freqHz:s,startOffsetSec:o,durationSec:c,gain:.27,wave:"triangle"}),this._tone({freqHz:s*2.002,startOffsetSec:o,durationSec:c*.71,gain:.062,wave:"sine"})});break}case"confirm":if(i.state==="running")for(const[a,s]of[[2093,.29],[4186,.082],[6278,.023]])this._tone({freqHz:a,gain:s,durationSec:1.45,wave:"sine"});break;case"not-again":return this._playSample(this.lineSample)?this.samples.get(this.lineSample).duration*1e3:0;case"breath":if(this._playSample(this.breathSample))break;this._noiseBurst({durationSec:.42,gain:.115,filterFreqHz:1350});break;case"hover":{const a=performance.now();if(a-this.lastHoverAt<55)return;this.lastHoverAt=a,this._noiseBurst({durationSec:.022,gain:.04,filterFreqHz:3200}),this._tone({freqHz:720,endFreqHz:980,durationSec:.03,gain:.065,wave:"triangle"});break}case"select":{this._tone({freqHz:340,endFreqHz:620,durationSec:.075,gain:.09,wave:"triangle"}),this._noiseBurst({startOffsetSec:.02,durationSec:.04,gain:.03,filterFreqHz:1500});break}case"slide":{this._playSample("cartridge",0,.25,.59)||this._noiseBurst({durationSec:.11,gain:.07,filterFreqHz:1300});break}case"insert":{if(this._playSample("cartridge",.25,.25,.98))break;this._noiseBurst({durationSec:.055,gain:.05,filterFreqHz:950}),this._tone({freqHz:220,endFreqHz:110,startOffsetSec:.04,durationSec:.05,gain:.14,wave:"square"});break}case"seat":case"latch":{this._noiseBurst({durationSec:.035,gain:.09,filterFreqHz:1400}),this._tone({freqHz:160,endFreqHz:72,durationSec:.055,gain:.19,wave:"square"}),this._tone({freqHz:1320,endFreqHz:1760,startOffsetSec:.045,durationSec:.045,gain:.07,wave:"triangle"});break}case"eject":case"browse":{if(e==="eject"&&this._playSample("cartridge",.5,.56,.93))break;this._tone({freqHz:240,endFreqHz:520,durationSec:.065,gain:.09,wave:"triangle"}),this._noiseBurst({durationSec:.03,gain:.04,filterFreqHz:2400});break}case"shutter":{this._tone({freqHz:1240,endFreqHz:310,durationSec:.048,gain:.12,wave:"sawtooth"}),this._tone({freqHz:880,endFreqHz:1320,startOffsetSec:.05,durationSec:.055,gain:.08,wave:"triangle"});break}case"page":case"open":{this._tone({freqHz:880,endFreqHz:1318.5,durationSec:.055,gain:.1,wave:"triangle"});break}case"back":case"return":{this._tone({freqHz:587.33,endFreqHz:392,durationSec:.075,gain:.1,wave:"triangle"});break}case"toggle":case"switch":{this._tone({freqHz:760,durationSec:.032,gain:.07,wave:"square"});break}}}}dispose(){this.previewId++,this.ctx&&(this.samples=new Map,this.mechanical=null,this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null)}}function ct(n,e="",t=!1,i=null){if(!n?.src)return"";const a=e||n.caption||"Image";return`<figure class="work-figure">
    <button type="button" class="frame" ${i?.src?`data-original="${Dt(xi(i.src))}"`:""} data-frame="${Dt(a)}" aria-label="Enlarge ${Dt(a)}">
      <img src="${Dt(xi(n.src))}" alt="${Dt(n.caption||a)}" loading="${t?"eager":"lazy"}" decoding="async">
    </button>
    <figcaption>${Dt(a)}</figcaption>
  </figure>`}const Qn=n=>`<h2 class="chapter">${Dt(n)}</h2>`,vn=(n,e="")=>`<div class="work-gallery-grid ${e}">${n.join("")}</div>`;function Bp(n,e,t,i){const{gallery:a=[],summary:s="",detail:r=""}=n,o={src:n.image||n.landscape,caption:n.imageAlt||n.title},c=`<div class="work-copy">
    <p class="summary">${Dt(s)}</p>
    ${i?`<p class="tag-row">${i}</p>`:""}
    ${t?`<div class="cta-row">${t}</div>`:""}
  </div>`,l=r&&r!==s?`<p class="explanation">${Dt(r)}</p>`:"";switch(n.id){case"wastescape":return`<div class="work-lead">
          ${ct(o,"Field Instrument · HUD",!0,a[0])}
          <div>${c}${l}</div>
        </div>
        ${Qn("Design studies")}
        ${vn([ct(a[2],"Robot OS · HUD"),ct(a[1],"Backpack"),ct(a[3],"Exhibition cover")],"studies")}`;case"beaver-world":return`<div class="work-lead">
          <div class="work-media">${e}</div>${c}
        </div>
        ${Qn("After the wildfire")}
        ${vn([ct(a[2],"01   Burned riverbank"),ct(a[3],"02   First regrowth"),ct(a[4],"03   Shrubs return"),ct(a[5],"04   Wetland")],"cycles")}
        ${Qn("Vegetation and performance")}${l}
        ${vn([ct(a[1],"Burnt forest"),ct(a[6],"All four cycles")])}
        ${ct(a[0],"Main menu")}`;case"destination-imagination":return`${vn([ct(a[0],"On stage",!0),ct(a[4],"In the headset",!0)],"paired")}
        <div class="work-notes">${c}${l}</div>
        ${Qn("SCAD Day 2018")}
        ${vn([ct(a[3],"Exhibition entrance"),ct(a[1],"Performer on stage")])}
        ${vn([ct(a[2],"Stage lighting"),ct(o,"Live show")],"inventory")}`;case"material-transition-study":return`${vn([ct(a[1],"Rusted",!0),ct(a[2],"Transition",!0),ct(a[3],"New",!0)],"states")}
        <div class="work-notes">${c}${l}</div>
        ${Qn("Surface study")}${vn([ct(a[0],"Model sheet"),ct(a[5],"Scene")])}
        ${Qn("Unreal Engine 4")}${ct(a[4],"Material graph")}`;default:return`<div class="work-lead"><div>${e||ct(o,n.title,!0)}</div>
        <div>${c}${l}</div></div>${vn(a.map(u=>ct(u)))}`}}function kp(n,e){const t=[...e.querySelectorAll("[data-frame]")];if(!t.length)return null;const i=document.createElement("div");i.className="frame-viewer",i.hidden=!0,i.innerHTML=`<div class="viewer-stage"><button type="button" class="magnify" aria-label="Zoom in"><img alt=""></button></div>
    <div class="viewer-controls">
      <button class="previous" type="button" aria-label="Previous image"></button>
      <span aria-live="polite"></span>
      <button class="next" type="button" aria-label="Next image"></button>
      <button class="leave" type="button"><i>B</i> <span>Back</span></button>
    </div>`,e.append(i);const[a,s]=e.children,r=i.querySelector(".viewer-stage"),o=i.querySelector(".magnify"),c=o.querySelector("img");let l,u,f;function d(b){r.classList.toggle("zoomed",b),o.setAttribute("aria-label",b?"Zoom out":"Zoom in"),r.scrollLeft=(r.scrollWidth-r.clientWidth)/2,r.scrollTop=(r.scrollHeight-r.clientHeight)/2}function p(b){if(i.hidden)return;l=(b+t.length)%t.length;const v=t[l],m=v.querySelector("img");c.src=v.dataset.original||m.src,c.alt=m.alt,i.querySelector("span").textContent=`${l+1} / ${t.length}   ${v.dataset.frame}`,d(!1),o.focus({preventScroll:!0})}function h(){i.hidden=!0,a.hidden=s.hidden=!1,n.scrollTop=f,u.focus({preventScroll:!0})}return t.forEach((b,v)=>{b.onclick=()=>{u=b,f=n.scrollTop,s.querySelector("video")?.pause(),a.hidden=s.hidden=!0,i.hidden=!1,n.scrollTop=0,p(v)}}),i.querySelector(".previous").onclick=()=>p(l-1),i.querySelector(".next").onclick=()=>p(l+1),i.querySelector(".leave").onclick=h,o.onclick=()=>d(!r.classList.contains("zoomed")),c.onload=()=>{i.hidden||d(r.classList.contains("zoomed"))},b=>{if(i.hidden)return!1;if(b==="BtnB")h();else if(b==="BtnA")o.click();else if(b==="Right"||b==="Left")p(l+(b==="Right"?1:-1));else if(b==="Down"||b==="Up")r.scrollBy({top:(b==="Down"?1:-1)*r.clientHeight*.5});else return!1;return!0}}class Gp{constructor(e,t,{reducedMotion:i=!1,onClose:a}={}){this.dialog=e,this.shell=t,this.reducedMotion=i,this.onClose=a,this.currentWorkId=null,this.dialog.addEventListener("close",()=>{if(this.dialog.open)return;this._pauseAndClearMedia(),this.dialog.returnValue="";const s=this.currentWorkId;this.currentWorkId=null,this.onClose?.(s)})}setReducedMotion(e){this.reducedMotion=!!e}_pauseAndClearMedia(){this.viewer=null;const e=this.shell.querySelector("video");e&&(e.pause(),e.removeAttribute("src"),e.replaceChildren(),e.load()),this.shell.innerHTML=""}open(e,t=[]){if(!e)return;this._pauseAndClearMedia(),this.currentWorkId=e.id,this.dialog.scrollTop=0;const i=(e.tags||[]).map(l=>`<span>${Dt(l)}</span>`).join(" · "),a=t.map((l,u)=>l.workId===e.id?`<a class="btn-primary" href="#paper/${u}" data-related title="${Dt(l.title)}">Related paper</a>`:"").join(""),s=(e.links||[]).map(l=>`
        <a class="btn-primary" href="${xi(l.href)}" target="_blank" rel="noopener">
          ${Dt(l.label)}
        </a>
      `).join("")+a,r=e.video?`<div class="work-video-wrap">
      <video controls muted playsinline loop preload="metadata" class="picked"
        width="${Number(e.video.width||1280)}" height="${Number(e.video.height||720)}"
        aria-label="${Dt(e.video.ariaLabel||e.title)}"
        poster="${xi(e.video.poster||e.image||"")}"
        src="${xi(e.video.src)}"></video></div>`:"";this.shell.dataset.project=e.id,this.shell.style.setProperty("--work-accent",e.accentColor||"#4c3fd4"),this.shell.innerHTML=`
      <div class="work-dialog-header">
        <div>
          <p class="section-eyebrow">${Dt(e.subtitle||e.category||"Selected Work")}</p>
          <h1 id="work-dialog-title" tabindex="-1">${Dt(e.title)}</h1>
        </div>
        ${Ql}
        <form method="dialog">
          <button type="submit" value="close" class="reader-close-btn" autofocus aria-label="Close ${Dt(e.title)} details">
            <i>B</i> <span>Back</span>
          </button>
        </form>
      </div>
      <div class="work-dialog-body">
        ${Bp(e,r,s,i)}
      </div>
    `,this.viewer=kp(this.dialog,this.shell);const o=this.shell.querySelectorAll(".frame,video,.btn-primary");for(const l of o)l.addEventListener("focus",()=>{for(const u of o)u.classList.toggle("picked",u===l)});if(!this.dialog.open){this.dialog.show(),this.dialog.scrollTop=0;const l=this.shell.querySelector(".frame,video,.btn-primary");(l?.matches("video")?this.shell.querySelector("h1"):l)?.focus({preventScroll:!0})}const c=this.shell.querySelector("video");c&&!this.reducedMotion&&(c.muted=!0,c.play().catch(()=>{}))}close(){this.dialog.open&&this.dialog.close()}}const fa="UUDDLRLRBABA",Hp={Up:"U",Down:"D",Left:"L",Right:"R",BtnB:"B",BtnA:"A"},vr=7e3;function zp({host:n,control:e,announce:t,audio:i,state:a}){const s=n.querySelector(".reader-surface");let r="",o=0,c=null;function l(){if(r="",!c)return;const{panel:d,game:p,focus:h}=c;c=null,p?.stop(),d.remove(),s.inert=!1,h?.isConnected&&h.focus({preventScroll:!0})}async function u(){const d=document.createElement("section");d.id="star-ferry",d.setAttribute("aria-label","Star Ferry"),d.tabIndex=-1;const p=c={panel:d,focus:document.activeElement};i.play("secret");try{const{startFerry:h}=await Cr(async()=>{const{startFerry:b}=await import("./starFerry-DEFtG0nt.js");return{startFerry:b}},__vite__mapDeps([0,1,2]),import.meta.url);if(p!==c)return;s.inert=!0,n.append(d),p.game=h({panel:d,control:e,state:a,audio:i,announce:t}),d.focus({preventScroll:!0})}catch(h){if(p!==c)return;s.inert=!0,d.className="game ferry-error",d.innerHTML=`<p>Star Ferry couldn’t load.</p>
        <div class="commands"><button data-key="BtnA"><i>A</i><span>Reload page</span></button>
        <button data-key="BtnB"><i>B</i><span>Back</span></button></div>`,p.failed=!0;for(const b of d.querySelectorAll("button"))b.onclick=()=>e(b.dataset.key);n.append(d),d.focus({preventScroll:!0}),t("Unable to load Star Ferry. A reloads the page, B returns to the menu."),console.error(h)}}function f(d,p=!1){if(c)return d==="BtnB"||d==="BtnSelect"?(l(),i.play("return"),t("Back to main menu.")):c.failed&&d==="BtnA"&&!p?location.reload():c.game?.press(d),!0;if(p)return!1;const h=performance.now();for(h-o>vr&&(r=""),o=h,r+=Hp[d]||"-";!fa.startsWith(r);)r=r.slice(1);return r===fa?(r="",u(),!0):r.length>=9?(i.play("hover"),!0):!1}return{press:f,reset:l,get active(){return!!c},get expectsA(){return fa[r.length]==="A"&&performance.now()-o<=vr}}}function po(n,e,t,i){const s=new Float32Array(65),r=new J,o=new Float32Array(8),c=[e.min.x,e.max.x].flatMap(d=>[e.min.y,e.max.y].map(p=>[d,p]));for(let d=0;d<=64;d++){i(d/64),n.updateMatrix();let p=0,h=0;for(const[b,v]of c){r.set(b,v,0).applyMatrix4(n.matrix).project(t);const m=r.x*t.aspect;p+=(m-o[h])**2+(r.y-o[h+1])**2,o[h++]=m,o[h++]=r.y}d&&(s[d]=s[d-1]+Math.sqrt(p)*.25)}const l=s[64],u=We(1-l/1.25,.18,.5);function f(d){return d>.5?1-f(1-d):d>=u?(d-u*.5)/(1-u):.5*(d-u/Math.PI*Math.sin(Math.PI*d/u))/(1-u)}return d=>{const p=l*f(d);let h=1;for(;h<64&&s[h]<p;)h++;const b=(p-s[h-1])/Math.max(1e-6,s[h]-s[h-1]);i((h-1+b)/64)}}function _r(n,e){const{shelf:t,camera:i,consoleRig:a}=n,s=t.flyingGroup,r=a.getSlotMount(),{seatedScale:o,seatedOffsetZ:c}=r.userData,l=new J(0,.155*o,c);a.root.worldToLocal(r.localToWorld(l)),l.multiplyScalar(n._targetConsoleScale).applyEuler(n._targetConsoleRot).add(n._targetConsolePos);const u=r.getWorldScale(new J).x/a.root.scale.x*n._targetConsoleScale*o,{startPos:f,startRot:d,startScale:p,consolePitchRad:h}=e;return po(s,t.cardBounds,i,b=>{const v=Math.sin(Math.PI*b);s.position.lerpVectors(f,l,b),s.position.z+=.31*v,s.rotation.set(Ae(d.x,h,b),Ae(d.y,Math.PI,b),d.z*(1-b)),s.scale.setScalar(Ae(p,u,b)),t._clearRail(s,We((s.position.z-.01)/.2,0,1))})}function xr(n,e){if(e===Jl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ba||e===$r){let t=n.getIndex();if(t===null){const r=[],o=n.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,a=[];if(e===ba)for(let r=1;r<=i;r++)a.push(t.getX(0)),a.push(t.getX(r)),a.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(a.push(t.getX(r)),a.push(t.getX(r+1)),a.push(t.getX(r+2))):(a.push(t.getX(r+2)),a.push(t.getX(r+1)),a.push(t.getX(r)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(a),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Vp(n){const e=new Map,t=new Map,i=n.clone();return mo(n,i,function(a,s){e.set(s,a),t.set(a,s)}),i.traverse(function(a){if(!a.isSkinnedMesh)return;const s=a,r=e.get(a),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function mo(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)mo(n.children[i],e.children[i],t)}class ka extends ec{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kp(t)}),this.register(function(t){return new Zp(t)}),this.register(function(t){return new am(t)}),this.register(function(t){return new sm(t)}),this.register(function(t){return new rm(t)}),this.register(function(t){return new $p(t)}),this.register(function(t){return new Qp(t)}),this.register(function(t){return new Jp(t)}),this.register(function(t){return new em(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new tm(t)}),this.register(function(t){return new jp(t)}),this.register(function(t){return new im(t)}),this.register(function(t){return new nm(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new Sr(t,ke.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Sr(t,ke.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new om(t)})}load(e,t,i,a){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=Si.extractUrlBase(e);r=Si.resolveURL(l,this.path)}else r=Si.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){a?a(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Qr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,r,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,a){let s;const r={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===go){try{r[ke.KHR_BINARY_GLTF]=new lm(e)}catch(f){a&&a(f);return}s=JSON.parse(r[ke.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Mm(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,r[f.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const f=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(f){case ke.KHR_MATERIALS_UNLIT:r[f]=new qp;break;case ke.KHR_DRACO_MESH_COMPRESSION:r[f]=new cm(s,this.dracoLoader);break;case ke.KHR_TEXTURE_TRANSFORM:r[f]=new dm;break;case ke.KHR_MESH_QUANTIZATION:r[f]=new fm;break;default:d.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(i,a)}parseAsync(e,t){const i=this;return new Promise(function(a,s){i.parse(e,t,a,s)})}}function Wp(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function xt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Xp{constructor(e){this.parser=e,this.name=ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let a=t.cache.get(i);if(a)return a;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const u=new Ee(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],sn);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new In(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new nc(u),l.distance=f;break;case"spot":l=new tc(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),dn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),a=Promise.resolve(l),t.cache.add(i,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}}class qp{constructor(){this.name=ke.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,i){const a=[];e.color=new Ee(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],sn),e.opacity=r[3]}s.baseColorTexture!==void 0&&a.push(i.assignTexture(e,"map",s.baseColorTexture,Qt))}return Promise.all(a)}}class Yp{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class Kp{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(s,s)}return Promise.all(a)}}class Zp{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class jp{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(a)}}class $p{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SHEEN}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],sn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Qt)),i.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(a)}}class Qp{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(a)}}class Jp{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_VOLUME}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const s=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(s[0],s[1],s[2],sn),Promise.all(a)}}class em{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_IOR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class tm{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const s=i.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(s[0],s[1],s[2],sn),i.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Qt)),Promise.all(a)}}class nm{constructor(e){this.parser=e,this.name=ke.EXT_MATERIALS_BUMP}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(a)}}class im{constructor(e){this.parser=e,this.name=ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return xt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){const i=xt(this.parser,e,this.name);if(i===null)return Promise.resolve();const a=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(a)}}class am{constructor(e){this.parser=e,this.name=ke.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,a=i.textures[e];if(!a.extensions||!a.extensions[this.name])return null;const s=a.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class sm{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=a.images[r.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,r.source,c)}}class rm{constructor(e){this.parser=e,this.name=ke.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,a=i.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=a.images[r.source];let c=i.textureLoader;if(o.uri){const l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,r.source,c)}}class Sr{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=a.byteOffset||0,l=a.byteLength||0,u=a.count,f=a.byteStride,d=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(u,f,d,a.mode,a.filter).then(function(p){return p.buffer}):r.ready.then(function(){const p=new ArrayBuffer(u*f);return r.decodeGltfBuffer(new Uint8Array(p),u,f,d,a.mode,a.filter),p})})}else return null}}class om{constructor(e){this.name=ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const l of a.primitives)if(l.mode!==Wt.TRIANGLES&&l.mode!==Wt.TRIANGLE_STRIP&&l.mode!==Wt.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=i.extensions[this.name].attributes,o=[],c={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],d=l[0].count,p=[];for(const h of f){const b=new Nt,v=new J,m=new Na,E=new J(1,1,1),y=new ic(h.geometry,h.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&v.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&E.fromBufferAttribute(c.SCALE,w),y.setMatrixAt(w,b.compose(v,m,E));for(const w in c)if(w==="_COLOR_0"){const R=c[w];y.instanceColor=new ac(R.array,R.itemSize,R.normalized)}else w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"&&h.geometry.setAttribute(w,c[w]);Jr.prototype.copy.call(y,h),this.parser.assignFinalMaterial(y),p.push(y)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const go="glTF",mi=12,Mr={JSON:1313821514,BIN:5130562};class lm{constructor(e){this.name=ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,mi),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==go)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-mi,s=new DataView(e,mi);let r=0;for(;r<a;){const o=s.getUint32(r,!0);r+=4;const c=s.getUint32(r,!0);if(r+=4,c===Mr.JSON){const l=new Uint8Array(e,mi+r,o);this.content=i.decode(l)}else if(c===Mr.BIN){const l=mi+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class cm{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(const u in r){const f=wa[u]||u.toLowerCase();o[f]=r[u]}for(const u in e.attributes){const f=wa[u]||u.toLowerCase();if(r[u]!==void 0){const d=i.accessors[e.attributes[u]],p=ti[d.componentType];l[f]=p.name,c[f]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(f,d){a.decodeDracoFile(u,function(p){for(const h in p.attributes){const b=p.attributes[h],v=c[h];v!==void 0&&(b.normalized=v)}f(p)},o,l,sn,d)})})}}class dm{constructor(){this.name=ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class fm{constructor(){this.name=ke.KHR_MESH_QUANTIZATION}}class vo extends xc{constructor(e,t,i,a){super(e,t,i,a)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let r=0;r!==a;r++)t[r]=i[s+r];return t}interpolate_(e,t,i,a){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=a-t,f=(i-t)/u,d=f*f,p=d*f,h=e*l,b=h-l,v=-2*p+3*d,m=p-d,E=1-v,y=m-d+f;for(let w=0;w!==o;w++){const R=r[b+w+o],T=r[b+w+c]*u,P=r[h+w+o],x=r[h+w]*u;s[w]=E*R+y*T+v*P+m*x}return s}}const um=new Na;class hm extends vo{interpolate_(e,t,i,a){const s=super.interpolate_(e,t,i,a);return um.fromArray(s).normalize().toArray(s),s}}const Wt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ti={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},br={9728:xn,9729:Ct,9984:Lr,9985:Li,9986:gi,9987:tn},Er={33071:ki,33648:Dr,10497:Xn},ua={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},An={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pm={CUBICSPLINE:void 0,LINEAR:to,STEP:vc},ha={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mm(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qt})),n.DefaultMaterial}function On(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function dn(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gm(n,e,t){let i=!1,a=!1,s=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(a=!0),f.COLOR_0!==void 0&&(s=!0),i&&a&&s)break}if(!i&&!a&&!s)return Promise.resolve(n);const r=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(i){const d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):n.attributes.position;r.push(d)}if(a){const d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):n.attributes.normal;o.push(d)}if(s){const d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],d=l[2];return i&&(n.morphAttributes.position=u),a&&(n.morphAttributes.normal=f),s&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function vm(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _m(n){let e;const t=n.extensions&&n.extensions[ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pa(t.attributes):e=n.indices+":"+pa(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,a=n.targets.length;i<a;i++)e+=":"+pa(n.targets[i]);return e}function pa(n){let e="";const t=Object.keys(n).sort();for(let i=0,a=t.length;i<a;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Aa(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xm(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Sm=new Nt;class Mm{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);a=i&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||s&&r<98?this.textureLoader=new Ua(this.options.manager):this.textureLoader=new sc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:i,userData:{}};return On(s,o,a),dn(o,a),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){const r=t[a].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let a=0,s=e.length;a<s;a++){const r=e[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const a=i.clone(),s=(r,o)=>{const c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(const[l,u]of r.children.entries())s(u,o.children[l])};return s(i,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=e(t[i]);if(a)return a}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const s=e(t[a]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let a=this.cache.get(i);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(i,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ke.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(s,r){i.load(Si.resolveURL(t.uri,a.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+a)})}loadAccessor(e){const t=this,i=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){const r=ua[a.type],o=ti[a.componentType],c=a.normalized===!0,l=new o(a.count*r);return Promise.resolve(new nn(l,r,c))}const s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(r){const o=r[0],c=ua[a.type],l=ti[a.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,d=a.byteOffset||0,p=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,h=a.normalized===!0;let b,v;if(p&&p!==f){const m=Math.floor(d/p),E="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+m+":"+a.count;let y=t.cache.get(E);y||(b=new l(o,m*p,a.count*p/u),y=new rc(b,p/u),t.cache.add(E,y)),v=new _c(y,c,d%p/u,h)}else o===null?b=new l(a.count*c):b=new l(o,d,a.count*c),v=new nn(b,c,h);if(a.sparse!==void 0){const m=ua.SCALAR,E=ti[a.sparse.indices.componentType],y=a.sparse.indices.byteOffset||0,w=a.sparse.values.byteOffset||0,R=new E(r[1],y,a.sparse.count*m),T=new l(r[2],w,a.sparse.count*c);o!==null&&(v=new nn(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let P=0,x=R.length;P<x;P++){const A=R[P];if(v.setX(A,T[P*c]),c>=2&&v.setY(A,T[P*c+1]),c>=3&&v.setZ(A,T[P*c+2]),c>=4&&v.setW(A,T[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=h}return v})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,r=t.images[s];let o=this.textureLoader;if(r.uri){const c=i.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const a=this,s=this.json,r=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=r.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(s.samplers||{})[r.sampler]||{};return u.magFilter=br[d.magFilter]||Ct,u.minFilter=br[d.minFilter]||tn,u.wrapS=Er[d.wrapS]||Xn,u.wrapT=Er[d.wrapT]||Xn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==xn&&u.minFilter!==Ct,a.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const i=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const r=a.images[e],o=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=i.getDependency("bufferView",r.bufferView).then(function(f){l=!0;const d=new Blob([f],{type:r.mimeType});return c=o.createObjectURL(d),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let h=d;t.isImageBitmapLoader===!0&&(h=function(b){const v=new Ma(b);v.needsUpdate=!0,d(v)}),t.load(Si.resolveURL(f,s.path),h,void 0,p)})}).then(function(f){return l===!0&&o.revokeObjectURL(c),dn(f,r),f.userData.mimeType=r.mimeType||xm(r.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,i,a){const s=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),s.extensions[ke.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(r);r=s.extensions[ke.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,c)}}return a!==void 0&&(r.colorSpace=a),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new oc,aa.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new lc,aa.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(a||s||r){let o="ClonedMaterial:"+i.uuid+":";a&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),s&&(c.vertexColors=!0),r&&(c.flatShading=!0),a&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Et}loadMaterial(e){const t=this,i=this.json,a=this.extensions,s=i.materials[e];let r;const o={},c=s.extensions||{},l=[];if(c[ke.KHR_MATERIALS_UNLIT]){const f=a[ke.KHR_MATERIALS_UNLIT];r=f.getMaterialType(),l.push(f.extendParams(o,s,t))}else{const f=s.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){const d=f.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],sn),o.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Qt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Xt);const u=s.alphaMode||ha.OPAQUE;if(u===ha.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===ha.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Yt&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new je(1,1),s.normalTexture.scale!==void 0)){const f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&r!==Yt&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Yt){const f=s.emissiveFactor;o.emissive=new Ee().setRGB(f[0],f[1],f[2],sn)}return s.emissiveTexture!==void 0&&r!==Yt&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Qt)),Promise.all(l).then(function(){const f=new r(o);return s.name&&(f.name=s.name),dn(f,s),t.associations.set(f,{materials:e}),s.extensions&&On(a,f,s),f})}createUniqueName(e){const t=cc.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,a=this.primitiveCache;function s(o){return i[ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Tr(c,o,t)})}const r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=_m(l),f=a[u];if(f)r.push(f.promise);else{let d;l.extensions&&l.extensions[ke.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Tr(new ci,l,t),a[u]={primitive:l,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){const t=this,i=this.json,a=this.extensions,s=i.meshes[e],r=s.primitives,o=[];for(let c=0,l=r.length;c<l;c++){const u=r[c].material===void 0?mm(this.cache):this.getDependency("material",r[c].material);o.push(u)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let p=0,h=u.length;p<h;p++){const b=u[p],v=r[p];let m;const E=l[p];if(v.mode===Wt.TRIANGLES||v.mode===Wt.TRIANGLE_STRIP||v.mode===Wt.TRIANGLE_FAN||v.mode===void 0)m=s.isSkinnedMesh===!0?new dc(b,E):new qe(b,E),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),v.mode===Wt.TRIANGLE_STRIP?m.geometry=xr(m.geometry,$r):v.mode===Wt.TRIANGLE_FAN&&(m.geometry=xr(m.geometry,ba));else if(v.mode===Wt.LINES)m=new fc(b,E);else if(v.mode===Wt.LINE_STRIP)m=new uc(b,E);else if(v.mode===Wt.LINE_LOOP)m=new hc(b,E);else if(v.mode===Wt.POINTS)m=new eo(b,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(m.geometry.morphAttributes).length>0&&vm(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),dn(m,s),v.extensions&&On(a,m,v),t.assignFinalMaterial(m),f.push(m)}for(let p=0,h=f.length;p<h;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return s.extensions&&On(a,f[0],s),f[0];const d=new It;s.extensions&&On(a,d,s),t.associations.set(d,{meshes:e});for(let p=0,h=f.length;p<h;p++)d.add(f[p]);return d})}loadCamera(e){let t;const i=this.json.cameras[e],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ei(pn.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new Wi(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),dn(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let a=0,s=t.joints.length;a<s;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const s=a.pop(),r=a,o=[],c=[];for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f){o.push(f);const d=new Nt;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new pc(o,c)})}loadAnimation(e){const t=this.json,i=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,r=[],o=[],c=[],l=[],u=[];for(let f=0,d=a.channels.length;f<d;f++){const p=a.channels[f],h=a.samplers[p.sampler],b=p.target,v=b.node,m=a.parameters!==void 0?a.parameters[h.input]:h.input,E=a.parameters!==void 0?a.parameters[h.output]:h.output;b.node!==void 0&&(r.push(this.getDependency("node",v)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",E)),l.push(h),u.push(b))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const d=f[0],p=f[1],h=f[2],b=f[3],v=f[4],m=[];for(let y=0,w=d.length;y<w;y++){const R=d[y],T=p[y],P=h[y],x=b[y],A=v[y];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();const F=i._createAnimationTracks(R,T,P,x,A);if(F)for(let I=0;I<F.length;I++)m.push(F[I])}const E=new mc(s,void 0,m);return dn(E,a),E})}createNodeMesh(e){const t=this.json,i=this,a=t.nodes[e];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(s){const r=i._getNodeRef(i.meshCache,a.mesh,s);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=a.weights.length;c<l;c++)o.morphTargetInfluences[c]=a.weights[c]}),r})}loadNode(e){const t=this.json,i=this,a=t.nodes[e],s=i._loadNodeShallow(e),r=[],o=a.children||[];for(let l=0,u=o.length;l<u;l++)r.push(i.getDependency("node",o[l]));const c=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([s,Promise.all(r),c]).then(function(l){const u=l[0],f=l[1],d=l[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Sm)});for(let p=0,h=f.length;p<h;p++)u.add(f[p]);if(u.userData.pivot!==void 0&&f.length>0){const p=u.userData.pivot,h=f[0];u.pivot=new J().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],h.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?a.createUniqueName(s.name):"",o=[],c=a._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(a.getDependency("camera",s.camera).then(function(l){return a._getNodeRef(a.cameraCache,s.camera,l)})),a._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new gc:l.length>1?u=new It:l.length===1?u=l[0]:u=new Jr,u!==l[0])for(let f=0,d=l.length;f<d;f++)u.add(l[f]);if(s.name&&(u.userData.name=s.name,u.name=r),dn(u,s),s.extensions&&On(i,u,s),s.matrix!==void 0){const f=new Nt;f.fromArray(s.matrix),u.applyMatrix4(f)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!a.associations.has(u))a.associations.set(u,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){const f=a.associations.get(u);a.associations.set(u,{...f})}return a.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],a=this,s=new It;i.name&&(s.name=a.createUniqueName(i.name)),dn(s,i),i.extensions&&On(t,s,i);const r=i.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(a.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++){const d=c[u];d.parent!==null?s.add(Vp(d)):s.add(d)}const l=u=>{const f=new Map;for(const[d,p]of a.associations)(d instanceof aa||d instanceof Ma)&&f.set(d,p);return u.traverse(d=>{const p=a.associations.get(d);p!=null&&f.set(d,p)}),f};return a.associations=l(s),s})}_createAnimationTracks(e,t,i,a,s){const r=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}An[s.path]===An.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(An[s.path]){case An.weights:u=Vs;break;case An.rotation:u=Ws;break;case An.translation:case An.scale:u=zs;break;default:switch(i.itemSize){case 1:u=Vs;break;case 2:case 3:default:u=zs;break}break}const f=a.interpolation!==void 0?pm[a.interpolation]:to,d=this._getArrayFromAccessor(i);for(let p=0,h=c.length;p<h;p++){const b=new u(c[p]+"."+An[s.path],t.array,d,f);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),r.push(b)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Aa(t.constructor),a=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)a[s]=t[s]*i;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const a=this instanceof Ws?hm:vo;return new a(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function bm(n,e,t){const i=e.attributes,a=new en;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(a.set(new J(c[0],c[1],c[2]),new J(l[0],l[1],l[2])),o.normalized){const u=Aa(ti[o.componentType]);a.min.multiplyScalar(u),a.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new J,c=new J;for(let l=0,u=s.length;l<u;l++){const f=s[l];if(f.POSITION!==void 0){const d=t.json.accessors[f.POSITION],p=d.min,h=d.max;if(p!==void 0&&h!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(h[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(h[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(h[2]))),d.normalized){const b=Aa(ti[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}n.boundingBox=a;const r=new Sc;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,n.boundingSphere=r}function Tr(n,e,t){const i=e.attributes,a=[];function s(r,o){return t.getDependency("accessor",r).then(function(c){n.setAttribute(o,c)})}for(const r in i){const o=wa[r]||r.toLowerCase();o in n.attributes||a.push(s(i[r],o))}if(e.indices!==void 0&&!n.index){const r=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});a.push(r)}return dt.workingColorSpace!==sn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),dn(n,e),bm(n,e,t),Promise.all(a).then(function(){return e.targets!==void 0?gm(n,e.targets,t):n})}class Em{constructor(){this.cache=new Map,this.width=512,this.height=256}getTexture(e){const t=this._makeKey(e),i=this.cache.get(t);if(i)return i;const a=document.createElement("canvas");a.width=this.width,a.height=this.height;const s=a.getContext("2d",{alpha:!1});this._drawLabel(s,e);const r=new di(a);if(r.flipY=!1,r.colorSpace=Qt,r.anisotropy=4,r.magFilter=Ct,r.minFilter=tn,r.needsUpdate=!0,e.sticker||e.image){const o=new Image;o.onload=()=>{this.cache.get(t)===r&&(this._drawLabel(s,e,o),r.needsUpdate=!0)},o.src=e.sticker?wi(e.sticker):e.image}return this.cache.set(t,r),r}retainOnly(e){const t=new Set(e.map(i=>this._makeKey(i)));for(const[i,a]of this.cache.entries())t.has(i)||(a.dispose(),this.cache.delete(i))}_makeKey(e){return[e.id||"",e.image||"",e.sticker||"",e.code||"",e.title||"",e.subtitle||"",e.category||"",e.year||"",e.accentColor||"",e.doiDisplay||"",e.badge||""].join("|")}_drawLabel(e,t,i){if(t.sticker&&i){e.save(),e.drawImage(i,0,0,512,256);const f=t.id==="contact"||t.id==="cv";e.fillStyle=f?"#071739":"#fff5d6",e.shadowColor=f?"#fffff0":"#171125",e.shadowBlur=2,e.font="italic 900 16px Arial Black, sans-serif",e.fillText("SUNAMI",13,19),e.textAlign="right",e.font="bold 16px Consolas, monospace",e.fillText(t.code,499,19),e.font="bold 13px Arial, sans-serif",e.fillText("© Z. SUN",499,247),e.restore();return}const a={about:["#ffb5bc","#a23f76"],research:["#9be4ff","#1553c8"],cv:["#abffbd","#068577"],works:["#ffd36d","#e44920"]},[s,r]=a[t.id]||["#ffeab0",t.accentColor],o="#16142b";if(e.save(),e.fillStyle=r,e.fillRect(0,0,512,256),i){const f=Math.max(512/i.width,256/i.height);e.drawImage(i,(512-i.width*f)/2,(256-i.height*f)/2,i.width*f,i.height*f)}else if(t.id==="about")e.save(),e.scale(1.72,1.45),Oc(e.canvas),e.restore();else{e.strokeStyle=s,e.lineWidth=9,e.save(),e.translate(380,120),e.rotate(-.32);for(let f=0;f<10;f++)e.beginPath(),t.id==="research"?e.ellipse(0,0,58,164,f*.32,0,Math.PI*2):t.id==="cv"?e.rect(-110+f*13,-146+f*11,166,207):e.rect(-102,-102,204,204),e.stroke(),t.id!=="research"&&t.id!=="cv"&&(e.scale(.87,.87),e.rotate(.21));e.restore()}const c=e.createLinearGradient(0,0,0,256);c.addColorStop(0,"#09081811"),c.addColorStop(1,"#090818cc"),e.fillStyle=c,e.fillRect(0,0,512,256),e.fillStyle=s,e.fillRect(0,0,152,41),e.font="900 29px Consolas",e.fillStyle=o,e.fillText(t.code,14,30),e.transform(1,0,-.12,1,22,0);const l=t.title.replace(": "," ").split(" "),u=t.title.length>10&&l.length>1?[l.shift(),l.join(" ")]:[t.title];e.font="1000 "+(u.length===2?75:110)+"px Arial Black, sans-serif",e.lineWidth=13,e.lineJoin="round",u.forEach((f,d)=>{const p=209-73*(u.length-d-1);e.strokeStyle=o,e.strokeText(f,28,p,455),e.fillStyle="#fff6df",e.fillText(f,28,p,455)}),e.fillStyle=s,e.fillRect(30,228,454,9),e.restore()}dispose(){this.retainOnly([])}}const Tt=Object.freeze({id:"menu",title:"SUNAMI.TOP",code:"SUN-00",sticker:"textures/labels/menu-top.svg",prismatic:!0,shellTint:"#407d96",translucency:.95,accentColor:"#ffd879"});class Tm{constructor(e,t){this.finish=t,this.spec=e,this.inactiveDim=e.zzzArchiveFilter?.unselectedDimRatio??.42,this.root=new It,this.root.name="CartridgeShelfRoot",this.rowGroup=new It,this.rowGroup.name="ShelfRowGroup",this.root.add(this.rowGroup),this.loader=new ka,this.labelCache=new Em,this.sharedShellGeo=null,this.sharedShellAoMap=null,this.sharedLettering=null,this.sharedExtraParts=[],this.sharedLabelGeo=null,this.goldPinsMat=new Et({color:"#dfbc74",metalness:.76,roughness:.32}),this.railMat=new Et({color:"#191E2A",roughness:.45,metalness:.55}),this.railAccentMat=new Yt({color:"#e9bf83"}),this.isFallback=!1,this.loaded=!1,this.modelFile="cartridge.glb",this.shelfY=1.15,this.railY=.965,this.spacingX=.51,this.span=4.36,this.baseScale=1,this.scrollX=0,this.targetScrollX=0,this.maxScrollX=0,this.slots=[],this.hitTargets=[],this.hoveredId=null,this.focusedId=null,this.insertedId=null,this.browseActive=!1,this.titlePreview=!1,this.railsGroup=new It,this.root.add(this.railsGroup),this._buildStaticRail(),this._buildShelfBackdropStrip(),this.flyingGroup=new It,this.flyingGroup.visible=!1,this.flyingShellMesh=null,this.flyingGoldMesh=null,this.flyingLabelMesh=null,this.flyingShellMat=new Et({color:"#333",roughness:.36,metalness:.14}),this.flyingLabelMat=t.label(),this.seatedGroup=new It,this.seatedGroup.visible=!1,this.seatedShellMesh=null,this.seatedGoldMesh=null,this.seatedLabelMesh=null,this.seatedShellMat=new Et({color:"#333",roughness:.36,metalness:.14}),this.seatedLabelMat=t.label(),this.seatedParent=null,t.install(this.flyingShellMat,"cart"),t.install(this.seatedShellMat,"cart"),this.insertAnim=null,this._tmpVec=new J,this._tmpColor=new Ee,this._whiteColor=new Ee("#ffffff"),this._dimColor=new Ee("#6a7080")}_buildStaticRail(){const e=new Sn(14,.052,.24),t=new qe(e,this.railMat);t.position.set(0,this.railY,-.02),this.railsGroup.add(t);const i=new Sn(14,.008,.02),a=new qe(i,this.railAccentMat);a.position.set(0,this.railY+.014,.105),this.railsGroup.add(a),this.railBounds=new en().setFromObject(this.railsGroup),this.movingBounds=new en}_buildShelfBackdropStrip(){const e=new jt(14,.85),t=new yt({uniforms:{uTop:{value:new Ee("#090C12")},uBot:{value:new Ee("#040508")}},vertexShader:`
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
      `}),i=new qe(e,t);i.position.set(0,this.railY+.425,-.22),i.visible=!0,this.root.add(i),this.backdropStrip=i}setMotionSpec(e){this.spec=e,this.railAccentMat.color.set("#e9bf83")}attachFlyingTo(e,t){this.bodyScene=t,this.topScene=e,e.add(this.flyingGroup)}async init(){if(this.loaded)return;const e=wi(Mc);try{const t=await new Promise((i,a)=>{this.loader.load(e,i,void 0,a)});this._extractSharedGeometries(t.scene),this.isFallback=!1}catch{this._buildFallbackGeometries(),this.isFallback=!0}this.cardBounds=new en;for(const t of[this.sharedShellGeo,this.sharedLabelGeo,...this.sharedExtraParts.map(i=>i.geo)])t&&(t.boundingBox||t.computeBoundingBox(),this.cardBounds.union(t.boundingBox));this._buildProxyMeshes(),this.loaded=!0}_extractSharedGeometries(e){e.updateMatrixWorld(!0);let t=null,i=null;const a=[];e.traverse(f=>{if(!f.isMesh)return;const d=String(f.material?.name||""),p=String(f.parent?.name||"");f.name==="CartLabel"||p==="CartLabel"||d.includes("Label")?i=f:d==="Mat_CartShell"||f.name==="CartShell"&&!t?t=f:a.push(f)});const s=new en().setFromObject(e),r=s.getSize(new J),o=s.getCenter(new J),l=.475/Math.max(r.x,.01);this.finish.cardSpace.value.set(o.x,o.y,o.z,l);const u=f=>{const d=f.geometry.clone();return d.applyMatrix4(f.matrixWorld),d.translate(-o.x,-o.y,-o.z),d.scale(l,l,l),d.computeBoundingBox(),d};if(t&&(this.sharedShellGeo=u(t),this.sharedLettering=t.material.normalMap,this.sharedLettering&&(this.sharedLettering.channel=1,this.sharedLettering.anisotropy=4),t.material?.aoMap&&(this.sharedShellAoMap=t.material.aoMap,this.sharedShellAoMap.channel=0,this.sharedShellAoMap.flipY=!1,this.sharedShellAoMap.needsUpdate=!0)),this.sharedExtraParts=a.map(f=>{const d=String(f.material?.name||"");let p;d.includes("Gold")?p=this.goldPinsMat:(p=f.material.clone(),d==="Mat_CartCircuit"?(this.finish.circuit.value=p.map,p.map.anisotropy=4):d==="Mat_CartScrew"&&(p.envMapIntensity=1.65));const h=d==="Mat_CartCircuit"||d==="Mat_CartScrew"||d.includes("SlotCavity")||d.includes("Gold");return{geo:u(f),mat:p,ownedMat:p!==this.goldPinsMat,hiddenAtRest:h}}),i)this.sharedLabelGeo=u(i);else{const f=new jt(.35,.175);f.translate(0,-.01,.02),this.sharedLabelGeo=f}this.sharedShellGeo||(this._buildFallbackGeometries(),this.isFallback=!0)}_buildFallbackGeometries(){this.sharedShellGeo=new Sn(.54,.32,.085);const e=new jt(.4,.19);e.translate(0,.01,.044),this.sharedLabelGeo=e}_buildProxyMeshes(){for(const e of[this.flyingShellMat,this.seatedShellMat])e.normalMap=this.sharedLettering,e.normalScale.setScalar(.96);this.sharedShellAoMap&&(this.flyingShellMat.aoMap=this.sharedShellAoMap,this.flyingShellMat.aoMapIntensity=.72,this.flyingShellMat.needsUpdate=!0,this.seatedShellMat.aoMap=this.sharedShellAoMap,this.seatedShellMat.aoMapIntensity=.72,this.seatedShellMat.needsUpdate=!0),this.flyingShellMesh=new qe(this.sharedShellGeo,this.flyingShellMat),this.flyingLabelMesh=new qe(this.sharedLabelGeo,this.flyingLabelMat),this.flyingGroup.add(this.flyingShellMesh,this.flyingLabelMesh);for(const e of this.sharedExtraParts)this.flyingGroup.add(new qe(e.geo,e.mat));this.seatedShellMesh=new qe(this.sharedShellGeo,this.seatedShellMat),this.seatedLabelMesh=new qe(this.sharedLabelGeo,this.seatedLabelMat),this.seatedGroup.add(this.seatedShellMesh,this.seatedLabelMesh);for(const e of this.sharedExtraParts)this.seatedGroup.add(new qe(e.geo,e.mat))}resize(e){this.span=2.729*e;const t=Fa();this.rackFraction=t/innerHeight;const i=(a,s)=>2.729*(.5-a/innerHeight)*(1-s/4.2);this.phoneRow=t?i((t-9)/2,0):null,this.railsGroup.scale.set(1,t?.48:1,t?.25:1),this.railsGroup.position.y=t?i(t-5,.105*.25)-.48*(this.railY+.014):0,this.backdropStrip.position.y=.425+(t?i(t-3,-.22):this.railY),this.railBounds.setFromObject(this.railsGroup),this.slots.length&&this._layout(!0)}setCartridges(e){const t=[Tt,...e.filter(i=>i.id!==Tt.id)];for(const i of this.slots)this.rowGroup.remove(i.pivot),i.shellMat.dispose(),i.labelMat.dispose();this.slots=[],this.hitTargets=[],this.labelCache.retainOnly(t);for(const[i,a]of t.entries()){const s=new It;s.name=`CartPivot_${a.id}`,s.visible=a.id!==this.insertedId;const r=new Ee(a.shellTint||"#50525a"),o=new Et({color:r.clone(),normalMap:this.sharedLettering,normalScale:new je(.96,.96),aoMap:this.sharedShellAoMap,aoMapIntensity:this.sharedShellAoMap?.72:0,roughness:.36,metalness:.12,emissive:new Ee(a.accentColor||"#E8F700"),emissiveIntensity:0});this.finish.install(o,"cart"),o.userData.resin.value=this.finish.circuit.value?a.translucency??0:0,o.userData.glitter.value=a.id===Tt.id?1:0;const c=this.labelCache.getTexture(a),l=this.finish.label(a.prismatic);l.map=c;let u=1;for(const h of a.id)u=Math.imul(16777619,u^h.charCodeAt(0));o.userData.offset.value=l.userData.offset.value=a.id===Tt.id?.798:(u>>>0)/2147483648-1;const f=new qe(this.sharedShellGeo,o);f.userData.cartId=a.id,f.renderOrder=6,s.add(f);const d=[];for(const h of this.sharedExtraParts){const b=new qe(h.geo,h.mat);b.userData.cartId=a.id,b.renderOrder=6,h.hiddenAtRest&&(b.visible=!1,d.push(b)),s.add(b)}const p=new qe(this.sharedLabelGeo,l);p.userData.cartId=a.id,p.renderOrder=6,s.add(p),this.rowGroup.add(s),this.hitTargets.push(f,p),this.slots.push({id:a.id,cartridge:a,colIndex:i,pivot:s,shellMat:o,labelMat:l,hiddenDetailMeshes:d,baseShellColor:r,baseX:0,goalX:0,posX:0,velX:0,posY:0,velY:0,posZ:0,velZ:0,scl:1,velScl:0,rotX:0,velRotX:0,rotY:0,velRotY:0,rotZ:0,velRotZ:0,targetPosX:0,targetPosY:0,targetPosZ:0,targetScl:1,targetRotX:0,targetRotY:0,targetRotZ:0,delayRemainingMs:0,pendingTargets:null,dimFactor:1})}this._layout(!0)}get rackCards(){return this.slots.filter(e=>e.pivot.visible).map(e=>e.cartridge)}reserveReturn(){this.reserved=!0,this._layout()}_layout(e=!1){const t=this.slots.length-(this.insertedId&&!this.reserved?1:0);this.spacingX=Math.min(.71,this.span*.91/Math.max(1,t)),this.scaleGoal=Math.min(1.21,this.spacingX/.505),(e||this.reducedMotion)&&(this.baseScale=this.scaleGoal),this.shelfY=this.phoneRow??1.15-(1-this.baseScale)*.118;let i=0;for(const a of this.slots)a.pivot.visible=a.id!==this.insertedId,!(!this.reserved&&!a.pivot.visible)&&(a.colIndex=i++,a.goalX=(a.colIndex-(t-1)/2)*this.spacingX,(e||this.reducedMotion)&&(a.baseX=a.goalX,a.pivot.position.set(a.baseX,this.shelfY,0),a.pivot.scale.setScalar(this.baseScale),this._clearRail(a.pivot)));this.visibleHits=this.hitTargets.filter(a=>a.parent.visible),this._recomputeTargets()}getHitTargets(){return this.visibleHits}getCartridgeCount(){return this.rackCards.length}findById(e){return this.slots.find(t=>t.id===e)||null}getCanScroll(){return this.maxScrollX>.05}scrollShelf(e=1){if(this.maxScrollX<=.01)return;const t=this.spacingX;this.targetScrollX=We(this.targetScrollX-e*t,-this.maxScrollX,this.maxScrollX)}scrollToEnsureVisible(e){const t=this.findById(e);if(!t||this.maxScrollX<=.01)return;const i=t.baseX+this.targetScrollX,a=this.span*.455-this.spacingX/2;i>a?this.targetScrollX=We(this.targetScrollX-(i-a),-this.maxScrollX,this.maxScrollX):i<-a&&(this.targetScrollX=We(this.targetScrollX+(-a-i),-this.maxScrollX,this.maxScrollX))}setBrowseActive(e,{onTitle:t=!1}={}){const i=e&&t;this.browseActive===e&&this.titlePreview===i||(this.browseActive=!!e,this.titlePreview=i,e||(this.focusedId=null),this._recomputeTargets())}setHoveredId(e){const t=e||null;return this.hoveredId===t?!1:(this.hoveredId=t,this._recomputeTargets(),!0)}setFocusedId(e){const t=e||null;return this.focusedId===t?!1:(this.focusedId=t,t&&this.scrollToEnsureVisible(t),this._recomputeTargets(),!0)}getWorldCenterOf(e,t){const i=this.findById(e);return i?(i.pivot.getWorldPosition(t),t):t.set(0,this.shelfY,0)}_clearRail(e,t=0){e.updateMatrix();const i=this.movingBounds.copy(this.cardBounds).applyMatrix4(e.matrix),a=this.railBounds.max,s=a.y+.003-i.min.y,r=t*Math.max(0,a.z+.09-i.min.z);if(e.position.z+=r,s<=0||i.max.y<this.railBounds.min.y-.003)return;const o=pn.smoothstep(i.min.z+r,a.z+.004,a.z+.082);e.position.y+=s*(1-o)}_recomputeTargets(){const e=this.hoveredId||this.focusedId,t=e&&e!==this.insertedId?this.findById(e):null,i=this.spec.shelfHover||{},a=this.spec.stagger||{};for(const s of this.slots){let r=0,o=0,c=0,l=1,u=0,f=0,d=0,p=0,h=1;if(t&&this.browseActive)if(s.id===t.id){const b=s.baseX+this.targetScrollX,v=Math.max(0,this.span*.42-.47);r=We(b*.84,-v,v)-b,o=(this.titlePreview?-.3:-.425)-Math.max(0,this.baseScale-1)*.43,this.phoneRow!=null&&(o+=1.08-this.phoneRow),c=.45,l=Math.min(this.titlePreview?1.74:2.02,this.span*1.22),u=-.18,f=-.28,d=.155,p=0,h=1.1}else{const b=s.colIndex-t.colIndex,v=Math.abs(b);if(h=this.inactiveDim,l=1-.085*this.baseScale,o=-.019,f=.365*Math.sign(b),v<=(i.maxAffectedNeighbors||a.maxAffectedNeighbors||4)){const m=Math.pow(i.pushFalloff||a.pushFalloff||.58,v-1);r=Math.sign(b)*(i.pushDistanceX||.16)*m,d=-Math.sign(b)*(i.neighborTiltZ||.05)*m,p=(i.neighborDelayMs||a.neighborDelayMs||33)*v}}else t?s.id===t.id?(o=-.06,c=.25,l=1.28,h=1.08):h=.72:this.browseActive&&(h=.88);s.targetDim=h,p>0?(s.delayRemainingMs=p,s.pendingTargets={tx:r,ty:o,tz:c,ts:l,trx:u,try_:f,trz:d}):(s.delayRemainingMs=0,s.pendingTargets=null,s.targetPosX=r,s.targetPosY=o,s.targetPosZ=c,s.targetScl=l,s.targetRotX=u,s.targetRotY=f,s.targetRotZ=d)}}startInsertRitual(e,t,i,a,s={}){const r=this.findById(e);if(!r)return null;this.releaseInsertedCartridge();const o=new J;r.pivot.getWorldPosition(o);const c=r.pivot.rotation.clone();let l=r.pivot.scale.x;return s.from&&(o.copy(s.from.pos),c.copy(s.from.rot),l=s.from.scale),this.flyingShellMat.userData.glitter.value=r.shellMat.userData.glitter.value,this.flyingShellMat.color.copy(r.baseShellColor),this.flyingShellMat.userData.resin.value=r.shellMat.userData.resin.value,this.flyingShellMat.emissive.set(r.cartridge.accentColor||"#E8F700"),this.flyingShellMat.emissiveIntensity=.01*this.flyingShellMat.userData.resin.value,this.flyingShellMat.userData.offset.value=r.shellMat.userData.offset.value,this._copyLabel(this.flyingLabelMat,r.labelMat),this.flyingGroup.position.copy(o),this.flyingGroup.rotation.copy(c),this.flyingGroup.scale.setScalar(l),this.topScene.add(this.flyingGroup),this.flyingGroup.visible=!0,this._selectPhysical(r,t),this.insertAnim={cartId:r.id,cart:r.cartridge,startPos:o,startRot:c,startScale:l,endPos:i.clone(),consolePitchRad:a,timeline:s.timeline,seatDone:!1,dropCueFired:!1},r.cartridge}_copyLabel(e,t){e.userData.offset.value=t.userData.offset.value,e.userData.prism.value=t.userData.prism.value,e.map=t.map,e.needsUpdate=!0}_selectPhysical(e,t,i=!1){this.insertedId=e.id,this.seatedParent=t,this.reserved=!1,this.seatedShellMat.color.copy(e.baseShellColor);for(const a of["resin","glitter","offset"])this.seatedShellMat.userData[a].value=e.shellMat.userData[a].value;this._copyLabel(this.seatedLabelMat,e.labelMat),this._layout(i)}seatImmediate(e,t,i=!0){const a=this.findById(e);a&&(this.releaseInsertedCartridge(),this._selectPhysical(a,t,i),t&&this._mountSeated(t))}releaseInsertedCartridge(){this.flyingGroup.visible=!1,this.seatedGroup.visible=!1,this.seatedGroup.removeFromParent(),this.insertAnim=null,this.insertedId=null}_mountSeated(e,t=null){if(!e)return;this.seatedGroup.parent!==e&&e.add(this.seatedGroup);const i=typeof e.userData?.seatedOffsetY=="number"?e.userData.seatedOffsetY:-.022,a=typeof e.userData?.seatedOffsetZ=="number"?e.userData.seatedOffsetZ:-.01,s=t??e.userData?.seatedScale??1.23;this.seatedGroup.position.set(0,i,a),this.seatedGroup.rotation.set(0,Math.PI,0),this.seatedGroup.scale.setScalar(s),this.seatedGroup.visible=!0}setShelfRenderOrder(e){for(const t of this.slots)t.pivot.traverse(i=>{i.isMesh&&(i.renderOrder=e)})}update(e,t,i,a=!1){this.finish.glintTime.value=this.reducedMotion?0:t;const s=this.reducedMotion?1:1-Math.exp(-10*e);this.scrollX=Ae(this.scrollX,this.targetScrollX,s),this.rowGroup.position.x=this.scrollX;const r=this.spec.shelfHover||{},o=r.stiffness||290,c=r.damping||22,l=r.mass||1,u=Math.min(e,.033),f=this.reducedMotion?1:1-Math.exp(-e*15),d=(h,b)=>Math.abs(h-b)<1e-4?b:Ae(h,b,f);this.baseScale=d(this.baseScale,this.scaleGoal),this.shelfY=this.phoneRow??1.15-(1-this.baseScale)*.118;const p=this.hoveredId||this.focusedId;for(const h of this.slots){h.baseX=d(h.baseX,h.goalX),h.pendingTargets&&(h.delayRemainingMs-=this.reducedMotion?1/0:e*1e3,h.delayRemainingMs<=0&&(h.targetPosX=h.pendingTargets.tx,h.targetPosY=h.pendingTargets.ty,h.targetPosZ=h.pendingTargets.tz,h.targetScl=h.pendingTargets.ts,h.targetRotX=h.pendingTargets.trx,h.targetRotY=h.pendingTargets.try_,h.targetRotZ=h.pendingTargets.trz,h.pendingTargets=null)),h.velX+=((h.targetPosX-h.posX)*o-h.velX*c)/l*u,h.posX+=h.velX*u,h.velY+=((h.targetPosY-h.posY)*o-h.velY*c)/l*u,h.posY+=h.velY*u,h.velZ+=((h.targetPosZ-h.posZ)*o-h.velZ*c)/l*u,h.posZ+=h.velZ*u,h.velScl+=((h.targetScl-h.scl)*o-h.velScl*c)/l*u,h.scl+=h.velScl*u,h.velRotX+=((h.targetRotX-h.rotX)*o-h.velRotX*c)/l*u,h.rotX+=h.velRotX*u,h.velRotY+=((h.targetRotY-h.rotY)*o-h.velRotY*c)/l*u,h.rotY+=h.velRotY*u,h.velRotZ+=((h.targetRotZ-h.rotZ)*o-h.velRotZ*c)/l*u,h.rotZ+=h.velRotZ*u,this.reducedMotion&&(h.posX=h.targetPosX,h.posY=h.targetPosY,h.posZ=h.targetPosZ,h.rotX=h.targetRotX,h.rotY=h.targetRotY,h.rotZ=h.targetRotZ,h.scl=h.targetScl,h.velX=h.velY=h.velZ=h.velRotX=h.velRotY=h.velRotZ=h.velScl=0);const b=pn.smoothstep(h.posZ,0,.145),v=pn.smoothstep(h.posZ,.085,.31);h.pivot.position.set(h.baseX+h.posX,this.shelfY+Math.max(-.019,h.posY)+Math.min(0,h.posY+.019)*v,Math.max(-.03,h.posZ)),h.pivot.rotation.set(h.rotX,h.rotY,h.rotZ);const m=(h.scl-1)*(h.scl>1?v:1);h.pivot.scale.setScalar(Math.max(.2,this.baseScale+m)),this._clearRail(h.pivot,b);const E=a?this.inactiveDim:h.targetDim??1;h.dimFactor=Ae(h.dimFactor,E,this.reducedMotion?1:1-Math.exp(-e*12));const y=h.dimFactor;this._tmpColor.copy(h.baseShellColor).multiplyScalar(Math.min(1.15,y)),h.shellMat.color.copy(this._tmpColor),h.labelMat.color.copy(this._whiteColor).multiplyScalar(y*y);const w=h.id===p&&this.browseActive;if(h.shellMat.emissiveIntensity=Ae(h.shellMat.emissiveIntensity,w?.01*h.shellMat.userData.resin.value:0,We(e*12,0,1)),h.hiddenDetailMeshes&&h.hiddenDetailMeshes.length){const R=w;for(let T=0;T<h.hiddenDetailMeshes.length;T++)h.hiddenDetailMeshes[T].visible=R}}if(this.insertAnim){const h=this.insertAnim,{elapsedMs:b=0,flipMs:v,dropMs:m,snapMs:E}=h.timeline,y=v,w=y+m,R=w+E;this.seatedParent&&this.seatedParent.getWorldPosition(h.endPos);let T=1.23,P=-.022,x=-.01;this.seatedParent&&(this.seatedParent.getWorldScale(this._tmpVec),T=this._tmpVec.x*(this.seatedParent.userData?.seatedScale??1.23),P=(this.seatedParent.userData?.seatedOffsetY??-.022)*this._tmpVec.y,x=(this.seatedParent.userData?.seatedOffsetZ??-.01)*this._tmpVec.z);const A=Math.cos(h.consolePitchRad),F=Math.sin(h.consolePitchRad),I=-Math.sin(h.consolePitchRad),O=Math.cos(h.consolePitchRad),W=h.endPos.x,V=h.endPos.y+A*P+I*x,N=h.endPos.z+F*P+O*x,B=W,H=.155*T-P,j=V+A*H,le=N+F*H;if(b<y){const fe=We(b/v,0,1);if(h.turn){h.turn(fe),i?.("cart_flip_insert",fe);return}const Se=Pn(fe),Re=Math.sin(fe*Math.PI)*.45;this.flyingGroup.position.set(Ae(h.startPos.x,B,Se),Ae(h.startPos.y,j,Se),Ae(h.startPos.z,le,Se)+Re),this.flyingGroup.rotation.set(Ae(h.startRot.x,h.consolePitchRad,Se),Ae(h.startRot.y,Math.PI,Se),Ae(h.startRot.z,0,Se)),this.flyingGroup.scale.setScalar(Ae(h.startScale,T,Se)),this._clearRail(this.flyingGroup),i&&i("cart_flip_insert",fe)}else if(b<w){h.dropCueFired||(this.bodyScene.add(this.flyingGroup),h.dropCueFired=!0,i&&i("drop_start",0));const fe=We((b-y)/m,0,1),Se=Pn(fe);this.flyingGroup.position.set(Ae(B,W,Se),Ae(j,V,Se),Ae(le,N,Se)),this.flyingGroup.rotation.set(h.consolePitchRad,Math.PI,0),this.flyingGroup.scale.setScalar(T),i&&i("cart_drop",fe)}else if(b<R){const fe=We((b-w)/E,0,1),Se=Math.sin(fe*Math.PI)*.008*T;this.flyingGroup.position.set(W,V+A*Se,N+F*Se),this.flyingGroup.rotation.set(h.consolePitchRad,Math.PI,0),this.flyingGroup.scale.setScalar(T),this.flyingShellMat.emissiveIntensity=(1-fe)*.018*this.flyingShellMat.userData.resin.value,i&&i("cart_seat_snap",fe)}else h.seatDone||(h.seatDone=!0,this.flyingGroup.visible=!1,this._mountSeated(this.seatedParent),this.insertAnim=null,i&&i("cart_seated_done",1))}}getLoadedInfo(){return{modelFile:this.isFallback?"fallback-cartridge":this.modelFile,isFallback:this.isFallback}}dispose(){for(const e of this.slots)e.shellMat.dispose(),e.labelMat.dispose();this.slots=[],this.hitTargets=[],this.sharedShellGeo&&this.sharedShellGeo.dispose(),this.sharedShellAoMap&&this.sharedShellAoMap.dispose(),this.sharedLettering?.dispose(),this.finish.circuit.value?.dispose(),this.finish.circuit.value=null;for(const e of this.sharedExtraParts)e.geo.dispose(),e.ownedMat&&(e.mat.map&&e.mat.map!==this.finish.circuit.value&&e.mat.map.dispose(),e.mat.dispose());this.sharedExtraParts=[],this.sharedLabelGeo&&this.sharedLabelGeo.dispose(),this.backdropStrip&&(this.backdropStrip.geometry.dispose(),this.backdropStrip.material.dispose()),this.railsGroup.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()}),this.goldPinsMat.dispose(),this.railMat.dispose(),this.railAccentMat.dispose(),this.flyingShellMat.dispose(),this.flyingLabelMat.dispose(),this.seatedShellMat.dispose(),this.seatedLabelMat.dispose(),this.labelCache.dispose()}}function ym(n){const e=new yt({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{seconds:{value:0}},vertexShader:`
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
      }`}),t=new qe(new jt(1.4,.84),e);return t.name="Contact breath",t.renderOrder=32,t.visible=!1,n.add(t),t}function wm(n,e,t,i){n.visible=!0,n.material.uniforms.seconds.value=i/1e3,n.position.set(0,t.min.y+.009,0).applyQuaternion(e.quaternion).multiply(e.scale).add(e.position),n.rotation.z=e.rotation.z,n.scale.setScalar((t.max.x-t.min.x)*e.scale.x)}function Vn(n){return{pos:n.position.clone(),rot:n.rotation.clone(),scale:n.scale.x}}const mn=n=>Pn(We(n,0,1));function Oi(n,e,t=!1){const i=n.consoleRig;t&&!n.mist&&(n.mist=ym(n.shelfScene),n.renderer.compile(n.mist,n.camera,n.shelfScene)),n.effects.cancel(),n.viewTween=null,n.peek=null,n.returning=!1,n._setHoveredId(null),n.shelf.setBrowseActive(!1),t||n.shelf.reserveReturn();const a=n.motionSpec.shelfHover?.consolePitchDeg??54,s=new J,r=new Mi,o=n.handoff.computeBrowseConsolePose(i,n.camera,a,s,r);n.transitionState={mode:"extract",targetId:e,repair:t,startWallMs:performance.now(),duration:Oa(n.experiments.swapSpeed).extractMs,origin:Vn(i.root),pos:s,rot:r,scale:o,seatY:n.shelf.seatedGroup.position.y},n.state="transition",n.phase="cart_eject",n.screenRenderer.begin("off"),n.shellMaterials.setLedState("off",n._elapsedSec),n._emitState(n.state,{phase:n.phase,sectionId:e})}function Am(n,e,t){const i=t*930/e.duration,{shelf:a,consoleRig:s}=n,r=a.seatedGroup,o=s.root,c=s.getSlotMount(),l=a.findById(a.insertedId),u=mn(i/310);if(o.position.lerpVectors(e.origin.pos,e.pos,u),o.scale.setScalar(Ae(e.origin.scale,e.scale,u)),o.rotation.set(Ae(e.origin.rot.x,e.rot.x,u),e.origin.rot.y*(1-u),e.origin.rot.z*(1-u)),i<245)return;if(e.pulled||(e.pulled=!0,n.onAudioCue("eject")),!e.free){if(r.position.y=Ae(e.seatY,.155*c.userData.seatedScale,mn((i-245)/260)),i<505)return;a.topScene.attach(r),e.free=Vn(r),e.free.rot.set(e.rot.x,Math.PI,0)}if(a.insertedId===Tt.id){const p=We((i-505)/650,0,1);return e.targetId?(Ga(n,e,p),p<1?void 0:(a.releaseInsertedCartridge(),n.transitionState=null,n.openSection(e.targetId))):yr(n,e,p)}const f=We((i-505)/425,0,1),d=mn(f);if(!e.turn||e.aspect!==n.camera.aspect){const p=l.pivot.getWorldPosition(new J);let h=l.pivot.getWorldScale(n._tmpVecB).x;e.aspect=n.camera.aspect,e.repair&&(p.set(0,e.aspect<.82?.34:.51,.48),h=Math.min(2.97,e.aspect*4));const b=v=>{r.position.lerpVectors(e.free.pos,p,v),r.position.z+=.31*Math.sin(Math.PI*v),r.rotation.set(Ae(e.free.rot.x,e.repair?-.66:0,v),Math.PI*(1-v),0),r.scale.setScalar(Ae(e.free.scale,h,v)),a._clearRail(r,Kt.evenTurn?We((r.position.z-.01)/.2,0,1):Math.sin(Math.PI*v))};e.turn=Kt.evenTurn?po(r,a.cardBounds,n.camera,b):b}if(e.turn(Kt.evenTurn?f:d),e.repair){const p=n.handoff.computeBootConsolePose(s,n.camera,n._tmpVecB,n._targetConsoleRot);n._tmpVecB.y=-.57,o.position.lerpVectors(e.pos,n._tmpVecB,d),o.rotation.x=e.rot.x*(1-d);const h=n.camera.aspect<.82,b=p*(h?1.04:.71);o.scale.setScalar(Ae(e.scale,b,d))}if(!(d<1)){if(e.repair){n._contact("contact_pins");return}a.releaseInsertedCartridge(),n.transitionState=null,e.targetId?n.openSection(e.targetId):yr(n,e,1)}}function Ga(n,e,t){const{shelf:i,camera:{aspect:a}}=n,s=i.seatedGroup,r=mn(t/.58),o=mn((t-.64)/.36),c=mn((t-.34)/.51),l=1-(1-o)**3,u=i.findById(Tt.id),f=e.pickup??Vn(u.pivot);s.position.copy(e.free.pos),s.position.x=Ae(e.free.pos.x,-(.07+.13*c)*Math.min(1,a),r),s.position.y=Ae(e.free.pos.y,.365+.04*c,r),s.position.z=Ae(e.free.pos.z,.76,r),s.position.lerp(f.pos,o),s.rotation.set(Ae(e.free.rot.x,-.18+.16*c,r)*(1-l),Ae(Math.PI,.16-.31*c,r)*(1-l),(.08+.12*c)*r*(1-l));const d=Ae(e.free.scale,Math.min(2.84,3.45*a),r),p=f.scale*(1-.15*pn.smoothstep(1-o,0,.18));s.scale.setScalar(Ae(d,p,l)),i._clearRail(s,We((s.position.z-.01)/.2,0,1))}function yr(n,e,t){const{shelf:i,consoleRig:a}=n,s=a.getSlotMount();n.screenRenderer.prepareLoadCard(Tt);const r=Vn(i.findById(Tt.id).pivot);i.insertedId!==Tt.id&&(i.seatImmediate(Tt.id,s,!1),e.seatY=i.seatedGroup.position.y,i.seatedGroup.position.y=.155*s.userData.seatedScale,i.topScene.attach(i.seatedGroup),e.free=Vn(i.seatedGroup),e.free.rot.set(e.rot.x,Math.PI,0));const{bootMs:o,labelMs:c}=Oa(n.experiments.swapSpeed),l=n.transitionState={mode:"menu",targetId:null,cart:Tt,free:e.free,seatY:e.seatY,pickup:r,origin:Vn(a.root),duration:e.duration,bootMs:o,labelMs:c,startWallMs:performance.now()-460*(1-t)*e.duration/930};Ga(n,l,t),n.phase="menu_insert",n._emitState("transition",{phase:n.phase})}function Rm(n,e,t){const i=t*930/e.duration;if(i<460)return Ga(n,e,1-i/460);const{shelf:a,consoleRig:s}=n,r=s.getSlotMount();if(e.docked||(a._mountSeated(r),e.docked=!0,n.onAudioCue("slide")),a.seatedGroup.position.y=Ae(.155*r.userData.seatedScale,e.seatY,mn((i-460)/220)),i<680)return;e.struck||(e.struck=!0,n.onAudioCue("insert"),n.shellMaterials.setLedState("idle",n._elapsedSec));const o=mn((i-680)/250),c=n._cartridgePose(e,t-e.duration,n._tmpVecB);s.root.position.lerpVectors(e.origin.pos,n._tmpVecB,o),s.root.rotation.x=Ae(e.origin.rot.x,n._targetConsoleRot.x,o),s.root.scale.setScalar(Ae(e.origin.scale,c,o)),n._advanceCartridgeBoot(e,t-e.duration)}function Cm(n,e,t){if(n.phase==="contact_fail"){if(t<325)return;if(e.ejectAt==null){const r=n.onAudioCue("not-again")||0;e.ejectAt=t+Math.max(760,r+120)}t>=e.ejectAt&&Oi(n,"contact",!0);return}const{shelf:i}=n,a=i.seatedGroup;if(n.phase==="contact_pins"){a.rotation.x=-.66-.12*mn(t/420),t>=610&&n._contact("contact_blow");return}if(n.phase!=="contact_blow")return;const s=We(t/900,0,1);e.startPitch==null&&(e.startPitch=a.rotation.x),a.rotation.x=e.startPitch-.105*Math.sin(Math.PI*s)+.12*mn((t-520)/380),a.rotation.z=.024*Math.sin(2*Math.PI*s),wm(n.mist,a,i.cardBounds,t),!(s<1)&&(n.contactClean=!0,n.openSection("contact",{from:Vn(a)}))}const Ha=`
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
`,_o=`
  float lines(vec2 uv){
    vec2 dist=abs(fract(uv+.5)-.5)/max(fwidth(uv),.001);
    return 1.-smoothstep(.05,1.,min(dist.x,dist.y));
  }
  float gridAt(vec2 m){return .4*lines(m)+.72*lines(m/5.);}
`,Im="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMTI1NCAxMjU0IiB3aWR0aD0iMTI1NCIgaGVpZ2h0PSIxMjU0Ij4NCiAgPHRpdGxlPlN1bmFtaSBQb3dlciDCtyBBQSBhbGthbGluZSDCtyBmbGF0IHNsZWV2ZTwvdGl0bGU+DQogIDxkZWZzPg0KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZm9pbCIgeDI9IjEiIHkyPSIwIj4NCiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiNmMDkwMTQiLz48c3RvcCBvZmZzZXQ9Ii4zNSIgc3RvcC1jb2xvcj0iI2ZmYmUyMSIvPjxzdG9wIG9mZnNldD0iLjkyIiBzdG9wLWNvbG9yPSIjZmZjYzM1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZGU3OTA2Ii8+DQogICAgPC9saW5lYXJHcmFkaWVudD4NCiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJsdWUiIHgyPSIxIiB5Mj0iLjE1Ij4NCiAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMwYzIzOGEiLz48c3RvcCBvZmZzZXQ9Ii40NSIgc3RvcC1jb2xvcj0iIzE3NGZlZCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzA2MzNjNCIvPg0KICAgIDwvbGluZWFyR3JhZGllbnQ+DQogICAgPGcgaWQ9ImxvZ28iIGZpbGwtcnVsZT0iZXZlbm9kZCI+DQogICAgICA8cGF0aCBkPSJNMTUxIDQ1MyAzMzUgMzI3IDE3MCAzMjkgMjY3IDIyMiA1MDkgMTgyIDI3NSAyOTFIMzk3TDQwOSAzMjIgMzk2IDM1MlEzODMgMzg0IDM0NyAzOTVaIi8+DQogICAgICA8cGF0aCBkPSJNNDUxIDIzNUg1MDBMNDYwIDM0NFE0NTQgMzYwIDQ2OCAzNjBINDkyUTUwNiAzNjAgNTExIDM0N0w1NTYgMjM1SDYwNkw1NTggMzY3UTU0MiA0MTEgNDkxIDQxMUg0MzJRMzg4IDQxMSA0MDMgMzY1WiIvPg0KICAgICAgPHBhdGggZD0iTTU2MCA0MTAgNjIyIDIzNUg2NjJMNjg1IDMyMiA3MTggMjM1SDc2N0w3MDUgNDEwSDY2Mkw2MzYgMzE2IDYwOCA0MTBaIi8+DQogICAgICA8cGF0aCBkPSJNNzA2IDQxMFE3NTcgMzExIDgyNiAyMzVIODgyTDg3OSA0MTBIODI5TDgzMiAzNzJINzgxTDc2MSA0MTBaTTgwMiAzMzJIODM0TDgzOSAyNzFaIi8+DQogICAgICA8cGF0aCBkPSJNODgyIDQxMCA5MzggMjM1SDk4OUwxMDA0IDMxMSAxMDc5IDIzNEgxMTMxTDEwNzEgNDEwSDEwMTlMMTA0MyAzMjYgOTc2IDM5OCA5NTMgMzI2IDkyNyA0MTBaIi8+DQogICAgICA8cGF0aCBkPSJNMTA4NSA0MDkgMTE0NSAyMzRIMTE5NUwxMTM1IDQwNloiLz4NCiAgICA8L2c+DQogICAgPHBhdGggaWQ9InBsdXMiIGQ9Ik0tNTIgLTE1SC0xNVYtNTJIMTVWLTE1SDUyVjE1SDE1VjUySC0xNVYxNUgtNTJaIi8+DQogICAgPHBhdGggaWQ9IkEiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTAgOTYgNTAgMEg3OEw4MyA5Nkg1OVY3NkgzNEwyNCA5NlpNNDQgNTZINTlMNTggMjNaIi8+DQogICAgPHBhdGggaWQ9InN0cmlwZXMiIHN0cm9rZT0iI2ZmZDM0NiIgc3Ryb2tlLXdpZHRoPSI2IiBkPSJNMTUxIDBIMTIyME0xNTEgMjJIMTIyME0xNTEgNDRIMTIyMCIvPg0KICAgIDxwYXR0ZXJuIGlkPSJiYXJzIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB3aWR0aD0iNzEiIGhlaWdodD0iOTAiPg0KICAgICAgPHBhdGggZmlsbD0iIzBhMTAyNCIgZD0iTTAgMGg0djkwSDB6TTYgMGg4djkwSDZ6TTE4IDBoMnY5MEgxOHpNMjMgMGg3djkwSDIzek0zOCAwaDN2OTBIMzh6TTQ0IDBoM3Y5MEg0NHpNNTEgMGgxMXY5MEg1MXpNNjYgMGgydjkwSDY2eiIvPg0KICAgIDwvcGF0dGVybj4NCiAgPC9kZWZzPg0KICA8cGF0aCBmaWxsPSIjMDgwZTMyIiBkPSJNMCAwSDEyNTRWMTI1NEgwWiIvPg0KICA8cGF0aCBmaWxsPSJ1cmwoI2ZvaWwpIiBkPSJNMCAwSDE1MlYxMjU0SDBaIi8+DQogIDxwYXRoIGZpbGw9IiNmZmRmNzMiIGQ9Ik0xNDEgMEgxNDZWMTI1NEgxNDFaIi8+DQogIDx1c2UgeGxpbms6aHJlZj0iI3BsdXMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgyIDM1Mykgc2NhbGUoLjg2KSIgZmlsbD0iIzA1MGExNyIvPg0KICA8dXNlIHhsaW5rOmhyZWY9IiNwbHVzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4MiA4NzUpIHNjYWxlKC44NikiIGZpbGw9IiMwNTBhMTciLz4NCiAgPHVzZSB4bGluazpocmVmPSIjc3RyaXBlcyIgeT0iMTA0Ii8+DQogIDx1c2UgeGxpbms6aHJlZj0iI3N0cmlwZXMiIHk9IjY0NSIvPg0KICA8cGF0aCBmaWxsPSJ1cmwoI2JsdWUpIiBkPSJNNDMwIDIzNFE3NDYgOTQgMTIyMCAxNVYzOVE4NjYgOTkgNjE0IDI1M1pNMTUxIDUwMFEyMDcgNjQyIDcwOCA1ODJMMTUxIDY0M1pNMTUxIDgxM1E1NTYgNjc2IDEyMjAgNzA1VjczMFE3MDAgNjkxIDE1MSA4MzRaIi8+DQogIDx1c2UgeGxpbms6aHJlZj0iI2xvZ28iIGZpbGw9IiNmZmZkZjMiLz4NCiAgPCEtLSBBTEtBTElORSAtLT4NCiAgPGcgZmlsbD0iI2ZmY2MyYiIgZmlsbC1ydWxlPSJldmVub2RkIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNzYgNDMyKSBza2V3WCgtMTYpIj4NCiAgICA8cGF0aCBkPSJNMTIgNDQgNDAgMEg1Nkw3NSA0NEg1OUw1NCAzNUgzNEwyOCA0NFpNNDAgMjZINTFMNDcgMTNaTTExMiAwSDEyNlYzNEgxNTNWNDRIMTEyWk0xOTIgMEgyMDZWMThMMjI4IDBIMjQ2TDIyMSAyMCAyMzggNDRIMjIwTDIwOCAyNyAyMDYgMjhWNDRIMTkyWiIvPg0KICAgIDxwYXRoIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI2MikiIGQ9Ik0xMiA0NCA0MCAwSDU2TDc1IDQ0SDU5TDU0IDM1SDM0TDI4IDQ0Wk00MCAyNkg1MUw0NyAxM1pNMTEyIDBIMTI2VjM0SDE1M1Y0NEgxMTJaIi8+DQogICAgPHBhdGggZD0iTTQ1MyAwSDQ2OFY0NEg0NTNaTTUwNSA0NFYwSDUyMEw1MzkgMjVWMEg1NTJWNDRINTM4TDUxOCAxOFY0NFpNNjAwIDBINjQ2VjEwSDYxNFYxN0g2NDJWMjdINjE0VjM0SDY0N1Y0NEg2MDBaIi8+DQogIDwvZz4NCiAgPGcgZmlsbD0iI2ZmZmRmMyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjY1IDUwMykgc2tld1goLTgpIHNjYWxlKC40NiAuNDIpIj4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNBIi8+PHVzZSB4bGluazpocmVmPSIjQSIgeD0iOTgiLz4NCiAgICA8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0zMDYgMEgzMzFWNzVIMzcwVjk2SDMwNlpNMzgzIDBINDMyUTQ2OCAwIDQ2MyAzNFE0NjEgNTMgNDQ1IDYwTDQ2MyA5Nkg0MzZMNDIxIDY1SDQwOFY5NkgzODNaTTQwOCAyMFY0Nkg0MjlRNDQ3IDMyIDQzMyAyMFpNNTUyIDYgNTQzIDI2UTUwOCAxMCA1MDIgNDJDNTc4IDEwIDU3NiAxMDIgNTE5IDk4UTQ2MyA5NiA0ODIgMzNRNDk2LTEzIDU1MiA2Wk01MDUgNjdDNTA2IDg4IDUzOSA4MSA1MzcgNjNDNTM1IDQ4IDUwNiA1MiA1MDUgNjdaTTY5MSAwSDcxNVY5Nkg2OTBWMjlMNjcwIDQwVjE3Wk03NDAgNzRINzYyVjk2SDc0MFpNNzk5IDBIODYyVjIxSDgxNUw4MTEgMzhDODk1IDE2IDg2NiAxMjMgNzg0IDkxTDc5MyA3MkM4NDggOTUgODUyIDM2IDgwMiA1N0w3ODcgNTFaTTg3OSAwSDkwNUw5MTYgNjUgOTUwIDBIOTc3TDkyNyA5Nkg4OTlaIi8+DQogIDwvZz4NCiAgPHBhdGggZmlsbD0iI2ZmYmQyMCIgZD0iTTY5MiA1OTYgMTIyMCAzNjMgMTA0NSA1MjIgMTIyMCA0NzAgNzgyIDcwNyA4NjggNjI4IDUwMSA3MTYgOTE4IDU4NSA4OTEgNjE3IDk5MyA1MTlaIi8+DQogIDxwYXRoIGZpbGw9IiNlZDM5MjAiIGQ9Ik05NjAgNjIyIDEyMjAgNTQxVjU3NloiLz4NCiAgPGcgZmlsbD0iI2ZmZmVmMyI+DQogICAgPHVzZSB4bGluazpocmVmPSIjbG9nbyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjA1IDcxMikgc2NhbGUoLjU1IC40NSkiLz4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNBIiB4PSI4OTgiIHk9IjgzNSIvPjx1c2UgeGxpbms6aHJlZj0iI0EiIHg9Ijk4MiIgeT0iODM1Ii8+DQogICAgPGcgc3Ryb2tlPSIjZmZmZWYzIiBzdHJva2Utd2lkdGg9IjYiIGZpbGw9Im5vbmUiPjxjaXJjbGUgY3g9IjIzNCIgY3k9Ijg4MiIgcj0iNDAiLz48Y2lyY2xlIGN4PSIxMTQxIiBjeT0iODgyIiByPSI0MCIvPjwvZz4NCiAgICA8dXNlIHhsaW5rOmhyZWY9IiNwbHVzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyMzQgODgyKSBzY2FsZSguNDcpIi8+DQogICAgPHBhdGggZD0iTTExMTUgODc1SDExNjdWODg5SDExMTVaIi8+DQogIDwvZz4NCiAgPHBhdGggZmlsbD0iI2U5MzIxNSIgZD0iTTMxOSA5NTIgMzcyIDkwN0g3NTlMNzI5IDk1MlpNNzQxIDk1MiA3NzEgOTA3SDc5MEw3NjAgOTUyWk03NzEgOTUyIDgwMSA5MDdIODE1TDc4NSA5NTJaTTc5NiA5NTIgODI2IDkwN0g4MzhMODA4IDk1MloiLz4NCiAgPGcgZmlsbD0iI2ZmZGMzNSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDA0IDkxMykgc2tld1goLTIzKSBzY2FsZSgxLjIxIDEpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPg0KICAgIDxwYXRoIGQ9Ik0wIDBIMjNRNDQgMCA0MSAxMlE0MCAyNCAyMiAyNEgxMVYzMkgwWk0xMSA3VjE3SDIyUTM1IDEyIDI0IDdaTTY0IDE2QzY0LTcgMTA3LTcgMTA3IDE2UzY0IDM5IDY0IDE2Wk03NSAxNkM3NSAyOSA5NiAyOSA5NiAxNlM3NSAzIDc1IDE2Wk0xMjMgMEgxMzVMMTM5IDIwIDE0NyAwSDE1N0wxNjEgMjAgMTY5IDBIMTgxTDE2NiAzMkgxNTNMMTUwIDE0IDE0MyAzMkgxMjlaTTE5OSAwSDIzMVY3SDIwOVYxMkgyMjhWMTlIMjA5VjI1SDIzMVYzMkgxOTlaTTI0OCAwSDI3M0MyOTIgMCAyOTMgMTkgMjc5IDIxTDI4OSAzMkgyNzZMMjY3IDIySDI1OVYzMkgyNDhaTTI1OSA3VjE1SDI3MVEyODIgMTEgMjcxIDdaIi8+DQogIDwvZz4NCiAgPHBhdGggc3Ryb2tlPSIjZmZjNjI3IiBzdHJva2Utd2lkdGg9IjUiIGQ9Ik0xNTEgOTk1SDEyMjBNMTUxIDEyMjZIMTIyMCIvPg0KICA8ZyBmaWxsPSIjZWZmMmY3IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiPg0KICAgIDx0ZXh0IHg9IjE3NiIgeT0iMTA1MyIgZm9udC1zaXplPSIzOSIgZm9udC13ZWlnaHQ9ImJvbGQiPkFMS0FMSU5FICAg4oCiICAgQUEgKExSNikgICAgfCAgICAxLjUgViAgICAgfCAgICAgQU0zPC90ZXh0Pg0KICAgIDxwYXRoIGQ9Ik0xNjQgMTA3MkgxMjA1IiBzdHJva2U9IiNlZmYyZjciIHN0cm9rZS13aWR0aD0iMyIvPg0KICAgIDxnIGZvbnQtc2l6ZT0iMjMiPg0KICAgICAgPHRleHQgeD0iMTc1IiB5PSIxMTE2Ij5DQVVUSU9OICAgSW5zZXJ0IGNvcnJlY3RseSAoKy/igJMpLiBEbyBub3QgcmVjaGFyZ2UsPC90ZXh0Pg0KICAgICAgPHRleHQgeD0iMTc1IiB5PSIxMTU1Ij5zaG9ydCBjaXJjdWl0IG9yIGRpc3Bvc2Ugb2YgaW4gZmlyZS4gS2VlcCBhd2F5PC90ZXh0Pg0KICAgICAgPHRleHQgeD0iMTc1IiB5PSIxMTk0Ij5mcm9tIGNoaWxkcmVuLiAgICAgIFNVTkFNSSAgIOKAoiAgIFMtMDYgICAvICAgOTk8L3RleHQ+DQogICAgPC9nPg0KICAgIDxwYXRoIGQ9Ik05MzMgMTA5M0gxMjA1VjEyMDhIOTMzWiIvPg0KICAgIDxyZWN0IGZpbGw9InVybCgjYmFycykiIHg9Ijk0NCIgeT0iMTEwMSIgd2lkdGg9IjI1MCIgaGVpZ2h0PSI3MiIvPg0KICAgIDx0ZXh0IHg9Ijk1MCIgeT0iMTIwMCIgZm9udC1zaXplPSIyMiIgbGV0dGVyLXNwYWNpbmc9IjQiIGZpbGw9IiMwODBlMzIiPjAgMDEyNTQ2IDA5OTM1PC90ZXh0Pg0KICA8L2c+DQogIDxwYXRoIGZpbGw9IiNjY2QwZGMiIGQ9Ik0xMjE4IDBIMTI1NFYxMjU0SDEyMThaIi8+DQo8L3N2Zz4NCg==",Pm=`
  varying vec3 vN, vPos, vEye, vLocalEye, vLocalNormal;
  void main(){
    vLocalNormal=normal;vN=normalMatrix*normal;vPos=position;
    vec4 p=modelViewMatrix*vec4(position,1.);
    vEye=-p.xyz;
    // Props have uniform world scale. Project the eye into the mould frame.
    vLocalEye=vEye*mat3(modelViewMatrix);
    gl_Position=projectionMatrix*p;
  }
`,Dm=`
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
`;function Lm(){const n=document.createElement("canvas");n.width=1024,n.height=1344;const e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,1024,1344),e.translate(512,672);let t=3917;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,a=()=>i()+i()+i()-1.5;e.lineCap="round",e.globalCompositeOperation="lighter";function s(o,c,l,u,f,d,p){e.save(),e.translate(o,c),e.rotate(l);for(let h=0;h<u;h++){const b=a()*d*.56,v=a()*f,m=d*(.045+.73*i()**2),E=a()*.19+p*b/d,y=p*m*m/(2*d)+a()*m*.02,w=.06+i()**4*.42,R=.46+i()**2*.94;for(const T of[1,-1]){const P=v+T*R*.41;e.strokeStyle=T>0?"#ff0000":"#00ff00",e.lineWidth=R,e.globalAlpha=w,e.beginPath(),e.moveTo(b,P),e.quadraticCurveTo(b+m*.5,P+m*E*.5,b+m,P+m*E+y),e.stroke()}}e.restore()}s(-135,340,-.26,430,193,225,.35),s(237,332,.75,245,160,140,-.42),s(330,487,-.48,155,89,148,.75),s(83,-305,.31,305,195,184,-.38),s(420,-340,1.46,173,67,101,.28);for(const o of[-1,1]){s(-295,o*491,.27,154,134,135,.52);for(let c=0;c<19;c++)s(822*(i()-.5),o*(86+475*i()),i()*Math.PI,10+i()*25,19+i()*45,27+i()*87,a()*.68)}const r=new di(n);return r.flipY=!1,r}const Nm=`
  ${Ha}
  ${_o}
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
`,Um=`
  ${Dm}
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
`;function wr(n,e,t){const i=new Et({map:e,metalness:.32,roughness:.34});return i.onBeforeCompile=a=>{a.uniforms.phase={value:n},a.uniforms.turn={value:t},a.vertexShader=`varying vec3 vCell;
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
roughnessFactor=mix(.28+.07*n+.17*chip-.054*foil,.235,metal);`)},i}async function Fm(n){const[{scene:e},t]=await Promise.all([new ka().loadAsync(wi("models/player-desk.glb")),new Ua().loadAsync(Im)]);t.name="AA · Sunami Power",t.colorSpace=Qt,t.wrapT=Xn,t.anisotropy=4,n.disposables.push(t);const i={cell:e.getObjectByName("Cell").geometry,protector:e.getObjectByName("Protector").geometry};e.traverse(R=>R.material?.dispose());const{backdrop:a,disposables:s}=n,r=new It;r.name="PlayerDesk",a.add(r);const o=a.material.uniforms,c=(R,T={})=>new yt({uniforms:{...o,...T},vertexShader:Pm,fragmentShader:R,transparent:!0,depthWrite:!1,toneMapped:!1}),l=(R,T,P,x)=>{const A=new qe(T,P);return A.name=R,x.add(A),s.includes(T)||s.push(T),s.push(P),A},u=[],f=(R,T,P,x,A,F,I,O,W)=>{const V=new It;r.add(V),V.name=R,u.push({holder:V,x:T,y:P,angle:x}),V.rotation.z=x;const N=R==="Protector",B=c(Um,{uHalf:{value:new je(A/2,F/2)},uClear:{value:+N}}),H=l(R+"Shade",new jt(A+.226,F+.193),B,V);H.renderOrder=-19;const j=l(R+"Body",I,O,V);j.position.z=N?.001:A/2,j.scale.setScalar(W),N&&(j.renderOrder=-16)},d=Lm();s.push(d);const p=.288,h={value:0};f("Protector",-.802,.046,.143,p,p*2.272,i.protector,c(Nm,{uWearMap:{value:d},uMatGap:h}),p),f("CellA",.727,-.093,-.215,.073,.26,i.cell,wr(7,t,.272),.26),f("CellB",.684,-.352,Math.PI-.98,.073,.26,i.cell,wr(51,t,.68),.26);const b=new bc(new J(.54,.54,.01),new J(.599,.239,.01),new J(.674,.168,.01),new J(1.48,.132,.01)),v=new Ec(b,44,.0075,12,!1),m=l("LinkLead",v,new Et({color:6841441,roughness:.61}),r),E=l("LeadShadow",v,new Yt({color:66563,opacity:.58,transparent:!0,depthWrite:!1}),r);E.renderOrder=-18;const y=u[0].holder,w=[[-.29,.235,-.27,.73],[.266,-.277,-.32,.74],[.39,-.271,Math.PI-.58,.76]];n.projectCase=()=>{const R=y.scale.x,T=R*p,P=Math.cos(y.rotation.z),x=Math.sin(y.rotation.z),A=y.position.x+1.136*T*x,F=y.position.y-1.136*T*P;o.uPixelWidth.value=1/(R*n.renderer.domElement.height),o.uClasp.value.set(A,F,1/R),o.uCorner.value.set(A+.48*T*P,F+.48*T*x)},n.placeDesk=(R,T)=>{const P=R<1.49,x=P?Math.min(.845,R*.86):1,A=Math.max(0,R/2-.9),F=R<=1&&Ht();for(const[I,{holder:O,x:W,y:V,angle:N}]of u.entries()){if(F){const B=Math.min(R,.56),[H,j,le,fe]=w[I];O.rotation.z=le,O.scale.setScalar(B*fe),O.position.set(H*R,j,.001);continue}if(O.rotation.z=N,O.scale.setScalar(I===0?x*.94:x),P){const B=R<1.03,H=I===0?-.5*R-(B?-.017:.054)*x:.5*R+((I===1?-.145:-.188)+(B?0:.087))*x,j=I===0?B?.154:.106:(B?-.395:-.382)+(I===1?.253:.003)*x;O.position.set(H,j,.001)}else{const B=Math.max(0,1.6-R);O.position.set(W+Math.sign(W)*(A*.55-B*(I===0?.49:.235)),V,.001)}}h.value=(.001/T+.001+.001*y.scale.x)/(y.scale.x*p),n.projectCase(),m.position.x=P?R*.5-.856:A*.55,m.position.y=P?.07:0,E.position.set(m.position.x+.005,m.position.y-.008,-.009),r.scale.set(1/R,1,T),r.position.set(-o.uDrift.value.x/R,-o.uDrift.value.y,.001)}}const Om=`
  varying vec2 vUv;
  ${Ha}
  ${_o}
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
  }`,Bm=`
  varying vec2 vUv;
  ${Ha}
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
  }`;function km(n){const e=new jt(1,1),t={uPixelWidth:{value:0},uClasp:{value:new J},uCorner:{value:new je},uDrift:{value:new je},uDevice:{value:new St},uRatio:{value:1},uReveal:{value:0},uFlare:{value:0},uRead:{value:0},uBrowse:{value:0},uTime:{value:0}},i=(c,l,u)=>{const f=new yt({uniforms:t,depthWrite:!1,depthTest:!u,toneMapped:!1,transparent:u,vertexShader:`varying vec2 vUv;
        void main(){
          vUv=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:l}),d=new qe(e,f);return d.name=c,d.renderOrder=u?1e3:-20,n.scene.add(d),n.disposables.push(f),d},a=n.backdrop=i("DraftingMat",Om,!1);a.position.z=-5;const s=new Yt({color:0,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),r=n.deskShade=new qe(e,s);r.name="DeskShade",r.position.z=1.6,r.renderOrder=-10,r.visible=!1,a.add(r),n.disposables.push(s);const o=i("WindowLight",Bm,!0);a.add(o),n.disposables.push(e),n.ready=new URLSearchParams(location.search).get("props")==="off"?Promise.resolve():Fm(n).catch(c=>console.warn("Desk props unavailable",c))}const ma={title:[.041,.026,.011],about:[.031,.012,.016],research:[.007,.018,.031],works:[.035,.009,.006],cv:[.024,.029,.016],contact:[.004,.021,.023]};class Gm{constructor(e,t,i){this.renderer=e,this.scene=t,this.palette=i?.palette||{},this.archiveEnabled=!0,this.backgroundDim=i?.zzzArchiveFilter?.backgroundDim??.34,this.disposables=[],this._buildBackdrop(),this._buildLights(),this._buildEnvironmentMap()}_buildBackdrop(){km(this)}update(e,t){const{camera:i,phase:a,state:s,bootElapsedMs:r,reducedMotion:o}=e,c=s==="boot",l=s==="reading",u=this.backdrop,f=u.material.uniforms,d=e.shellMaterials.finish.uniforms,p=!o&&Kt.drift,h=d.uPointer.value,b=c?Ii(0,1900,r):1,v=c?Xs(r,Ft.wake+2550,156):0,m=e.transitionState,E=m&&(m.mode==="shutter220"||m.mode==="insert_ritual")?Xs(m.elapsedMs??performance.now()-m.startWallMs,m.mode==="shutter220"?95:m.flipMs+m.dropMs,105):0,y=v+.6*E,w=o?1:1-Math.exp(-t*7);f.uRead.value+=(+l-f.uRead.value)*w;const R=e.shelf.browseActive||s==="transition";f.uBrowse.value+=(Number(R)-f.uBrowse.value)*w;const T=this.archiveEnabled?this.backgroundDim*f.uBrowse.value:0;this.deskShade.visible=T>1/512,this.deskShade.material.opacity=T,f.uTime.value=p?e._elapsedSec:0,f.uFlare.value=v,f.uReveal.value=b;const P=e.consoleRig.root,x=2*Math.tan(i.fov*Math.PI/360),A=(i.position.z-u.position.z)*x,F=Math.max(.1,i.position.z-P.position.z)*x;u.scale.set(A*i.aspect,A,1),f.uRatio.value=i.aspect;const I=P.scale.x/F;f.uDevice.value.set(P.position.x/F,P.position.y/F,.717*I,.4*I*Math.max(.46,Math.cos(P.rotation.x))),f.uDrift.value.set(p?.007*h.x:0,(p?.006*h.y:0)+.027*(1-b)),this.placeDesk?.(i.aspect,A);const O=c?.09+.91*Ii(25,Kt.approach?1530:1020,r):1;d.uSun.value.set(O,y,c?Ii(1260,2270,r):1,1-.69*f.uRead.value);const V=s==="reading"&&(e.activeSectionId==="works"||e.activeSectionId?.startsWith("work/"))?e.workSpill||ma.works:ma[e.activeSectionId]||ma.title,N=d.uPanelLight.value,B=Kt.bloom&&d.uLamp.value>0?(c?Ii(Ft.wake,Ft.wake+200,r):1)+y:0;N.x+=(V[0]*B-N.x)*w,N.y+=(V[1]*B-N.y)*w,N.z+=(V[2]*B-N.z)*w;const{key:H,fill:j,rim:le,topSlot:fe,hemi:Se,bounce:Re}=this.lights;H.intensity=1.65*O+2.4*y,j.intensity=1.19*O,le.intensity=2.2+2*y,fe.intensity=.84*O+.62*f.uBrowse.value,Se.intensity=1.08*O,Re.intensity=.69*O;const Ke=this.probeGain??1;this.scene.environmentIntensity=(.24+.76*O)*Ke,e.shelfScene.environmentIntensity=.68+.32*O,e.railLights.sKey.intensity=1.75*O+1.4*y,e.railLights.sHemi.intensity=.32+1.13*O}_buildLights(){const e=new no("#E6ECFA","#202636",1.12);this.scene.add(e);const t=new In("#ffd7a2",1.85);t.position.set(-4.2,1.35,3.6),this.scene.add(t);const i=new In("#a8d7ff",.92);i.position.set(3.4,1.2,3.2),this.scene.add(i);const a=new In("#9BB9FF",1.25);a.position.set(-2.2,2.8,-3.2),this.scene.add(a);const s=new In("#FFFDF5",.95);s.position.set(0,5.2,1.8),this.scene.add(s);const r=new In("#c6cdfc",.78);r.position.set(0,-3.6,2.8),this.scene.add(r),this.lights={hemi:e,key:t,fill:i,rim:a,topSlot:s,bounce:r}}_buildEnvironmentMap(){const e=new Ea(this.renderer),t=new Hi;t.background=new Ee("#232A3A");const i=new jt(1,1),a=(o,c,l,u)=>{const f=new Yt({color:o,side:Xt}),d=new qe(i,f);return d.position.set(c[0],c[1],c[2]),d.rotation.set(l[0],l[1],l[2]),d.scale.set(u[0],u[1],1),t.add(d),f},s=[a("#FFFDF8",[3,3.2,2.4],[.4,-.8,0],[6.5,3.2]),a("#C4D6FF",[-3.4,1.8,1.4],[.2,1,0],[5.8,3.5]),a("#E2E6F2",[0,4.6,.2],[Math.PI/2,0,0],[8.5,5.5]),a("#3A4358",[0,-3.5,0],[-Math.PI/2,0,0],[9.5,9.5])],r=e.fromScene(t,.03);this.scene.environment=r.texture,this.envRenderTarget=r,i.dispose();for(const o of s)o.dispose();e.dispose()}setVisible(e){this.backdrop&&(this.backdrop.visible=e)}setShadowLayout(){}dispose(){this.envRenderTarget&&(this.envRenderTarget.dispose(),this.scene.environment=null);for(const e of this.disposables)e.dispose()}}const ga=1;class Hm{constructor(e,t){for(const i of Object.values(e))i.layers.enable(ga);this.target=new an(1,1,{minFilter:tn,generateMipmaps:!0,depthTexture:new ni(1,1)}),this.target.texture.name="Interior radiance",this.u=t.uniforms,this.u.uInside.value=this.target.texture,this.u.uDepth.value=this.target.depthTexture,this.clear=new Ee,this.size=new je,this.previous=new Nt,this.pose=new Nt,this.seat=new Nt}poseChanged(e){const t=this.previous.elements,i=this.pose.elements,a=.12/e;for(let s=0;s<16;s++)if(Math.abs(t[s]-i[s])>a)return!0;return!1}render(e,t,i,a,s){const{activeEntry:r,shellMaterials:o}=a;if(!r||o.currentExpB!=="fresnel"||!this.u.uTranslucent.value)return;if(r!==this.entry){this.entry=r;const{nodes:E}=r,y=[E.PCBInner,E.CartSlot,E.BtnL,E.BtnR,...r.internalNodes||[],s.flyingGroup,s.seatedGroup];for(const w of y)w?.traverse(R=>{R.isMesh&&!R.userData.print&&R.layers.enable(ga)});this.dirty=!0}e.getDrawingBufferSize(this.size);const c=Math.min(.5,1024/Math.max(this.size.x,this.size.y)),l=Math.max(1,Math.round(this.size.x*c)),u=Math.max(1,Math.round(this.size.y*c));this.u.uResolution.value.copy(this.size),this.u.uLens.value.set(i.near,i.far,u*i.projectionMatrix.elements[5]*.5);const f=s.seatedGroup,d=s.flyingGroup.visible&&s.flyingGroup.parent===t,p=a.buttonPressTimers.has("BtnL")||a.buttonPressTimers.has("BtnR");if(a.root.updateMatrix(),f.updateMatrix(),this.pose.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(a.root.matrix),!this.dirty&&!d&&!p&&this.target.width===l&&this.target.height===u&&!this.poseChanged(Math.max(l,u))&&this.seat.equals(f.matrix)&&this.seated===f.visible&&this.id===s.insertedId&&this.map===o.pcbMat.map&&this.wear===this.u.uWear.value)return;this.dirty=d||p,this.seated=f.visible,this.id=s.insertedId,this.map=o.pcbMat.map,this.wear=this.u.uWear.value,this.previous.copy(this.pose),this.seat.copy(f.matrix),this.target.setSize(l,u);const h=i.layers.mask,b=t.background,v=e.getRenderTarget();e.getClearColor(this.clear);const m=e.getClearAlpha();try{i.layers.set(ga),t.background=null,e.setRenderTarget(this.target),e.setClearColor(0,0),e.render(t,i)}finally{i.layers.mask=h,t.background=b,e.setRenderTarget(v),e.setClearColor(this.clear,m)}}dispose(){this.target.dispose()}}const zm=`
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
`;function Vm(n,e){n.customProgramCacheKey=()=>"diffused-indicator",n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=`varying vec3 vLED;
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
      #include <opaque_fragment>`)}}const xo=`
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
`;function Wm(n){const e=n.getObjectByName("InternalFittings");if(!e?.isMesh)return;const t=e.material;t.customProgramCacheKey=()=>"fittings-speaker",t.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vDriverPos, vDriverView;
`+i.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vDriverPos=position;
        vDriverView=(-mvPosition.xyz)*mat3(modelViewMatrix);
      `),i.fragmentShader=`varying vec3 vDriverPos, vDriverView;
`+xo+i.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 qDriver=(vDriverPos.xy-driverCenter)/driverRadius;
        if(dot(qDriver,qDriver)<=1.001 && vDriverPos.z>.026 && vDriverPos.z<.058) {
          vec3 film=speakerCone(qDriver,normalize(vDriverView),0.);
          outgoingLight=film*clamp(.52+.67*dot(normal,vec3(-.35,.42,.72)),.24,1.2);
        }
        #include <opaque_fragment>
      `)}}function za(){let n=15925;return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function Xm(){const n=za(),e=new Uint8Array(256*256*4);for(let i=0;i<e.length;i++)e[i]=n()*256;const t=new Pr(e,256,256);return t.wrapS=t.wrapT=Xn,t.generateMipmaps=!0,t.minFilter=tn,t.magFilter=Ct,t.needsUpdate=!0,t}function qm(){const n=za(),e=document.createElement("canvas");e.width=1280,e.height=512;const t=e.getContext("2d",{alpha:!1});t.globalCompositeOperation="lighter",t.lineCap="round";function i(s,r,o,c,l,u){t.lineWidth=l,t.strokeStyle=u;for(const f of r+o>e.height?[r,r-e.height]:[r])t.beginPath(),t.moveTo(s,f),t.quadraticCurveTo(s+c*.38,f+o*.48,s+c,f+o),t.stroke()}for(let s=0;s<118;s++){const r=n()*e.width,o=n()*e.height;i(r,o,100+n()*330,(n()-.5)*5,1+n()**2*21,"rgba(0,0,255,.29)")}for(let s=0;s<270;s++){const r=n()*e.width,o=(n()-.5)*.037,c=2+Math.floor(n()**2*9);for(let l=0;l<c;l++){const u=r+(n()-.5)*41,f=n()*e.height,d=5+n()**2*(l===0?215:79),p=.59+n()**3*.97,h=d*(o+.016*(n()-.5)),b=.32+n()*.6;i(u,f,d,h,p,"rgba(255,0,0,"+b+")"),i(u+p,f,d,h,p*.76,"rgba(0,255,0,"+b+")")}}for(let s=0;s<295;s++){const r=n()*e.width,o=n()*e.height,c=(n()-.5)*.028;for(let l=0;l<5;l++){const u=17+n()**2*145;i(r+(n()-.5)*18,(o+n()*91)%e.height,u,u*c,1.1+n()**2*4.4,"rgba(0,0,255,"+(.15+.54*n())+")")}}const a=new di(e);return a.wrapS=a.wrapT=Xn,a.anisotropy=4,a}function Ym(){const n=za(),e=()=>n()+n()+n()-1.5,t=document.createElement("canvas");t.width=1536,t.height=1024;const i=t.getContext("2d",{alpha:!1});i.translate(768,512),i.globalCompositeOperation="lighter";function a(c,l,u,f,d,p){i.save(),i.translate(c,l),i.rotate(d),i.scale(u,f);const h=i.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,"rgba(0,0,255,"+p+")"),h.addColorStop(.52,"rgba(0,0,255,"+p*.56+")"),h.addColorStop(1,"rgba(0,0,255,0)"),i.fillStyle=h,i.fillRect(-1,-1,2,2),i.restore()}function s(c,l,u,f,d,p){i.save(),i.translate(c,l),i.rotate(f);const h=e()*u*.045;i.beginPath(),i.moveTo(-u*.5,0),i.quadraticCurveTo(0,h-p,u*.5,0),i.quadraticCurveTo(-u*.1,h+p,-u*.5,0),i.fillStyle="rgba(255,0,0,"+d+")",i.fill(),i.restore()}function r(c,l,u){const f=(.35+n()**4*1.9)*u;i.fillStyle="rgba(0,255,0,"+(.18+n()*.76)+")",i.fillRect(c,l,f,f*.83)}for(const[c,l,u,f,d,p]of[[-553,-78,154,118,.54,.94],[559,-75,175,89,-.42,.95],[603,-90,47,40,.6,.57],[-441,130,49,58,-.3,.6],[-674,80,78,204,-.12,.85],[681,100,71,224,.2,.94],[-496,-347,107,51,0,.78],[535,-345,137,51,0,.92],[-413,266,130,58,.35,.42],[525,223,109,88,-.6,.49]]){a(c,l,u,f,d,p);for(let h=0;h<40;h++)s(c+e()*u,l+e()*f,2+n()**2*31,d+e()*.86,.18+n()*.55,.4+n()*.7)}for(let c=0;c<170;c++){const l=n()*1450-725,u=n()*810-405,f=n()*Math.PI,d=7+n()**3*93,p=1+Math.floor(n()**3*6);for(let h=0;h<p;h++)s(l+e()*11,u+e()*11,d*(.5+n()*.5),f+e()*.13,.19+n()*.56,.5+n()*.82)}for(let c of[-1,1])for(let l=0;l<56;l++)s(c*(688+24*e()),e()*247,2+n()**4*46,1.49+e()*.54,.62,.48+n()*1.07);for(let c=0;c<5500;c++)r(n()*1490-745,n()*860-430,.9);for(const[c,l,u]of[[-536,-76,122],[601,-85,48],[464,-40,48],[-440,128,26],[-441,210,26],[520,168,93]])for(let f=0;f<u*2;f++){const d=n()*6.2832,p=u+e()*6;r(c+Math.cos(d)*p,l+Math.sin(d)*p,1.15)}for(let c=0;c<600;c++){const l=n()<.5?-1:1;r(l*(375+e()*7),e()*225,1.1),r(e()*245,l*(291+e()*7),1)}const o=new di(t);return o.anisotropy=4,o}const So=`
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
`,Mo=zm+xo+`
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
`,zn=`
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
`,Km=`
  float faded = uWear * (.17+finish.mottling*.14);
  diffuseColor.rgb *= max(.2,1.+finish.fine*.16+finish.mottling*.09*uWear);
  diffuseColor.rgb *= vec3(1.,1.-faded*.39,1.-faded);
  diffuseColor.rgb *= 1.-min(.65,finish.dirt*.63 + finish.smoothArea*.14);
  diffuseColor.rgb += vec3(.112,.104,.092)*finish.cut;
`,Zm=`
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
`,jm=`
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
`,$m=`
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
`,Qm=`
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
`;class Jm{constructor(){this.circuit={value:null},this.glintTime={value:0},this.slotWear={value:qm()},this.cardSpace={value:new St(0,0,0,1)},this.mouldUniforms={uMouldNormal:{value:null},uMouldRoughness:{value:null},uMould:{value:0}},this.uniforms={uPointer:{value:new je},uWear:{value:1},uLamp:{value:0},uSun:{value:new St(1,0,1,1)},uHorizontal:{value:1},uPanelLight:{value:new J},uContact:{value:Ym()},uGrain:{value:Xm()}}}setLevel(e){this.uniforms.uWear.value={clean:0,used:1,worn:1.76}[e]??1}label(e=!1){const t=new Yt({toneMapped:!1}),i={value:0};return t.userData.offset=i,t.userData.prism={value:e?1:0},t.customProgramCacheKey=()=>"laminate",t.onBeforeCompile=a=>{Object.assign(a.uniforms,this.uniforms,{uSeed:i,uPrism:t.userData.prism}),a.vertexShader=`varying vec3 vReflect;
`+a.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vReflect=reflect(normalize(mvPosition.xyz),normalize(normalMatrix*normal));
      `),a.fragmentShader=zn+Qm+`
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
      `)},t}foil(e){const t=new Et({...e,color:15066605,metalness:.78,roughness:.26});return t.customProgramCacheKey=()=>"lens-foil",t.onBeforeCompile=i=>{Object.assign(i.uniforms,this.uniforms),i.fragmentShader=zn+i.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 uv=vMapUv;
        vec3 ray=reflect(-normalize(vViewPosition),normal);
        float t=uv.x-.51+.11*(uv.y-.5)+ray.x*.6+ray.y*.45-.64*uPointer.x+.29*uPointer.y;
        float foilGrain=texture2D(uGrain,uv*vec2(1.46,.18)).g-.5;
        float glint=softBand(t,.012,.135)+.46*softBand(t-.28,.004,.047);
        vec3 spectral=.56+.44*cos(6.283*(vec3(.0,.67,.33)+t*3.7+ray.y*.28));
        vec3 steel=mix(vec3(.34,.38,.48),vec3(.96,.95,.93),smoothstep(.12,.88,uv.y));
        steel+=.105*foilGrain-.21*softBand(t+.25,.013,.15);
        outgoingLight=steel*.83+min(outgoingLight*.38,vec3(.28))+glint*(spectral*.76+.032);
        #include <opaque_fragment>`)},t}print(e,t){e.customProgramCacheKey=()=>"pad-ink",e.onBeforeCompile=i=>{Object.assign(i.uniforms,this.uniforms,{uPrint:{value:t}}),i.fragmentShader=zn+`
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
        `)),r.fragmentShader=zn+(a?Mo:"")+(i?$m:"")+`
uniform float uSeed;
varying vec3 vPart;
`+r.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          Surface finish = surfaceAt(${i?"vPart*1.87+vec3(.3*uSeed,.25*uSeed,0.)":"vPart"});
          ${i?jm:Km}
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
          ${t==="button"?Zm:""}
          #include <opaque_fragment>
        `)},e}dispose(){this.uniforms.uContact.value.dispose(),this.uniforms.uGrain.value.dispose(),this.slotWear.value.dispose()}}const Ar={glacier:{color:"#797fae",attenuation:"#5E6598",translucent:!0,roughness:.28,transmission:.72,opacity:.68,fresnelColor:"#CFD6F4",accentColor:"#181B22",buttonColor:"#c4c3cd",darkButtonColor:"#c2c1ca"},warmgrey:{color:"#C9C4B8",attenuation:"#B6AFA1",translucent:!1,roughness:.56,transmission:0,opacity:1,fresnelColor:"#EBE6DA",accentColor:"#6D6963",buttonColor:"#8D2248",darkButtonColor:"#333136"},custom:{color:"#7EA8C8",attenuation:"#5882A4",translucent:!0,roughness:.28,transmission:.68,opacity:.48,fresnelColor:"#DCEEFF",accentColor:"#1C2530",buttonColor:"#D0D6DC",darkButtonColor:"#B0B8C2"}};class eg{constructor(){this.aoMap=null,this.pcbMap=null,this.finish=new Jm,this.fallbackPcbMap=this._createFallbackPcbTexture(),this.shellMatPhysical=new rn({color:new Ee("#9BA3BE"),metalness:0,roughness:.28,ior:1.49,thickness:.052,transmission:.72,attenuationColor:new Ee("#747DA0"),attenuationDistance:1.35,transparent:!0,opacity:1,depthWrite:!0,side:qt,envMapIntensity:1.15,clearcoat:.18,clearcoatRoughness:.3}),this.shellMatOpaque=new Et({color:new Ee("#C9C4B8"),metalness:.02,roughness:.56,side:qt,envMapIntensity:.78}),this.shellMatFresnel=this._createFresnelShaderMaterial(),this.accentMat=new Et({color:new Ee("#1B1E26"),metalness:.08,roughness:.24,envMapIntensity:1.1}),this.pcbMat=new Et({map:this.fallbackPcbMap,color:new Ee("#a7accb"),roughness:.54,metalness:.16,side:Xt,envMapIntensity:.72}),this.buttonLightMat=new Et({color:new Ee("#C5C8CE"),roughness:.42,metalness:.02,envMapIntensity:.82}),this.buttonDarkMat=new Et({color:new Ee("#B3B7BE"),roughness:.46,metalness:.02,envMapIntensity:.78}),this.shoulderMat=new Et({color:new Ee("#CFD2D8"),roughness:.44,metalness:.02,envMapIntensity:.85}),this.ledMat=new Et({color:new Ee("#2B352D"),emissive:new Ee("#4AF572"),emissiveIntensity:0,roughness:.22,metalness:0}),Vm(this.ledMat,this.finish.uniforms),this.cartSlotMat=new Et({color:new Ee("#181B22"),roughness:.62,metalness:.2}),this.finish.install(this.buttonLightMat,"button"),this.finish.install(this.buttonDarkMat,"button"),this.finish.install(this.shoulderMat,"button"),this.finish.install(this.shellMatPhysical,"shell"),this.finish.install(this.shellMatOpaque,"shell"),this.bezelPrint=this._createBezelPrint(),this.currentExpB="fresnel",this.currentShell="glacier",this.currentCustomColor="#7EA8C8",this._tmpColor=new Ee}_createFresnelShaderMaterial(){return new yt({transparent:!0,depthWrite:!0,side:qt,uniforms:{...this.finish.uniforms,...this.finish.mouldUniforms,uBaseColor:{value:new Ee("#9BA3BE")},uFresnelColor:{value:new Ee("#D8DFF4")},uKeyDir:{value:new J(.45,.72,.82).normalize()},uFillDir:{value:new J(-.62,.25,.62).normalize()},uRimDir:{value:new J(-.55,.42,-.58).normalize()},uAoMap:{value:null},uHasAo:{value:0},uTranslucent:{value:1},uOpacity:{value:.52},uInside:{value:null},uDepth:{value:null},uResolution:{value:new je},uLens:{value:new J}},vertexShader:`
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
        ${zn}
        ${So}
        ${Mo}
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
      `})}_createBezelPrint(){return new yt({name:"Mat_BezelAccent",uniforms:this.finish.uniforms,vertexShader:`
        varying vec3 vPart;
        void main(){
          vPart=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,fragmentShader:`
        ${zn}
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
      `})}_createFallbackPcbTexture(){const e=document.createElement("canvas");e.width=256,e.height=160;const t=e.getContext("2d");t.fillStyle="#242b33",t.fillRect(0,0,256,160),t.strokeStyle="#3c4654",t.lineWidth=2;for(let a=14;a<246;a+=14)t.beginPath(),t.moveTo(a,14),t.lineTo(a,146),t.stroke();t.fillStyle="#14181f",t.fillRect(88,52,68,52),t.fillStyle="#8b95a6",t.font="bold 10px monospace",t.fillText("SUNAMI-01",93,82);const i=new di(e);return i.flipY=!1,i.colorSpace=Qt,i.needsUpdate=!0,i}bindMould(e,t){const i=this.finish.mouldUniforms,a=e?.normal||null,s=e?.roughness||null;if(!(i.uMouldNormal.value===a&&i.uMouldRoughness.value===s)){i.uMouldNormal.value=a,i.uMouldRoughness.value=s,i.uMould.value=+(!!a&&!!s);for(const r of[this.shellMatPhysical,this.shellMatOpaque,this.buttonLightMat,this.buttonDarkMat,this.shoulderMat,t]){r.normalMap=a,r.roughnessMap=s;const o=r===this.shellMatPhysical||r===this.shellMatOpaque?.66:r===t?.7:1.05;r.normalScale.set(o,-o),r.needsUpdate=!0}}}setTextures({aoMap:e,pcbMap:t,aoChannel:i=0}){const a=e||null,s=t||null,r=i===1?1:0,o=a!==this.aoMap||+!!this.shellMatFresnel.defines.HAS_UV1!==r,c=s!==this.pcbMap;if(!o&&!c)return;this.aoMap=a,this.aoMap&&(this.aoMap.channel=i,this.aoMap.flipY=!1,this.aoMap.needsUpdate=!0),this.pcbMap=s,this.pcbMap&&(this.pcbMap.flipY=!1,this.pcbMap.needsUpdate=!0);const l=this.pcbMap||this.fallbackPcbMap;if((c||!this.pcbMat.map)&&(this.pcbMat.map=l,this.pcbMat.needsUpdate=!0),o){this.shellMatPhysical.aoMap=this.aoMap,this.shellMatPhysical.aoMapIntensity=this.aoMap?.68:0,this.shellMatPhysical.needsUpdate=!0,this.shellMatOpaque.aoMap=this.aoMap,this.shellMatOpaque.aoMapIntensity=this.aoMap?.72:0,this.shellMatOpaque.needsUpdate=!0;const u=this.shellMatFresnel.uniforms;u.uAoMap.value=this.aoMap,u.uHasAo.value=this.aoMap?1:0,+!!this.shellMatFresnel.defines.HAS_UV1!==r&&(r?this.shellMatFresnel.defines.HAS_UV1=1:delete this.shellMatFresnel.defines.HAS_UV1,this.shellMatFresnel.needsUpdate=!0)}}getShellMaterial(){return this._getResolvedPreset().translucent?this.currentExpB==="physical"?this.shellMatPhysical:this.shellMatFresnel:this.currentExpB==="fresnel"?this.shellMatFresnel:this.shellMatOpaque}_getResolvedPreset(){const e=Ar[this.currentShell]||Ar.glacier;if(this.currentShell!=="custom")return e;this._tmpColor.set(this.currentCustomColor||e.color);const t=this._tmpColor.clone().multiplyScalar(.75),i=this._tmpColor.clone().lerp(new Ee("#ffffff"),.56);return{...e,color:`#${this._tmpColor.getHexString()}`,attenuation:`#${t.getHexString()}`,fresnelColor:`#${i.getHexString()}`}}applyConfig({expB:e,shell:t,customColor:i,wear:a,form:s}){a&&this.finish.setLevel(a),s&&(this.finish.uniforms.uHorizontal.value=+(s==="gba")),e&&(this.currentExpB=e),t&&(this.currentShell=t),i&&(this.currentCustomColor=i);const r=this._getResolvedPreset(),o=this.shellMatPhysical.transparent;this.shellMatPhysical.color.set(r.color).lerp(this._tmpColor.set(r.fresnelColor),.34),this.shellMatPhysical.attenuationColor.set(r.attenuation),this.shellMatPhysical.roughness=r.roughness,this.shellMatPhysical.transmission=r.translucent?r.transmission:0,this.shellMatPhysical.transparent=r.translucent,this.shellMatPhysical.opacity=1,o!==r.translucent&&(this.shellMatPhysical.needsUpdate=!0),this.shellMatOpaque.color.set(r.color),this.shellMatOpaque.roughness=r.roughness;const c=this.shellMatFresnel.transparent,l=this.shellMatFresnel.uniforms;return l.uBaseColor.value.set(r.color),l.uFresnelColor.value.set(r.fresnelColor),l.uTranslucent.value=r.translucent?1:0,l.uOpacity.value=r.translucent?Math.min(r.opacity??.52,.78):1,this.shellMatFresnel.transparent=r.translucent,this.shellMatFresnel.depthWrite=!0,this.shellMatFresnel.side=qt,c!==r.translucent&&(this.shellMatFresnel.needsUpdate=!0),this.accentMat.color.set(r.accentColor),this.buttonLightMat.color.set(r.buttonColor),this.buttonDarkMat.color.set(r.darkButtonColor),this.shoulderMat.color.set(this.currentShell==="warmgrey"?"#A5A095":"#CFD2D8"),this.getShellMaterial()}setLedState(e,t=0){this.finish.uniforms.uLamp.value=e==="off"?0:e==="boot"?.89+.055*Math.sin(t*7):.75+.035*Math.sin(t*2.4),e==="off"?(this.ledMat.emissiveIntensity=0,this.ledMat.color.set("#3A3F45")):e==="boot"?(this.ledMat.color.set("#4AF572"),this.ledMat.emissive.set("#4AF572"),this.ledMat.emissiveIntensity=1.8+Math.sin(t*7)*.35):(this.ledMat.color.set("#4AF572"),this.ledMat.emissive.set("#4AF572"),this.ledMat.emissiveIntensity=1.35+Math.sin(t*2.4)*.18)}dispose(){this.finish.dispose(),this.bezelPrint.dispose(),this.fallbackPcbMap.dispose(),this.shellMatPhysical.dispose(),this.shellMatOpaque.dispose(),this.shellMatFresnel.dispose(),this.accentMat.dispose(),this.pcbMat.dispose(),this.buttonLightMat.dispose(),this.buttonDarkMat.dispose(),this.shoulderMat.dispose(),this.ledMat.dispose(),this.cartSlotMat.dispose()}}class tg{constructor(e,t){this.cap=e,this.rod=t,this.origin=e.position.clone(),this.rodRest=t.position.clone();const{axle:i,contact:a,normal:s,travel:r,headRadius:o}=e.userData;this.pivot=new J(...i),this.axis=new J(...s);const c=new J(...a).sub(this.pivot);this.lever=c.x*this.axis.y-c.y*this.axis.x,this.offset=c.dot(this.axis)-o;const{lever:l,offset:u}=this,f=Math.sqrt(l*l-(2*u-r)*r);this.arc=2*Math.atan(-r/(l+Math.sign(l)*f))}setPress(e){const t=this.arc*e;this.cap.rotation.z=t,this.cap.position.copy(this.pivot).applyQuaternion(this.cap.quaternion).negate().add(this.pivot).add(this.origin);const i=this.lever*Math.tan(t)+this.offset*(1/Math.cos(t)-1);this.rod.position.copy(this.rodRest).addScaledVector(this.axis,i)}}const Rr={Up:[0,1],Down:[0,-1],Left:[-1,0],Right:[1,0]};class ng{constructor(e){const t=e.parent;e.updateWorldMatrix(!0,!0);const i=new en().setFromObject(e),a=this.pivot=new It;a.name="DPadHinge",t.worldToLocal(i.getCenter(a.position)),t.add(a),e.position.sub(a.position),a.add(e),this.rest=a.position.z,this.held=new Map,this.tilt=new je,this.target=new je,this.reset()}directionAt(e){const t=this.pivot.worldToLocal(e.clone());return Math.abs(t.x)>Math.abs(t.y)?t.x>0?"Right":"Left":t.y>0?"Up":"Down"}press(e,t){t!=null&&(this.held.delete(t),this.held.set(t,e)),this.target.fromArray(Rr[e]),this.tap=.083,this.active=!0}release(e){if(e==null)return this.reset();this.held.delete(e);const t=Array.from(this.held.values()).at(-1);t&&this.target.fromArray(Rr[t])}update(e){if(!this.active)return;this.tap<=0&&!this.held.size&&this.target.set(0,0),this.tap-=e;const t=this.target.lengthSq()?39:29;if(this.tilt.lerp(this.target,1-Math.exp(-t*e)),!this.held.size&&this.tap<=0&&this.tilt.lengthSq()<1e-5)return this.reset();const i=pn.degToRad(6.6);this.pivot.rotation.set(-this.tilt.y*i,this.tilt.x*i,0),this.pivot.position.z=this.rest-.0026*this.tilt.length()}reset(){this.active=!1,this.tap=0,this.held.clear(),this.tilt.set(0,0),this.target.set(0,0),this.pivot.rotation.set(0,0,0),this.pivot.position.z=this.rest}}function ig(n,e){return new yt({name:"Mat_ScreenLCD",uniforms:{...e.uniforms,uMap:{value:n},uBloom:{value:Kt.bloom},uLcdGrid:{value:.06},uMaskStrength:{value:document.documentElement.dataset.mask==="off"?0:document.documentElement.dataset.mask==="strong"?1.5:1},uWindow:{value:new St},uGap:{value:0}},vertexShader:`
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
    `})}function ag(n,e){return new yt({name:"Mat_BezelRim",uniforms:{...n.uniforms,...n.mouldUniforms,uPanel:{value:e},uBloom:{value:Kt.bloom},uAperture:{value:new St},uDepthRange:{value:new je}},transparent:!0,depthWrite:!1,side:qt,vertexShader:`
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
      ${zn}
      ${So}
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
    `})}const sg=-10,rg=["M36 12H25Q24 8 18 8Q12 8 12 11C12 16 37 12 37 27Q37 40 18 40Q0 40 0 26H11Q12 32 19 32Q25 32 25 28C25 23 1 27 1 12Q1 0 18 0Q35 0 36 12Z","M40 1H51V23Q51 31 59 31Q66 31 66 23V1H77V24Q77 40 58 40Q40 40 40 24Z","M81 39V1H92L109 23V1H119V39H108L91 17V39Z","M119 39 136 1H148L165 39H153L150 32H133L130 39ZM136 24H147L142 11Z","M165 39V1H181L189 24 198 1H213V39H203V13L193 39H185L175 13V39Z","M217 1H228V39H217Z"],og=["M0 31 18 1H30L49 31H37L24 9 16 23H27L32 31Z","M46 31V1H74C91 1 93 18 80 21L93 31H78L63 17H73Q81 12 74 9H56V31Z","M128 1 123 9H106C95 9 95 23 106 23H128L122 31H105C80 31 80 1 105 1Z","M129 1H139V12H158V1H168V31H158V20H139V31H129Z","M172 1H182V31H172Z","M182 1H195L207 22 219 1H231L213 31H201Z","M231 1H268L263 9H241V12H263L258 19H241V23H267L262 31H231Z"];function lg(n,e,t){function i(r,o,c,l,u,f,d,p=!1){const h=document.createElement("canvas");h.width=o*2,h.height=c*2;const b=h.getContext("2d");b.scale(2,2),b.translate(o/2,c/2),b.textAlign="center",b.textBaseline="middle",d(b);const v=new di(h);v.colorSpace=Qt,v.anisotropy=4;const m={map:v,transparent:!0,depthWrite:!1,toneMapped:!1},E=p?t.foil(m):new Yt(m);p||t.print(E,.29);const y=new qe(new jt(o/1e3,c/1e3),E);return y.position.set(l/1e3,u/1e3,f/1e3),y.renderOrder=5,y.userData.print=!0,y.raycast=()=>{},r.add(y),e.push(v,E),y}const{rawScene:a}=n,s=i(a,480,60,0,-239,79.65,r=>{r.fillStyle="#fff",r.scale(.84,.84),r.transform(1,0,Math.tan(sg*Math.PI/180),1,0,0);function o(c,l,u,f){c.forEach((d,p)=>{r.save(),r.translate(l+f[p],u),r.fill(new Path2D(d),"evenodd"),r.restore()})}o(rg,-266,-20,[0,0,0,3,6,6]),o(og,-11,-14,[-8,-3,2,4,3,5.5,8])},!0);s.name="SUNAMI ARCHIVE",i(a,1440,780,0,0,95,r=>{function o(l,u,f,d,p=0,h=1){r.save(),r.translate(l,u),r.rotate(p),r.globalAlpha=h;const b=r.createLinearGradient(0,-d/2,0,d/2);b.addColorStop(0,"#26284448"),b.addColorStop(.42,"#4d52711c"),b.addColorStop(1,"#b0c5fd14"),r.beginPath(),r.roundRect(-f/2,-d/2,f,d,d/2),r.fillStyle=b,r.fill(),r.lineWidth=2,r.strokeStyle="#acb3cd14",r.stroke(),r.restore()}function c(l,u,f){const d=r.createRadialGradient(l,u,f*.55,l-4,u+6,f*1.35);d.addColorStop(0,"#0b1025"),d.addColorStop(.52,"#14192aed"),d.addColorStop(.72,"#14192a8a"),d.addColorStop(1,"#14192a00"),r.fillStyle=d,r.fillRect(l-f*1.6,u-f*1.6,f*3.2,f*3.2)}o(-536,-76,247,247),o(532,-62,286,144,-.318);for(const[l,u,f]of[[601,-85,48],[464,-40,48],[-440,128,25],[-441,210,25]])c(l,u,f);r.save(),r.translate(-536,-76),r.fillStyle="#16182aee",r.shadowColor="#121429e0",r.shadowBlur=15,r.shadowOffsetX=4,r.shadowOffsetY=12;for(let l=0;l<2;l++)r.beginPath(),r.roundRect(-100,-38,200,76,9),r.fill(),r.rotate(Math.PI/2);r.restore()})}class cg{constructor(e,t){this.shellMaterials=e,this.screenRenderer=t,this.root=new It,this.root.name="ConsoleRigRoot",this.loader=new ka,this.texLoader=new Ua,this.formEntries=new Map,this.loadedTextures={ao:new Map,pcb:new Map},this.loadedTextureNames=new Set,this.activeForm="gba",this.activeEntry=null,this.screenMat=ig(t.texture,e.finish),this.lensMat=ag(e.finish,t.texture),this.buttonPressTimers=new Map,this._ownedCleanResources=[],this._cleanTrimMat=new Et({color:new Ee("#CDD2DC"),roughness:.42,metalness:.06,envMapIntensity:.85,side:qt}),e.finish.install(this._cleanTrimMat,"button"),this._tmpBox=new en,this._tmpSize=new J,this._tmpCenter=new J,this._tmpQuat=new Na,this._tmpVecA=new J,this._tmpVecB=new J}async loadForm(e){if(this.formEntries.has(e))return this.formEntries.get(e);const t=qs[e]||qs.gba,i=wi(t);let a=null;try{a=await this._loadGltf(i)}catch{a=null}const s=a?this._buildEntryFromGltf(e,a.scene,t):this._buildFallbackEntry(e);return s.group.visible=!1,this.root.add(s.group),this.formEntries.set(e,s),s}async loadTexturesForForm(e){const t=await this._loadFirstTexture(Ys.ao[e]||[],`ao-${e}`,!0),i=await this._loadFirstTexture(Ys.pcb[e]||[],`pcb-${e}`,!1);return this.loadedTextures.ao.set(e,t),this.loadedTextures.pcb.set(e,i),{aoMap:t,pcbMap:i}}async _loadFirstTexture(e,t,i){const a=i?this.loadedTextures.ao:this.loadedTextures.pcb;if(a.has(t))return a.get(t);for(const s of e){const r=wi(s);try{const o=await this._loadTexture(r);return o.flipY=!1,o.colorSpace=i?Gn:Qt,o.anisotropy=4,o.needsUpdate=!0,this.loadedTextureNames.add(s.split("/").pop()),o}catch{}}return null}_loadGltf(e){return new Promise((t,i)=>{this.loader.load(e,t,void 0,i)})}_loadTexture(e){return new Promise((t,i)=>{this.texLoader.load(e,t,void 0,i)})}_buildEntryFromGltf(e,t,i){const a=new It;a.name=`Console_${e}`,t.updateMatrixWorld(!0);const s=new en().setFromObject(t),r=s.getSize(new J),o=s.getCenter(new J),c=Math.max(r.x,r.y,.01),u=(e==="gb"?1.24:e==="gbasp"?1.26:1.44)/c;t.scale.setScalar(u),t.position.set(-o.x*u,-o.y*u,-o.z*u),a.add(t),a.updateMatrixWorld(!0);const f={},d={},p=[];t.traverse(W=>{Tc.includes(W.name)&&!f[W.name]&&(f[W.name]=W,d[W.name]=W.position.clone()),(W.name==="PCBInner_Details"||W.name==="HardwareTrim"||W.name==="ShellInternal"||W.name.startsWith("Internal"))&&p.push(W)});const h=f.ShellOuter?.material;let b=null;if(e==="gba"&&h?.normalMap&&h.roughnessMap){b={normal:h.normalMap,roughness:h.roughnessMap};for(const W of Object.values(b))W.anisotropy=4,this.loadedTextureNames.add(W.name)}const v=this._extractScreenLocalCorners(f.ScreenPlane,e),m=new Nt().copy(a.matrixWorld).invert(),E=new J;let y=.6,w=.4;if(f.ScreenPlane){const W=new Nt().multiplyMatrices(m,f.ScreenPlane.matrixWorld),V=v.map(N=>N.clone().applyMatrix4(W));for(const N of V)E.add(N);E.multiplyScalar(.25),y=V[0].distanceTo(V[1]),w=V[0].distanceTo(V[3])}const R=new It;R.name="SeatedCartMount";const T=e==="gba"?f.CartSlot:null,P=T?.position||new J(0,.39,-.04);R.position.copy(P).sub(o).multiplyScalar(u),R.userData.seatedOffsetY=(T?.userData.seatedOffsetY??-.04)*u,R.userData.seatedOffsetZ=(T?.userData.seatedOffsetZ??0)*u,R.userData.seatedScale=.6*u/.475,a.add(R);const x=f.ScreenPlane,A=x?.userData.window;let F=null;if(A&&f.ShellAccent){const[W,V,N,B,H]=A,j=new en().setFromObject(f.ShellAccent).max,le=t.worldToLocal(j).x;F=new J((W+B/2+le)*.5,V-H/2+.022,N).sub(x.position)}const I=new en().setFromObject(a),O={form:e,group:a,rawScene:t,mould:b,nodes:f,internalNodes:p,nodeBasePos:d,screenLocalCorners:v,screenLocalCenter:E,lensMark:F,screenLocalW:y,screenLocalH:w,shellLocalBox:I,slotMount:R,isFallback:!1,modelFile:i.split("/").pop()};f.DPad&&(O.pad=new ng(f.DPad)),O.shoulders={};for(const W of["L","R"]){const V="Btn"+W,N=f[V],B=t.getObjectByName("InternalPlunger"+W);N?.userData.axle&&B&&(O.shoulders[V]=new tg(N,B))}return e==="gba"&&Wm(t),this._bindMaterials(O),e==="gba"&&lg(O,this._ownedCleanResources,this.shellMaterials.finish),O}_buildFallbackEntry(e){const t=new It;t.name=`ConsoleFallback_${e}`;const i={},a={},s=e==="gb"||e==="gbasp"?.92:1.44,r=e==="gb"?1.46:e==="gbasp"?1.56:.84,o=.24,c=new qe(new Sn(s,r,o),this.shellMaterials.getShellMaterial());c.name="ShellOuter",t.add(c),i.ShellOuter=c;const l=new qe(new Sn(s*.86,r*.8,.03),this.shellMaterials.pcbMat);l.name="PCBInner",l.position.set(0,0,-.02),t.add(l),i.PCBInner=l;const u=e==="gb"?.62:.68,f=u/(Ks[e]||1.5),d=new qe(new jt(u,f),this.screenMat);d.name="ScreenPlane",d.position.set(0,.04,o*.5+.008),t.add(d),i.ScreenPlane=d;const p=new qe(new Sn(.56,.06,.08),this.shellMaterials.cartSlotMat);p.name="CartSlot",p.position.set(0,r*.5,-.02),t.add(p),i.CartSlot=p;const h=new It;h.position.set(0,r*.5,-.02),t.add(h);const b=this._extractScreenLocalCorners(d,e);return{form:e,group:t,rawScene:t,nodes:i,internalNodes:[],nodeBasePos:a,screenLocalCorners:b,screenLocalCenter:d.position.clone(),screenLocalW:u,screenLocalH:f,shellLocalBox:new en().setFromObject(t),slotMount:h,isFallback:!0,modelFile:`fallback-${e}`}}_extractScreenLocalCorners(e,t){if(e?.userData.window){const[r,o,,c,l]=e.userData.window;return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,f])=>new J(r+u*c/2,o+f*l/2,e.position.z).sub(e.position))}if(e&&e.isMesh&&e.geometry){e.geometry.computeBoundingBox();const r=e.geometry.boundingBox;if(r){const o=(r.min.z+r.max.z)*.5;return[new J(r.min.x,r.min.y,o),new J(r.max.x,r.min.y,o),new J(r.max.x,r.max.y,o),new J(r.min.x,r.max.y,o)]}}const i=Ks[t]||1.5,a=.34,s=a/i;return[new J(-a,-s,0),new J(a,-s,0),new J(a,s,0),new J(-a,s,0)]}_bindMaterials(e){const{nodes:t,internalNodes:i}=e,a=(l,u,f=3)=>{l&&l.traverse(d=>{d.isMesh&&(d.material=u,d.renderOrder=f)})};this.shellMaterials.bindMould(e.mould,this._cleanTrimMat);const s=this.shellMaterials.getShellMaterial();if(t.ShellOuter){let l=0,u=null;t.ShellOuter.traverse(f=>{!f.isMesh||f.userData.print||(f.geometry?.attributes?.uv1&&(l=1),f.material?.aoMap&&!f.userData.originalAoMap&&(f.userData.originalAoMap=f.material.aoMap),f.userData.originalAoMap&&(u=f.userData.originalAoMap),f.material=s,f.renderOrder=2)}),this.shellMaterials.setTextures({aoMap:this.shellMaterials.aoMap||u,pcbMap:this.shellMaterials.pcbMap,aoChannel:l})}t.PCBInner&&t.PCBInner.traverse(l=>{l.isMesh&&(l.material=this.shellMaterials.pcbMat,l.renderOrder=0)});for(const l of i||[])l.traverse(u=>{u.isMesh&&(u.renderOrder=1)});a(t.ScreenPlane,this.screenMat,3);const r=t.ScreenPlane,o=this.screenMat.uniforms;if(r?.userData.window){const[l,u,f,d,p]=r.userData.window;o.uGap.value=f-r.position.z,o.uWindow.value.set(l-r.position.x,u-r.position.y,d,p),this.lensMat.uniforms.uAperture.value.set(l,u,d,p),this.lensMat.uniforms.uDepthRange.value.fromArray(r.userData.glassBounds)}else o.uGap.value=0;t.ShellAccent&&t.ShellAccent.traverse(l=>{if(!l.isMesh||l.userData.print)return;const u=String(l.material?.name||"");if(u==="Mat_DisplaySeal")return;if(e.form==="gba"&&u==="Mat_BezelRim"&&r?.userData.window){l.material=this.lensMat,l.renderOrder=6;return}if(e.form==="gba"&&u==="Mat_BezelAccent"){l.material=this.shellMaterials.bezelPrint,l.renderOrder=3;return}if(!!l.material?.map||u.includes("Accent")||u.includes("Print")||u.includes("Plate")||u.includes("Plaque")){l.renderOrder=3;return}l.material=this.shellMaterials.accentMat,l.renderOrder=3});const c=(l,u)=>{l&&l.traverse(f=>{if(!f.isMesh||f.userData.print)return;const d=String(f.material?.name||"");if(f.material?.map||d.includes("Cap")||d.includes("WellFrosted")){f.renderOrder=3;return}f.material=u,f.renderOrder=3})};t.HardwareTrim&&t.HardwareTrim.traverse(l=>{if(!l.isMesh||l.userData.print)return;const u=String(l.material?.name||"");if(u==="Mat_LinkPort"){l.renderOrder=3;const f=l.material;f.envMapIntensity=1.12,f.customProgramCacheKey=()=>"link-port",f.onBeforeCompile=d=>{d.vertexShader=`varying vec3 vSocket;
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
                #include <opaque_fragment>`)};return}(e.form==="gba"||u.includes("GRHardware"))&&(l.material=this._cleanTrimMat,l.renderOrder=3)}),a(t.PowerLED,this.shellMaterials.ledMat,4),c(t.DPad,this.shellMaterials.buttonDarkMat),c(t.BtnA,this.shellMaterials.buttonLightMat),c(t.BtnB,this.shellMaterials.buttonLightMat),c(t.BtnStart,this.shellMaterials.buttonDarkMat),c(t.BtnSelect,this.shellMaterials.buttonDarkMat),c(t.BtnL,this.shellMaterials.shoulderMat),c(t.BtnR,this.shellMaterials.shoulderMat),t.CartSlot&&t.CartSlot.traverse(l=>{if(!l.isMesh||l.userData.print)return;const u=String(l.material?.name||"");if(u.includes("Gold")||u.includes("Metal")){l.renderOrder=1;return}l.material=this.shellMaterials.cartSlotMat,l.renderOrder=1})}async setActiveForm(e){const t=["gba","gb","gbasp"].includes(e)?e:"gba";this.activeForm=t;const i=await this.loadForm(t),a=await this.loadTexturesForForm(t);this.shellMaterials.setTextures(a),this.shellMaterials.applyConfig({});for(const[s,r]of this.formEntries.entries())r.group.visible=s===t;return this.activeEntry!==i&&this.activeEntry?.pad?.reset(),this.activeEntry=i,this._bindMaterials(i),i}refreshMaterials(){this.activeEntry&&this._bindMaterials(this.activeEntry)}pressButton(e){this.buttonPressTimers.set(e,.14)}update(e){if(this.activeEntry){this.activeEntry.pad?.update(e);for(const[t,i]of this.buttonPressTimers.entries()){const a=i-e,s=this.activeEntry.nodes[t],r=this.activeEntry.nodeBasePos[t];if(s&&r)if(a<=0)s.position.copy(r),this.activeEntry.shoulders?.[t]?.setPress(0),this.buttonPressTimers.delete(t);else{const o=Math.sin(a/.14*Math.PI),c=this.activeEntry.shoulders?.[t];c?c.setPress(o):s.position.set(r.x,r.y,r.z-o*.014),this.buttonPressTimers.set(t,a)}else this.buttonPressTimers.delete(t)}}}setScreenLcdGrid(e){this.screenMat.uniforms.uLcdGrid.value=e}getScreenMetricsLocal(){if(!this.activeEntry)return{center:new J(0,0,.08),w:.6,h:.4,shellW:1.44,shellH:.84};const e=this.activeEntry,t=e.shellLocalBox.getSize(this._tmpSize);return{center:e.screenLocalCenter,w:e.screenLocalW,h:e.screenLocalH,shellW:t.x,shellH:t.y}}getScreenCornersWorld(e){if(!this.activeEntry||!this.activeEntry.nodes.ScreenPlane)return!1;this.root.updateMatrixWorld(!0);const t=this.activeEntry.nodes.ScreenPlane,i=this.activeEntry.screenLocalCorners;for(let a=0;a<4;a++)e[a].copy(i[a]).applyMatrix4(t.matrixWorld);return!0}getScreenCenterWorld(e){if(!this.activeEntry||!this.activeEntry.nodes.ScreenPlane)return e.copy(this.root.position);this.root.updateMatrixWorld(!0);const t=this.activeEntry.screenLocalCorners;e.set(0,0,0);for(let i=0;i<4;i++)e.add(t[i]);return e.multiplyScalar(.25).applyMatrix4(this.activeEntry.nodes.ScreenPlane.matrixWorld),e}getScreenNormalWorld(e){return!this.activeEntry||!this.activeEntry.nodes.ScreenPlane?e.set(0,0,1):(this.root.updateMatrixWorld(!0),this.activeEntry.nodes.ScreenPlane.getWorldQuaternion(this._tmpQuat),e.set(0,0,1).applyQuaternion(this._tmpQuat).normalize(),e.z<0&&e.negate(),e)}getSlotMount(){return this.activeEntry?.slotMount||null}getCartSlotWorldPosition(e){const t=this.getSlotMount();return t?(this.root.updateMatrixWorld(!0),t.getWorldPosition(e)):e.set(0,.25,0)}getLoadedInfo(){const e=[],t=[];for(const i of this.formEntries.values())i.isFallback?t.push(i.modelFile):e.push(i.modelFile);return{loadedModels:e,fallbackModels:t,loadedTextures:Array.from(this.loadedTextureNames)}}dispose(){for(const e of this.formEntries.values()){if(e.mould)for(const t of Object.values(e.mould))t.dispose();e.group.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.dispose()})}this.formEntries.clear();for(const e of this.loadedTextures.ao.values())e&&e.dispose();for(const e of this.loadedTextures.pcb.values())e&&e.dispose();for(const e of this._ownedCleanResources)e.dispose();this._ownedCleanResources=[],this._cleanTrimMat.dispose(),this.screenMat.dispose(),this.lensMat.dispose()}}const Rn=128;class dg{constructor(e){this.spec=e;const t=e?.zzzArchiveFilter||{};this.overlayScene=new Hi,this.overlayCamera=new Wi(-1,1,1,-1,0,1),this.overlayMat=new yt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:0},uShutter:{value:0},uShutterPos:{value:0},uChroma:{value:0},uFlash:{value:0},uLcdOpacity:{value:0},uFilterStrength:{value:.72},uScanlineOpacity:{value:t.scanlineOpacity??.055},uGrainStrength:{value:t.grainStrength??.028},uEdgeChromaPx:{value:t.edgeChromaPx??1.4},uMaskRect:{value:new St(0,0,0,0)},uAccent:{value:new Ee(e?.palette?.accent||"#E8F700")},uResolution:{value:new je(1440,900)}},vertexShader:`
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
      `}),this.overlayGeo=new jt(2,2),this.overlayMesh=new qe(this.overlayGeo,this.overlayMat),this.overlayMesh.frustumCulled=!1,this.overlayScene.add(this.overlayMesh),this.positions=new Float32Array(Rn*3),this.velocities=new Float32Array(Rn*3),this.lives=new Float32Array(Rn),this.maxLives=new Float32Array(Rn),this.colors=new Float32Array(Rn*3),this.sparkGeo=new ci,this.sparkGeo.setAttribute("position",new nn(this.positions,3)),this.sparkGeo.setAttribute("aLife",new nn(this.lives,1)),this.sparkGeo.setAttribute("aMaxLife",new nn(this.maxLives,1)),this.sparkGeo.setAttribute("aColor",new nn(this.colors,3)),this.sparkMat=new yt({transparent:!0,depthTest:!1,depthWrite:!1,blending:xa,vertexShader:`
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
      `}),this.points=new eo(this.sparkGeo,this.sparkMat),this.points.frustumCulled=!1,this.points.visible=!1,this.activeSparkCount=0,this._sparkCursor=0,this._tmpColor=new Ee,this._paletteHex=["#E8F700","#58c4ff","#f472b6","#ffffff"]}attachSparksTo(e){e.add(this.points)}setMotionSpec(e){this.spec=e;const t=e?.zzzArchiveFilter||{},i=this.overlayMat.uniforms;t.scanlineOpacity!==void 0&&(i.uScanlineOpacity.value=t.scanlineOpacity),t.grainStrength!==void 0&&(i.uGrainStrength.value=t.grainStrength),t.edgeChromaPx!==void 0&&(i.uEdgeChromaPx.value=t.edgeChromaPx)}setResolution(e,t){this.overlayMat.uniforms.uResolution.value.set(Math.max(1,e),Math.max(1,t))}setAccent(e){e&&(this.overlayMat.uniforms.uAccent.value.set(e),this._paletteHex[0]=e)}setArchiveFilter(e){this.overlayMat.uniforms.uFilterStrength.value=We(e,0,1)}setReadingMaskRect(e,t,i){const a=this.overlayMat.uniforms.uMaskRect.value;if(!e||!e.visible||t<=0||i<=0){a.set(0,0,0,0);return}const s=We(e.left/t,0,1),r=We((e.left+e.width)/t,0,1),o=We(1-(e.top+e.height)/i,0,1),c=We(1-e.top/i,0,1);a.set(s,o,r,c)}cancel(){this.activeSparkCount=0,this.lives.fill(0),this.points.visible=!1,this.setFlash(0),this.setShutterState(0,!1)}burst(e,t=48,i=2.6){const a=Math.min(Rn,t|0);for(let s=0;s<a;s++){const r=this._sparkCursor%Rn;this._sparkCursor++;const o=r*3;this.positions[o]=e.x+(Math.random()-.5)*.2,this.positions[o+1]=e.y+(Math.random()-.5)*.14,this.positions[o+2]=e.z+.16;const c=Math.PI*2*s/a+(Math.random()-.5)*.35,l=i*(.45+Math.random()*.9);this.velocities[o]=Math.cos(c)*l,this.velocities[o+1]=Math.sin(c)*l*.85,this.velocities[o+2]=(Math.random()-.2)*l*.5;const u=.24+Math.random()*.24;this.lives[r]=u,this.maxLives[r]=u,this._tmpColor.set([16756312,9038591,16774868][s%3]),this.colors[o]=this._tmpColor.r,this.colors[o+1]=this._tmpColor.g,this.colors[o+2]=this._tmpColor.b}this.points.visible=!0,this.activeSparkCount=Math.max(this.activeSparkCount,a),this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.aLife.needsUpdate=!0,this.sparkGeo.attributes.aMaxLife.needsUpdate=!0,this.sparkGeo.attributes.aColor.needsUpdate=!0}setShutterState(e,t){const i=this.overlayMat.uniforms;if(!t){i.uShutter.value=0,i.uChroma.value=0,i.uFlash.value=0;return}const a=We(e,0,1),s=Math.sin(a*Math.PI);i.uShutter.value=s*.9,i.uShutterPos.value=1-a,i.uChroma.value=s*(this.spec.chromaticAberration?.maxOffset||.012)*40,i.uFlash.value=Math.pow(Math.max(0,1-Math.abs(a-.55)*4),2)*.5}setFlash(e){this.overlayMat.uniforms.uFlash.value=We(e,0,1)}setLcdOpacity(e){this.overlayMat.uniforms.uLcdOpacity.value=We(e,0,.12)}update(e,t){if(this.overlayMat.uniforms.uTime.value=t,this.activeSparkCount<=0)return;const i=Math.pow(.94,e*60);let a=0;for(let s=0;s<Rn;s++){let r=this.lives[s];if(r<=0)continue;if(r-=e,r<=0){this.lives[s]=0;continue}a++,this.lives[s]=r;const o=s*3;this.positions[o]+=this.velocities[o]*e,this.positions[o+1]+=this.velocities[o+1]*e,this.positions[o+2]+=this.velocities[o+2]*e,this.velocities[o]*=i,this.velocities[o+1]=this.velocities[o+1]*i-1*e}this.activeSparkCount=a,this.points.visible=a>0,this.sparkGeo.attributes.position.needsUpdate=!0,this.sparkGeo.attributes.aLife.needsUpdate=!0}renderOverlay(e){const t=this.overlayMat.uniforms;if(!(t.uShutter.value>.001||t.uFlash.value>.001||t.uLcdOpacity.value>.001||t.uFilterStrength.value>.01))return;const a=e.autoClear;e.autoClear=!1,e.clearDepth(),e.render(this.overlayScene,this.overlayCamera),e.autoClear=a}dispose(){this.overlayGeo.dispose(),this.overlayMat.dispose(),this.sparkGeo.dispose(),this.sparkMat.dispose()}}class fg{constructor(){this.camPos=new J(0,0,4.2),this.camTarget=new J(0,0,0),this.targetCamPos=new J(0,0,4.2),this.targetCamTarget=new J(0,0,0),this.consolePos=new J(0,-.22,0),this.consoleRot=new Mi(0,0,0),this.consoleScale=2.4,this._corners=[new J,new J,new J,new J],this._mark=new J,this._rectCache={left:0,top:0,width:0,height:0,visible:!1}}_viewportAtZ0(e){const t=Math.max(.5,this.targetCamPos.z),i=pn.degToRad(e.fov),a=2*t*Math.tan(i*.5);return{w:a*e.aspect,h:a}}computeBootConsolePose(e,t,i,a){const s=e.getScreenMetricsLocal(),r=this._viewportAtZ0(t),o=r.w*.87/Math.max(.4,s.shellW),c=r.h*.68/Math.max(.4,s.shellH),l=Math.min(o,c);return i.set(0,-.19,0),a.set(0,0,0),l}computeReadingConsolePose(e,t,i,a,s,r=1){const o=e.getScreenMetricsLocal(),c=this._viewportAtZ0(t);if(i==="breakout"){const w=c.h*1.45/Math.max(.2,o.h);return a.set(-o.center.x*w,-o.center.y*w,0),s.set(0,0,0),w}if(this.whole)return this.computeBootConsolePose(e,t,a,s);const l=Ht(),u=l&&t.aspect>=1.15,f=t.aspect<.95,d=Fa(),p=d?1-d/innerHeight:u?1.06:f?Math.min(.735,.78-56/window.innerHeight):.735,h=c.h*p/Math.max(.2,o.h),b=c.w*(t.aspect<.95?3:.78)/Math.max(.2,o.w),v=d?h:Math.min(h,b),m=r===1?v:Ae(Math.min(c.w*.95/o.w,c.h*.73/o.h),v,r),E=d?-.5*c.h*d/innerHeight:u?.32*c.h-.5*o.h*v:-.235+(.735-p)*c.h*.5,y=Ae(-.08*c.h,E,r);return a.set(-o.center.x*m,y-o.center.y*m,-o.center.z*m),s.set(0,0,0),m}computeBrowseConsolePose(e,t,i,a,s){const r=e.getScreenMetricsLocal(),o=this._viewportAtZ0(t),c=o.w*.86/Math.max(.4,r.shellW),l=o.h*.68/Math.max(.4,r.shellH),u=Math.min(c,l),f=pn.degToRad(We(i??54,42,66));return a.set(0,-.53,-.24),s.set(f,0,0),u}projectScreenRect(e,t,i,a,s,r){const o=this._rectCache;if(o.quad=null,o.lens=null,!e||i<=0||a<=0)return o.left=0,o.top=0,o.width=0,o.height=0,o.visible=!1,o;if(s==="breakout"&&(r==="reading_zoom"||r==="landing_zoom"))return o.left=0,o.top=0,o.width=i,o.height=a,o.visible=!0,o;if(t.updateMatrixWorld(),!e.getScreenCornersWorld(this._corners))return o.left=0,o.top=0,o.width=0,o.height=0,o.visible=!1,o;const l=[];let u=1/0,f=-1/0,d=1/0,p=-1/0,h=!1;for(let E=0;E<4;E++){const y=this._corners[E];y.project(t),y.z>=-1&&y.z<=1&&(h=!0);const w=(y.x*.5+.5)*i,R=(-y.y*.5+.5)*a;l.push({x:w,y:R}),w<u&&(u=w),w>f&&(f=w),R<d&&(d=R),R>p&&(p=R)}o.quad=l.reverse();const b=e.activeEntry;if(b.lensMark){const E=this._mark.copy(b.lensMark).applyMatrix4(b.nodes.ScreenPlane.matrixWorld).project(t);o.lens={x:(1+E.x)*.5*i,y:(1-E.y)*.5*a}}const v=Math.max(0,f-u),m=Math.max(0,p-d);return o.left=Math.round(u*10)/10,o.top=Math.round(d*10)/10,o.width=Math.round(v*10)/10,o.height=Math.round(m*10)/10,o.visible=h&&v>8&&m>8,o}dampToTarget(e,t=9){const i=1-Math.exp(-t*We(e,0,.1));this.camPos.x=Ae(this.camPos.x,this.targetCamPos.x,i),this.camPos.y=Ae(this.camPos.y,this.targetCamPos.y,i),this.camPos.z=Ae(this.camPos.z,this.targetCamPos.z,i),this.camTarget.x=Ae(this.camTarget.x,this.targetCamTarget.x,i),this.camTarget.y=Ae(this.camTarget.y,this.targetCamTarget.y,i),this.camTarget.z=Ae(this.camTarget.z,this.targetCamTarget.z,i)}snapToTarget(){this.camPos.copy(this.targetCamPos),this.camTarget.copy(this.targetCamTarget)}}class ug{constructor(e,t={}){this.canvas=e,this.options=t||{},this.motionSpec=yc(this.options.motionSpec),this.cartridges=Array.isArray(this.options.cartridges)?this.options.cartridges:[],this.experiments=this._normalizeExperiments(this.options.experiments),this.aesthetics={form:"gba",shell:"glacier",customColor:"#7EA8C8",wear:"used",...this.options.aesthetics||{}};const i=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;this.reducedMotion=!!(this.options.reducedMotion??i),this.initialRoute=this.options.initialRoute||null,this.onStateChange=typeof this.options.onStateChange=="function"?this.options.onStateChange:()=>{},this.onCartridgeHover=typeof this.options.onCartridgeHover=="function"?this.options.onCartridgeHover:()=>{},this.onCartridgeSelect=typeof this.options.onCartridgeSelect=="function"?this.options.onCartridgeSelect:()=>{},this.onBootComplete=typeof this.options.onBootComplete=="function"?this.options.onBootComplete:()=>{},this.onAudioCue=typeof this.options.onAudioCue=="function"?this.options.onAudioCue:()=>{},this.state="boot",this.phase="boot_static",this.bootSkipped=!1,this.startAt=null,this.bootElapsedMs=0,this.bootStartWallMs=0,this._renderedFrameCount=0,this.bootChimeFired=!1,this.confirmFired=!1,this.transitionState=null,this.activeSectionId=null,this.selectedCartridgeId=null,this.hoveredCartridgeId=null,this.disposed=!1,this.initialized=!1,this.renderer=null,this.scene=null,this.shelfScene=null,this.camera=null,this.studio=null,this.screenRenderer=null,this.shellMaterials=null,this.consoleRig=null,this.shelf=null,this.effects=null,this.handoff=new fg,this.raycaster=new wc,this.pointerNdc=new je(-10,-10),this.pointerParallax=new je(0,0),this._frameSamples=new Float32Array(60),this._frameSampleCount=0,this._frameSampleIdx=0,this._lastRafTime=0,this._elapsedSec=0,this.lcdScale=(this.options.lcd??70)/70,this._rafId=0,this._rendererBackend="unknown",this._targetConsolePos=new J(0,-.24,0),this._targetConsoleRot=new Mi(0,0,0),this._targetConsoleScale=2.4,this._bootP0=new J,this._bootR0=new Mi,this._bootP1=new J,this._bootR1=new Mi,this._tmpVecA=new J,this._tmpVecB=new J,this._formSwapToken=0,this._lastEmittedPhase="",this._lastRectCheck=null,this._onResize=this._handleResize.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerDown=this._handlePointerDown.bind(this),this._onPointerLeave=this._handlePointerLeave.bind(this),this._onWheel=this._handleWheel.bind(this),this._tickBound=this._tick.bind(this)}_normalizeExperiments(e={}){const t={expA:"framed_zoom",expB:"fresnel",expC:"insert_ritual",swapSpeed:Ac,expD:"adaptive",...e};return t.expA==="inframe"&&(t.expA="framed_zoom"),t.expC==="eject850"&&(t.expC="insert_ritual"),t}async init(){if(this.initialized||this.disposed)return;this.renderer=new Lp({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});const e=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(e),this.renderer.outputColorSpace=Qt,this.renderer.toneMapping=La,this.renderer.toneMappingExposure=1.08,this.renderer.info.autoReset=!1,"transmissionResolutionScale"in this.renderer&&(this.renderer.transmissionResolutionScale=.65),this._detectBackend(),this.scene=new Hi,this.scene.background=new Ee(this.motionSpec.palette.bgBottom||"#0A0D13"),this.shelfScene=new Hi;const t=new no("#F4F6FC","#313748",1.45),i=new In("#FFFDF5",1.75);i.position.set(1.6,3.8,4.4);const a=new In("#B9CDFF",.9);a.position.set(-2.5,2,2.5),this.shelfScene.add(t,i,a),this.railLights={sHemi:t,sKey:i};const{width:s,height:r}=this._getCanvasSize();this.camera=new ei(36,s/Math.max(1,r),.1,30),this.camera.position.set(0,0,4.2),this.camera.lookAt(0,0,0),this.renderer.setSize(s,r,!1),this.studio=new Gm(this.renderer,this.scene,this.motionSpec),this.shelfScene.environment=this.scene.environment,this.screenRenderer=new Rc(this.motionSpec),this.screenRenderer.setForm(this.aesthetics.form),this.screenRenderer.setCartridgeCount(this.cartridges.length),this.shellMaterials=new eg,this.interior=new Hm(this.studio.lights,this.shellMaterials.shellMatFresnel),this.shellMaterials.applyConfig({expB:this.experiments.expB,form:this.aesthetics.form,wear:this.aesthetics.wear,shell:this.aesthetics.shell,customColor:this.aesthetics.customColor}),this.consoleRig=new cg(this.shellMaterials,this.screenRenderer),this.scene.add(this.consoleRig.root),this.shelf=new Tm(this.motionSpec,this.shellMaterials.finish),this.shelf.reducedMotion=this.reducedMotion,this.shelfScene.add(this.shelf.root),this.shelf.attachFlyingTo(this.shelfScene,this.scene),this.effects=new dg(this.motionSpec),this.effects.attachSparksTo(this.scene),this.effects.setResolution(s,r);const o=new URLSearchParams(location.search),c=o.get("light")!=="studio",l=o.get("focus")!=="off";this.studio.archiveEnabled=o.get("archive")!=="off";const u=c||l?Cr(()=>import("./OpticsStudy-ByJT6lhr.js"),__vite__mapDeps([3,4,5,6,1]),import.meta.url).then(d=>d.installOptics(this,c,l)).catch(d=>console.warn("Using studio lighting",d)):null;if(await Promise.all([u,this.consoleRig.setActiveForm(this.aesthetics.form),this.shelf.init(),this.screenRenderer.ready,this.studio.ready]),this.disposed)return;this.shelf.resize(this.camera.aspect),this.shelf.setCartridges(this.cartridges),this._syncVisualOverlays(),window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerdown",this._onPointerDown),document.documentElement.addEventListener("pointerleave",this._onPointerLeave),this.canvas.addEventListener("wheel",this._onWheel,{passive:!0}),this.handoff.whole=!!this.options.whole;const f=this._parseInitialRoute(this.initialRoute);f?(this.bootSkipped=!0,this._enterReadingImmediate(f)):this.reducedMotion?(this.bootSkipped=!0,this._enterLandingImmediate()):this._startBootState(),this._visibility=()=>{const d=performance.now();if(document.hidden){this.hideTime=d;return}if(!this.hideTime)return;const p=h=>h&&h+d-Math.max(h,this.hideTime);this.bootStartWallMs=p(this.bootStartWallMs),this.startAt=p(this.startAt);for(const h of[this.transitionState,this.viewTween])h?.startWallMs&&(h.startWallMs=p(h.startWallMs)),h?.start&&(h.start=p(h.start));this._lastRafTime=d,this.hideTime=null,this.wake()},document.addEventListener("visibilitychange",this._visibility),this._visibility(),this.initialized=!0,this._lastRafTime=performance.now(),this._rafId=requestAnimationFrame(this._tickBound)}_startBootState(){this.peek=null,this.returning=!1,this.viewTween=null,this.screenRenderer.samples.length=0,this.transitionState=null,this._setHoveredId(null),this.shelf.seatImmediate(Tt.id,this.consoleRig.getSlotMount()),this.screenRenderer.prepareLoadCard(Tt),this.shelf.setBrowseActive(!1),this.state="boot",this.phase="boot_static",this.startAt=null,this.bootElapsedMs=0,this.bootStartWallMs=0,this.titleReady=!1,this._renderedFrameCount=0,this.bootChimeFired=!1,this.confirmFired=!1,this.shellMaterials.setLedState("off"),this.screenRenderer.updateBootStatic(0,.25),this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState("boot",{phase:"boot_static",instant:!0})}_snapConsoleToTarget(){this.consoleRig&&(this.consoleRig.root.position.copy(this._targetConsolePos),this.consoleRig.root.rotation.copy(this._targetConsoleRot),this.consoleRig.root.scale.setScalar(this._targetConsoleScale),this.consoleRig.root.updateMatrixWorld(!0))}_detectBackend(){try{const e=this.renderer.getContext(),t=e.getExtension("WEBGL_debug_renderer_info");if(t){const i=e.getParameter(t.UNMASKED_RENDERER_WEBGL);if(i){this._rendererBackend=String(i);return}}this._rendererBackend=String(e.getParameter(e.RENDERER)||"webgl2")}catch{this._rendererBackend="webgl-unknown"}}_parseInitialRoute(e){if(!e||typeof e!="string")return null;const t=e.replace(/^#/,"").trim();return!t||t==="shelf"||t==="home"?null:t}_getCanvasSize(){const e=this.canvas.getBoundingClientRect();return{width:Math.max(1,Math.round(e.width||window.innerWidth||1440)),height:Math.max(1,Math.round(e.height||window.innerHeight||900))}}_handleResize(){if(this.disposed||!this.renderer||!this.camera)return;this.cancelRackTouch?.();const{width:e,height:t}=this._getCanvasSize();if(this.wake(),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.shelf.resize(this.camera.aspect),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,t,!1),this.effects?.setResolution(e,t),this._recomputeConsoleTargetForPhase(),this.shelf.insertAnim?.turn&&this.phase==="cart_flip_insert"){const i=this.shelf.insertAnim;i.turn=_r(this,i),i.turn(We((i.timeline.elapsedMs||0)/i.timeline.flipMs,0,1))}(this.phase==="landing_zoom"||this.phase==="reading_zoom")&&this._snapConsoleToTarget(),this._syncVisualOverlays()}_handleWheel(e){if(!this.initialized||this.disposed)return;const t=this.canvas.getBoundingClientRect();if((t.height>0?(e.clientY-t.top)/t.height:1)<=.22&&this.shelf.getCanScroll()){const a=Math.sign(e.deltaY||e.deltaX);a!==0&&this.scrollShelf(a)}}_handlePointerMove(e){if(!this.initialized||this.disposed)return;const t=this.canvas.getBoundingClientRect();if(t.width<=0||t.height<=0)return;const i=(e.clientY-t.top)/t.height;if(this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-(i*2-1),e.pointerType==="touch"||(this.pointerParallax.copy(this.pointerNdc),this.wake(),this.state==="transition"))return;if(this.state==="boot"&&this.startAt===null||this.state==="landing"||this.state==="reading"){const s=e.target===this.canvas&&(i<.18||this.peek)?this._raycastCartridgeId():null;this._peek(s),e.target===this.canvas&&(this.canvas.style.cursor=s||this._buttonHit()?"pointer":"default");return}this.state==="shelf"?this._updateRaycastHover():this.canvas.style.cursor=this._buttonHit()?"pointer":"default"}_peek(e){this.peek===e||!e&&!this.peek||(this.peek=e,this.shelf.setBrowseActive(!!e,{onTitle:this.state==="boot"}),this._setHoveredId(e),this.wake(),!(this.reducedMotion||this.state==="boot")&&(e?(this.viewTween=null,this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,this.motionSpec.shelfHover?.consolePitchDeg??54,this._targetConsolePos,this._targetConsoleRot)):this._recomputeConsoleTargetForPhase()))}get tracking(){return!this.reducedMotion&&(this.state==="landing"||!!this.peek||!!this.returning)}_restPose(e){const t=this.consoleRig.root,i=this.reducedMotion?1:1-Math.exp(-e*12),a=this.shellMaterials.finish.uniforms.uPointer.value,s=this.state==="landing"&&!this.reducedMotion;if(this.peek&&(this.returning=!0),this.returning&&(t.position.lerp(this._targetConsolePos,i),t.scale.setScalar(Ae(t.scale.x,this._targetConsoleScale,i)),t.rotation.x=Ae(t.rotation.x,this._targetConsoleRot.x,i),t.rotation.y=Ae(t.rotation.y,this.peek?a.x*.04:0,i),!this.peek&&Math.abs(t.scale.x-this._targetConsoleScale)<.001&&t.position.distanceTo(this._targetConsolePos)<.001&&(this.returning=!1,this._snapConsoleToTarget(),this.options.onGeometryChange?.())),s&&!this.peek){const r=this.returning?i:1;this._pointerPose(0,r)}}_buttonHit(){const{nodes:e}=this.consoleRig.activeEntry;this.raycaster.setFromCamera(this.pointerNdc,this.camera);for(const t of["BtnA","BtnB","BtnStart","BtnSelect","DPad","BtnL","BtnR"]){const i=e[t];if(!i)continue;const[a]=this.raycaster.intersectObject(i,!0);if(a)return t!=="DPad"?t:this.consoleRig.activeEntry.pad.directionAt(a.point)}if(e.ShellAccent&&this.raycaster.intersectObject(e.ShellAccent,!0).length){if(this.state==="boot")return"screen";if(this.state==="shelf")return"BtnB";if(["landing","reading"].includes(this.state))return"zoom"}return(this.state==="boot"||this.state==="shelf")&&e.ShellOuter&&this.raycaster.intersectObject(e.ShellOuter,!1).length?this.state==="boot"?"screen":"BtnB":null}startTitle(){if(this.state==="boot"&&this.startAt===null){if(this._peek(null),this.phase!=="boot_logo"||this.bootElapsedMs<Ft.wake+Ft.drop)return this.skipBoot();this.consoleRig.pressButton("BtnStart"),this.startAt=performance.now()+78,this.onAudioCue("select")}}setWhole(e){if(this.handoff.whole=e,!["reading","landing"].includes(this.state))return;const t=this.consoleRig.root;this.viewTween={pos:t.position.clone(),scale:t.scale.x,start:performance.now()},this._recomputeConsoleTargetForPhase(),this.reducedMotion&&(this.viewTween=null,this._snapConsoleToTarget())}home(){if(this.activeSectionId=null,this.selectedCartridgeId=null,this._setHoveredId(null),this.peek=null,this.returning=!1,this.viewTween=null,this.transitionState?.mode==="extract"&&!this.transitionState.repair){this.transitionState.targetId=null;return}if(this.shelf.insertedId===Tt.id)return this._enterLandingImmediate();if(!this.reducedMotion&&this.shelf.seatedGroup.visible&&this.shelf.seatedGroup.parent===this.consoleRig.getSlotMount())return Oi(this,null);this._enterLandingImmediate()}_handlePointerLeave(e){e.pointerType!=="touch"&&(this.pointerParallax.set(0,0),this._peek(null),this.wake(),this.hoveredCartridgeId&&this._setHoveredId(null))}_handlePointerDown(e){if(!this.initialized||this.disposed||e.button!==0)return;if(this.introPending&&this.state==="boot")return this.skipBoot();const t=this.canvas.getBoundingClientRect();if(this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),e.pointerType==="touch"&&Ht()&&this.state!=="transition"){if(e.isPrimary===!1||this.cancelRackTouch)return;const s=this._rackSlot();if(s&&(this.state==="landing"||this.state==="reading")){this._startRackTouch(e,t,s);return}if(s&&this.state==="boot")return this.hoverCartridgeById(s)}if(this.state==="transition"){const s=this.pointerNdc.y>.71&&this._raycastCartridgeId();if(s&&s!==this.transitionState?.targetId)return this._pickCartridge(s);const r=this._buttonHit();return["BtnL","BtnR","BtnB","BtnA"].includes(r)?this.options.onControl(r,!0,e.pointerId):this.completeCut()}const i=this._raycastCartridgeId();if(i){if(e.pointerType==="touch"&&this.hoveredCartridgeId!==i){this.hoverCartridgeById(i);return}return this._pickCartridge(i)}const a=this._buttonHit();a==="screen"?this.startTitle():a&&(["Up","Down","Left","Right"].includes(a)&&this.canvas.setPointerCapture?.(e.pointerId),this.options.onControl(a,!0,e.pointerId))}_pickCartridge(e){this.onCartridgeSelect(this.shelf.findById(e).cartridge),e!==Tt.id&&this.openSection(e)}_rackSlot(){const e=(1-this.pointerNdc.y)*.5;if(e<0||e>=(this.shelf.rackFraction||.14))return null;const t=this.pointerNdc.x*this.shelf.span*.5-this.shelf.scrollX;return this.shelf.slots.find(i=>i.pivot.visible&&Math.abs(i.baseX-t)<this.shelf.spacingX*.5)?.id}_startRackTouch(e,t,i){let a=!1,s=i;const r=this.canvas,o=new AbortController,c=()=>{!s||this.state==="transition"||this.disposed||(a=!0,this.hoverCartridgeById(s))},l=setTimeout(c,350);this.cancelRackTouch=()=>{clearTimeout(l),o.abort(),this.cancelRackTouch=null};const u=f=>{if(e.pointerId===f.pointerId){if(this.pointerNdc.set((f.clientX-t.left)/t.width*2-1,1-(f.clientY-t.top)/t.height*2),s=this._rackSlot(),f.type==="pointermove"){s&&(a||Math.abs(f.clientX-e.clientX)>12)&&s!==this.hoveredCartridgeId&&c();return}this.cancelRackTouch(),f.type==="pointerup"&&!a&&s===i&&this.state!=="transition"&&this._pickCartridge(i)}};r.setPointerCapture(e.pointerId);for(const f of["pointermove","pointerup","pointercancel","lostpointercapture"])r.addEventListener(f,u,{signal:o.signal})}_raycastCartridgeId(){const e=this.shelf.getHitTargets();if(!e.length)return null;if(this.state==="shelf"||this.peek){const a=this._rackSlot();if(a&&a!==this.shelf.insertedId)return a}this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObjects(e,!1);if(!t.length)return null;const i=t[0].object.userData?.cartId||null;return i&&i===this.shelf.insertedId?null:i}_updateRaycastHover(){const e=this._raycastCartridgeId();this._setHoveredId(e),this.canvas.style.cursor=e||this._buttonHit()?"pointer":"default"}_setHoveredId(e){if(!this.shelf.setHoveredId(e))return;this.hoveredCartridgeId=e;const i=e?this.shelf.findById(e):null;this.screenRenderer.setHoveredCartridge(i?i.cartridge:null),this.onCartridgeHover(i?i.cartridge:null),i&&this.onAudioCue("hover",i.cartridge)}hoverCartridgeById(e){this.shelf&&(e&&this.phase!=="shelf_browse"&&this.state!=="transition"&&this.enterShelfBrowse(),this._setHoveredId(e||null),this.shelf.setFocusedId(e||null))}focusCartridge(e){this.hoverCartridgeById(e)}scrollShelf(e=1){this.wake(),this._setHoveredId(null),this.shelf.setFocusedId(null),this.shelf?.scrollShelf(e),this.onAudioCue("hover")}_contact(e){this.state="transition",this.phase=e,this.transitionState={mode:"contact",targetId:"contact",startWallMs:performance.now()},e==="contact_fail"?(this.screenRenderer.showRestart(825,!1),this.shellMaterials.setLedState("idle",this._elapsedSec)):(this.shellMaterials.setLedState("off"),e==="contact_blow"&&this.onAudioCue("breath")),this._emitState(this.state,{phase:e})}completeCut(e=!1){const t=this.transitionState;if(t){if(e&&t.targetId==="contact")return this.effects.cancel(),this.contactClean=!0,this._enterReadingImmediate("contact");if(this.phase==="contact_fail")return Oi(this,"contact",!0);if(this.phase==="contact_pins")return this._contact("contact_blow");if(!(t.repair||t.mode==="contact")){if(this.effects.cancel(),!t.targetId)return this._enterLandingImmediate();if(t.targetId==="contact"&&!this.contactClean)return this.shelf.seatImmediate("contact",this.consoleRig.getSlotMount()),this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._contact("contact_fail");this._enterReadingImmediate(t.targetId)}}}enterShelfBrowse(){if(this.disposed||!this.initialized||this.phase==="shelf_browse"&&this.state==="shelf")return;this.viewTween=null,this.transitionState=null,this.effects.cancel(),this.state="shelf",this.phase="shelf_browse",this.peek=null,this.returning=!1,this.shelf.setBrowseActive(!0),this.effects.setShutterState(0,!1),this.effects.setFlash(0),this.screenRenderer.showStandby(),this.shellMaterials.setLedState("idle",this._elapsedSec);const e=this.motionSpec.shelfHover?.consolePitchDeg??54;this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,e,this._targetConsolePos,this._targetConsoleRot),this._syncVisualOverlays(),this._emitState("shelf",{phase:"shelf_browse",screenRect:this.getScreenRectPx()})}exitShelfBrowse(){this.disposed||!this.initialized||(this._setHoveredId(null),this.shelf.setBrowseActive(!1),this.activeSectionId?this._enterReadingImmediate(this.activeSectionId):this._enterLandingImmediate())}skipBoot(){this.disposed||this.state!=="boot"||(this.bootSkipped=!0,this._enterLandingImmediate(),this.onBootComplete())}replayBoot(){this.disposed||!this.initialized||(this.activeSectionId=null,this.selectedCartridgeId=null,this.bootSkipped=!1,this.reducedMotion?this.home():this._startBootState())}returnToShelf(){this.enterShelfBrowse(),this.onAudioCue("return")}openSection(e,{instant:t=!1,quick:i=!1,from:a=null}={}){if(this.viewTween=null,this.disposed)return;const s=String(e||"about").replace(/^#/,"");if(s===Tt.id)return this.home();const r=this.shelf?.findById(s),o=r?r.cartridge:this._synthesizeCartridgeMeta(s);if(this.state==="boot"&&(this.bootSkipped=!0),this.peek=null,this.returning=!1,this.effects.cancel(),this.activeSectionId=s,this.selectedCartridgeId=o.id,this.effects.setAccent(o.accentColor||"#E8F700"),this._setHoveredId(null),this.shelf.setBrowseActive(!1),t||this.reducedMotion){this._enterReadingImmediate(s);return}if(this.screenRenderer.prepareLoadCard(o),this.transitionState?.mode==="extract"&&!this.transitionState.repair){this.transitionState.targetId=s;return}if(this.shelf.seatedGroup.visible&&this.shelf.seatedGroup.parent===this.consoleRig.getSlotMount()&&this.shelf.insertedId!==s&&this.experiments.expC!=="shutter220")return Oi(this,s);const c=r?.id==="contact"&&!this.contactClean,l=!c&&!a&&(i||!r||this.experiments.expC==="shutter220")?"shutter220":"insert_ritual";if(this.transitionState={mode:l,challenge:c,targetId:s,cart:o,startWallMs:performance.now(),durationMs:205,...Oa(this.experiments.swapSpeed)},l==="shutter220"){this.transitionState.durationMs=Math.min(220,this.motionSpec.transitionShutter220?.durationMs||205),this.state="transition",this.phase="cart_flip_insert",this.shelf.seatImmediate(o.id,this.consoleRig.getSlotMount()),this.screenRenderer.showCartridgeLoadCard(o,0);const p=this.shelf.getWorldCenterOf(o.id,this._tmpVecA);this.effects.burst(p||this.consoleRig.root.position,23,2.35),this.onAudioCue("shutter",o),this._emitState("transition",{phase:this.phase,mode:l,sectionId:s,cartridge:o});return}if(!Kt.overlap&&this.experiments.swapSpeed==="fast"){const p=this.motionSpec.cartridgeInsert||{};Object.assign(this.transitionState,{flipMs:Math.max(260,p.detachAndFlip180Ms||380),dropMs:Math.max(200,p.dropIntoSlotMs||390),snapMs:Math.max(80,p.seatSnapMs||120),zoomAt:315,bootAt:735})}const u=this.motionSpec.shelfHover?.consolePitchDeg??54,f=pn.degToRad(u);this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,u,this._targetConsolePos,this._targetConsoleRot),this.shellMaterials.setLedState("off"),this.screenRenderer.begin("off");const d=this.consoleRig.getCartSlotWorldPosition(this._tmpVecB);if(this.shelf.startInsertRitual(o.id,this.consoleRig.getSlotMount(),d,f,{from:a,timeline:this.transitionState}),Kt.evenTurn&&this.shelf.insertAnim){const p=this.shelf.insertAnim;p.turn=_r(this,p),p.turn(0)}this.state="transition",this.phase="cart_flip_insert",this.onAudioCue("select",o),this._syncVisualOverlays(),this._emitState("transition",{phase:"cart_flip_insert",mode:l,sectionId:s,cartridge:o})}_cartridgePose(e,t,i){e.pushMs=Ht()&&!this.handoff.whole&&!this.reducedMotion?180:0;const a=e.pushMs?Pn(We((t-e.bootMs-e.labelMs)/e.pushMs,0,1)):1;return this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,i,this._targetConsoleRot,a)}_advanceCartridgeBoot(e,t){t<0||(t<e.bootMs?(this.phase!=="cart_boot"&&(this.shellMaterials.setLedState("boot",this._elapsedSec),this.phase="cart_boot",this.onAudioCue("logo",e.bootMs),this._emitState("transition",{phase:this.phase})),this.screenRenderer.showRestart(t,!e.challenge,e.bootMs)&&!e.challenge&&!e.confirmFired&&(e.confirmFired=!0,this.onAudioCue("confirm"))):e.challenge?this._contact("contact_fail"):t<e.bootMs+e.labelMs?this._showCartridgeTitle(e.cart,(t-e.bootMs)/e.labelMs):t<e.bootMs+e.labelMs+e.pushMs?this.screenRenderer.showReadingBackdrop(e.cart.id):e.cart.id===Tt.id?this._enterLandingImmediate():this._enterReadingImmediate(e.targetId))}_showCartridgeTitle(e,t){this.phase!=="cart_title"&&(this.phase="cart_title",this._emitState("transition",{phase:this.phase,cartridge:e})),this.screenRenderer.showCartridgeLoadCard(e,t)}_enterLandingImmediate(){this.shelf.seatImmediate(Tt.id,this.consoleRig.getSlotMount()),this.transitionState=null,this.activeSectionId=null,this.selectedCartridgeId=null,this.returning=!1,this.peek=null,this._setHoveredId(null),this.state="landing",this.phase="landing_zoom",this.shelf.setBrowseActive(!1),this.effects.setShutterState(0,!1),this.effects.setFlash(0),this.shellMaterials.setLedState("idle",this._elapsedSec),this.screenRenderer.showReadingBackdrop("landing"),this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._restPose(0),this._syncVisualOverlays(),this._emitState("landing",{phase:"landing_zoom",isLanding:!0,instant:!0,screenRect:this.getScreenRectPx()})}setWorkLandscape(e,t){if(!(this.state!=="reading"||!(this.activeSectionId==="works"||this.activeSectionId?.startsWith("work/")))){if(this.workSpill=null,t?.naturalWidth&&new URL(t.src,location.href).origin===location.origin){this.screenRenderer.showReadingBackdrop("works",t);const i=new Ee(e.accentColor||"#789ac6");this.workSpill=[.007+.032*i.r,.007+.032*i.g,.007+.032*i.b]}else this.screenRenderer.showReadingBackdrop("works");this.wake()}}_enterReadingImmediate(e){this.transitionState=null,this.activeSectionId=e,this._setHoveredId(null),this.state="reading",this.phase="reading_zoom",this.shelf.setBrowseActive(!1);const t=this.shelf.findById(e)?e:e.startsWith("paper/")?"research":e.startsWith("work/")?"works":e==="contact"?"cv":e;this.shelf.seatImmediate(t,this.consoleRig.getSlotMount()),this.effects.setShutterState(0,!1),this.effects.setFlash(0),this.shellMaterials.setLedState("idle",this._elapsedSec),this.shelf?.findById(e)?.cartridge||this._synthesizeCartridgeMeta(e),this.screenRenderer.showReadingBackdrop(t),this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState("reading",{phase:"reading_zoom",sectionId:e,instant:!0,screenRect:this.getScreenRectPx()})}_recomputeConsoleTargetForPhase(){if(!(!this.consoleRig||!this.camera))if(this.peek&&this.state!=="boot")this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,this.motionSpec.shelfHover?.consolePitchDeg??54,this._targetConsolePos,this._targetConsoleRot);else if(this.phase==="boot_static"||this.phase==="boot_logo"||this.phase==="console_upright")this._targetConsoleScale=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._targetConsolePos,this._targetConsoleRot);else if(this.phase==="shelf_browse"||this.phase==="cart_flip_insert"||this.phase==="cart_drop"||this.phase==="cart_seated"){const e=this.motionSpec.shelfHover?.consolePitchDeg??54;this._targetConsoleScale=this.handoff.computeBrowseConsolePose(this.consoleRig,this.camera,e,this._targetConsolePos,this._targetConsoleRot)}else this._targetConsoleScale=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._targetConsolePos,this._targetConsoleRot)}setLCD(e){this.lcdScale=e/70,this.consoleRig?.screenMat&&(this.consoleRig.screenMat.uniforms.uMaskStrength.value=1),(this.state==="boot"||this.state==="transition")&&this._syncVisualOverlays()}_syncVisualOverlays(){if(!this.effects||!this.consoleRig)return;if(this.phase==="landing_zoom"||this.phase==="reading_zoom"){const t=this.experiments.expD==="lcd4"?this.motionSpec.scanline?.readingLcd4Opacity??.04:0;this.effects.setLcdOpacity(t),this.effects.setArchiveFilter(0),this.consoleRig.setScreenLcdGrid(t>0?.14*this.lcdScale:0);const{width:i,height:a}=this._getCanvasSize(),s=this.getScreenRectPx();this.effects.setReadingMaskRect(s,i,a)}else this.effects.setLcdOpacity(0),this.effects.setArchiveFilter(this.phase==="shelf_browse"?.65:this.phase==="boot_logo"?.18:.3),this.consoleRig.setScreenLcdGrid(.06*this.lcdScale),this.effects.setReadingMaskRect(null,0,0)}setExperiments(e={}){if(this.disposed)return;const t=this._normalizeExperiments({...this.experiments,...e}),i=this.experiments.expA,a=this.experiments.expB;this.experiments=t,this.shellMaterials&&t.expB!==a&&(this.shellMaterials.applyConfig({expB:t.expB}),this.consoleRig?.refreshMaterials(),this.onAudioCue("switch")),(this.phase==="landing_zoom"||this.phase==="reading_zoom")&&t.expA!==i?(this._recomputeConsoleTargetForPhase(),this._snapConsoleToTarget(),this._syncVisualOverlays(),this._emitState(this.phase==="landing_zoom"?"landing":"reading",{phase:this.phase,isLanding:this.phase==="landing_zoom",sectionId:this.activeSectionId,screenRect:this.getScreenRectPx()})):this._syncVisualOverlays()}setAesthetics(e={}){if(this.disposed)return;this.wake();const t=this.aesthetics.form;if(this.aesthetics={...this.aesthetics,...e},this.shellMaterials&&(this.shellMaterials.applyConfig({shell:this.aesthetics.shell,form:this.aesthetics.form,wear:this.aesthetics.wear,customColor:this.aesthetics.customColor}),this.consoleRig?.refreshMaterials()),this.aesthetics.form!==t&&this.consoleRig){const i=++this._formSwapToken,a=this.aesthetics.form;this.screenRenderer?.setForm(a),this.consoleRig.setActiveForm(a).then(()=>{this.disposed||i!==this._formSwapToken||(this.shelf.insertedId&&this.shelf.seatImmediate(this.shelf.insertedId,this.consoleRig.getSlotMount()),this._recomputeConsoleTargetForPhase(),this._snapConsoleToTarget(),this._syncVisualOverlays(),this.options.onGeometryChange?.(),this.wake(),this.onAudioCue("switch"))})}}updateCartridges(e){this.disposed||(this.cartridges=Array.isArray(e)?e:[],this.screenRenderer?.setCartridgeCount(this.cartridges.length),this.shelf?.setCartridges(this.cartridges),this.wake())}getScreenRectPx(){if(!this.initialized||!this.consoleRig||!this.camera)return{left:0,top:0,width:0,height:0,visible:!1};const{width:e,height:t}=this._getCanvasSize(),i=this.handoff.projectScreenRect(this.consoleRig,this.camera,e,t,this.experiments.expA,this.phase);return{left:i.left,top:i.top,width:i.width,height:i.height,visible:i.visible,quad:i.quad,lens:i.lens}}getDiagnostics(){let e=0,t=0;if(this._frameSampleCount>0){let l=0;const u=[];for(let f=0;f<this._frameSampleCount;f++){const d=this._frameSamples[f];l+=d,u.push(d)}e=l/this._frameSampleCount,u.sort((f,d)=>f-d),t=u[Math.min(u.length-1,Math.floor(u.length*.95))]}const i=this.consoleRig?this.consoleRig.getLoadedInfo():{loadedModels:[],fallbackModels:[],loadedTextures:[]},a=this.shelf?this.shelf.getLoadedInfo():{modelFile:"cartridge.glb",isFallback:!0},s=[...i.loadedModels],r=[...i.fallbackModels];a.isFallback?r.push(a.modelFile):s.push(a.modelFile);const o=this.renderer?.info,c=this.consoleRig?Math.round(pn.radToDeg(this.consoleRig.root.rotation.x)*10)/10:0;return{state:this.state,phase:this.phase,insertedCartridgeId:this.shelf?.insertedId||null,consolePitchDeg:c,bootElapsedMs:Math.round(this.bootElapsedMs),canScrollShelf:this.shelf?this.shelf.getCanScroll():!1,screenRectPx:this.getScreenRectPx(),rendererBackend:this._rendererBackend,drawCalls:o?.render?.calls??0,triangles:o?.render?.triangles??0,geometries:o?.memory?.geometries??0,textures:o?.memory?.textures??0,loadedModels:s,fallbackModels:r,loadedTextures:i.loadedTextures,frameMsAvg:Math.round(e*100)/100,frameMsP95:Math.round(t*100)/100,fps:e>0?Math.round(1e3/e*10)/10:0,bootSkipped:this.bootSkipped,activeForm:this.aesthetics.form,activeShell:this.aesthetics.shell,activeMapping:"sections",experiments:{...this.experiments},cartridgeCount:this.cartridges.length,hoveredCartridgeId:this.hoveredCartridgeId,selectedCartridgeId:this.selectedCartridgeId}}_synthesizeCartridgeMeta(e){return{id:e,title:e.toUpperCase(),category:e.startsWith("paper/")?"PAPER":e.startsWith("work/")?"WORK":"CORE",accentColor:"#2E7BFF"}}_emitState(e,t={}){this.mist&&this.phase!=="contact_blow"&&(this.mist.visible=!1),this.wake(),this._lastEmittedPhase=t.phase||this.phase,this.onStateChange({state:e,...t})}wake(){this.awakeUntil=performance.now()+850}_tick(e){if(this.disposed||(this._rafId=requestAnimationFrame(this._tickBound),document.hidden)||this.introPending&&this.state==="boot"&&this._renderedFrameCount>=2)return;const t=e-this._lastRafTime;this._lastRafTime=e,t>0&&t<500&&(this._frameSamples[this._frameSampleIdx]=t,this._frameSampleIdx=(this._frameSampleIdx+1)%this._frameSamples.length,this._frameSampleCount<this._frameSamples.length&&this._frameSampleCount++);const i=We(t*.001,.001,.05);if(this._elapsedSec+=i,this.viewTween){const s=this.viewTween,r=We((performance.now()-s.start)/470,0,1),o=Pn(r);this.consoleRig.root.position.lerpVectors(s.pos,this._targetConsolePos,o),this.consoleRig.root.scale.setScalar(Ae(s.scale,this._targetConsoleScale,o)),r>=1&&(this.viewTween=null,this.wake())}if((this.state==="reading"||this.state==="landing")&&!this.viewTween&&!this.consoleRig.buttonPressTimers.size&&!this.consoleRig.activeEntry?.pad?.active&&e>this.awakeUntil&&e-this.lastDraw<83)return;this.lastDraw=e,this.screenRenderer.rafTime=e,this._updateState(i),this.shellMaterials.finish.uniforms.uPointer.value.lerp(this.pointerParallax,1-Math.exp(-i*6)),this.consoleRig.update(i),this.shelf.update(i,this._elapsedSec,s=>{(s==="cart_seat_snap"||s==="cart_seated_done")&&!this.transitionState?.struck?(this.transitionState&&(this.transitionState.struck=!0),this.onAudioCue("insert"),this.effects.burst(this.consoleRig.getCartSlotWorldPosition(this._tmpVecA),26,.92)):s==="drop_start"&&this.onAudioCue("slide")},this.studio.archiveEnabled&&this.state==="transition"),this.studio.update(this,i),this.effects.update(i,this._elapsedSec),this.renderer.info.reset(),this.interior.render(this.renderer,this.scene,this.camera,this.consoleRig,this.shelf),this.renderer.render(this.scene,this.camera);const a=this.renderer.autoClear;if(this.renderer.autoClear=!1,this.renderer.clearDepth(),this.renderer.render(this.shelfScene,this.camera),this.renderer.autoClear=a,this.edgeFocus?.render(this,i),this.effects.renderOverlay(this.renderer),this._renderedFrameCount++,!this.presented){this.presented=!0;const s=this.options.onFirstFrame?.();s&&(this.introPending=!0,s.then(()=>{this.introPending=!1,this._lastRafTime=performance.now()}))}this._renderedFrameCount===1&&this.state==="boot"&&this._prepareCartridge(),this.state==="boot"&&this._renderedFrameCount>=2&&!this.introPending&&!this.bootStartWallMs&&(this.bootStartWallMs=performance.now())}_prepareCartridge(){const{shelf:e,renderer:t,camera:i,scene:a}=this,s=e.slots[0];if(!s||new URLSearchParams(location.search).get("prewarm")==="off"||(e.seatedLabelMat.map??=s.labelMat.map,t.compile(e.seatedGroup,i,a),t.compile(s.pivot,i,this.shelfScene),t.compile(this.effects.points,i,a),!this.interior.entry))return;const r=t.getRenderTarget(),o=i.layers.mask;try{i.layers.set(1),t.setRenderTarget(this.interior.target),t.compile(e.seatedGroup,i,a)}finally{i.layers.mask=o,t.setRenderTarget(r)}}_revealPose(){const e=this.consoleRig.root;e.position.copy(this._targetConsolePos),e.scale.setScalar(this._targetConsoleScale);const t=1-Pn(We(this.bootElapsedMs/1340,0,1)),i=Kt.approach;e.scale.multiplyScalar(1+(i?.52:-.32)*t),this._pointerPose(t),i&&(e.position.x-=t*this._targetConsoleScale*.43)}_pointerPose(e=0,t=1){const i=this.consoleRig.root.rotation,a=this.shellMaterials.finish.uniforms.uPointer.value,s=Kt.approach;i.set(Ae(i.x,(s?.42:-.18)*e-a.y*.053,t),Ae(i.y,(s?-.5:.16)*e+a.x*.068,t),(s?-.123:.035)*e)}_updateState(e){if(this.state==="boot"){const t=this.motionSpec.boot,i=Ft.wake,a=performance.now();this.bootElapsedMs=this.bootStartWallMs?Math.max(0,a-this.bootStartWallMs):0;const s=this.startAt===null?-1:a-this.startAt;if(this.bootElapsedMs<i)this.phase="boot_static",this.screenRenderer.updateBootStatic(this.bootElapsedMs,this.bootElapsedMs/i),this.shellMaterials.setLedState(this.bootElapsedMs>=(t.ledIgniteAtMs||120)?"boot":"off",this._elapsedSec),this._revealPose();else if(s<0){this.phase!=="boot_logo"&&(this.phase="boot_logo",this._emitState("boot",{phase:"boot_logo"}));const r=this.bootElapsedMs-i;r>=Ft.drop&&!this.titleReady&&(this.titleReady=!0,this.options.onTitleReady?.()),r>=Ft.menuLoadAt&&r<Ft.drop?this.screenRenderer.showCartridgeLoadCard(Tt,(r-Ft.menuLoadAt)/(Ft.drop-Ft.menuLoadAt)):this.screenRenderer.updateBootLogo(r)&&!this.confirmFired&&(this.confirmFired=!0,this.onAudioCue("confirm")),this.shellMaterials.setLedState("boot",this._elapsedSec),!this.bootChimeFired&&r>=100&&(this.bootChimeFired=!0,this.onAudioCue("boot")),this._revealPose()}else if(s<Ft.push){this.phase!=="boot_zoom"&&(this.phase="boot_zoom",this._emitState("boot",{phase:"boot_zoom"}));const r=s/Ft.push;this.screenRenderer.updateBootLogo(this.bootElapsedMs-i,r);const o=Pn(r),c=this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._bootP0,this._bootR0),l=this.handoff.computeReadingConsolePose(this.consoleRig,this.camera,this.experiments.expA,this._bootP1,this._bootR1);this.consoleRig.root.position.lerpVectors(this._bootP0,this._bootP1,o),this._pointerPose(),this.consoleRig.root.scale.setScalar(Ae(c,l,o))}else this._enterLandingImmediate(),this.onBootComplete();return}if(this.state==="shelf"){this.consoleRig.root.rotation.z*=Math.exp(-16*e);const t=this.reducedMotion?1:1-Math.exp(-8.5*e);this.consoleRig.root.position.lerp(this._targetConsolePos,t),this.consoleRig.root.rotation.x=Ae(this.consoleRig.root.rotation.x,this._targetConsoleRot.x,t),this.consoleRig.root.rotation.y=Ae(this.consoleRig.root.rotation.y,this.pointerParallax.x*.04,t),this.consoleRig.root.scale.setScalar(Ae(this.consoleRig.root.scale.x,this._targetConsoleScale,t)),this.screenRenderer.showStandby();return}if(this.state==="transition"&&this.transitionState){const t=this.transitionState,i=Math.max(0,performance.now()-t.startWallMs);if(t.mode==="extract")return Am(this,t,i);if(t.mode==="menu")return Rm(this,t,i);if(t.mode==="contact")return Cm(this,t,i);if(t.mode==="shutter220"){const r=We(i/t.durationMs,0,1);this.screenRenderer.showCartridgeLoadCard(t.cart,r),this.effects.setShutterState(r,!0),r>=1&&this._enterReadingImmediate(t.targetId);return}t.elapsedMs=i;const a=t.flipMs,s=a+t.dropMs+t.snapMs;if(i<s){const r=i<a?"cart_flip_insert":i<a+t.dropMs?"cart_drop":"cart_seated";this.phase!==r&&(this.phase=r,this._emitState("transition",{phase:r,mode:"insert_ritual",sectionId:t.targetId}));const o=i>=a?1:1-Math.exp(-16*e*290/a);this.consoleRig.root.position.lerp(this._targetConsolePos,o),this.consoleRig.root.rotation.z*=1-o,this.consoleRig.root.rotation.x=Ae(this.consoleRig.root.rotation.x,this._targetConsoleRot.x,o),this.consoleRig.root.rotation.y=Ae(this.consoleRig.root.rotation.y,0,o),this.consoleRig.root.scale.setScalar(Ae(this.consoleRig.root.scale.x,this._targetConsoleScale,o))}else{const r=this.consoleRig.root,o=i-s;t.join||(t.join={pos:r.position.clone(),rot:r.rotation.clone(),scale:r.scale.x},this.phase="console_upright",this._emitState("transition",{phase:this.phase,mode:t.mode,sectionId:t.targetId}));const c=1-(1-We(o/t.riseMs,0,1))**3,l=Pn(We((o-t.zoomAt)/t.zoomMs,0,1)),u=t.challenge?this.handoff.computeBootConsolePose(this.consoleRig,this.camera,this._tmpVecA,this._targetConsoleRot):this._cartridgePose(t,o-t.bootAt,this._tmpVecA);r.position.lerpVectors(t.join.pos,this._tmpVecA,l),r.rotation.set(t.join.rot.x*(1-c),t.join.rot.y*(1-c),0),r.scale.setScalar(Ae(t.join.scale,u,l)),this._advanceCartridgeBoot(t,o-t.bootAt)}return}(this.state==="reading"||this.state==="landing")&&(this._restPose(e),this.shellMaterials.setLedState("idle",this._elapsedSec))}dispose(){document.removeEventListener("visibilitychange",this._visibility),!this.disposed&&(this.disposed=!0,cancelAnimationFrame(this._rafId),window.removeEventListener("resize",this._onResize),this.canvas&&(this.cancelRackTouch?.(),window.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerdown",this._onPointerDown),document.documentElement.removeEventListener("pointerleave",this._onPointerLeave),this.canvas.removeEventListener("wheel",this._onWheel)),this.mist?.geometry.dispose(),this.mist?.material.dispose(),this.shelf?.dispose(),this.consoleRig?.dispose(),this.interior?.dispose(),this.shellMaterials?.dispose(),this.screenRenderer?.dispose(),this.effects?.dispose(),this.edgeFocus?.dispose(),this.studio?.dispose(),this.renderer?.dispose())}}const Me={canvas:document.getElementById("stage-canvas"),announcer:document.getElementById("live-announcer"),readerOverlay:document.getElementById("reader-overlay"),readerBody:document.getElementById("reader-body"),workDialog:document.getElementById("work-dialog"),workDialogShell:document.getElementById("work-dialog-shell"),webglFallback:document.getElementById("webgl-fallback")},bo=window.matchMedia("(prefers-reduced-motion: reduce)"),Cn=Cc(),hg=performance.getEntriesByType("navigation")[0]?.type==="reload",zi=new URL(location.href);hg&&(zi.hash="");for(const n of["mapping","form","expB"])zi.searchParams.delete(n);zi.href!==location.href&&history.replaceState(null,"",zi);const ht=io(window.location.hash),M={whole:ht.type==="landing"&&!Cn.autoZoom,lcd:Cn.lcd,autoZoom:Cn.autoZoom,mode:"boot",phase:"boot_static",section:ht.section||"landing",activeCartridgeId:null,insertedCartridgeId:null,hoveredCartridgeId:null,highlightedPaperIndex:ht.paperIndex,highlightedWorkId:ht.workId,pendingWorkDialogId:ht.type==="work"?ht.workId:null,experiments:{...Cn.experiments},aesthetics:{...Cn.aesthetics},screenTheme:Cn.screenTheme||"dark",audioEnabled:Cn.audioEnabled,breathVoice:Cn.breathVoice,reducedMotion:bo.matches,works:Ba(ao),publications:Pc,cartridges:[],motionSpec:Rt,stageReady:!1,stageFailed:!1,lastSelectAtMs:null,lastReadableAtMs:null,lastSelectToReadableMs:null,lastScreenRectPx:null,browseCooldownUntilMs:0,lastSectionBeforeBrowse:ht.section||"landing"};let ee=null,bi=0,Va=0,Ra=!1,Bn,kn={left:NaN,top:NaN,width:NaN,height:NaN};const nt=new Op(M.motionSpec,M.breathVoice);nt.setEnabled(M.audioEnabled);function ri(n){Me.announcer&&(Me.announcer.textContent="",requestAnimationFrame(()=>{Me.announcer.textContent=n}))}let Ei=null,Bi=null;function Wa(){return Ei?(Lt(Ei.route,{restore:Ei}),!0):!1}const Jt=new Gp(Me.workDialog,Me.workDialogShell,{reducedMotion:M.reducedMotion,onClose:n=>{if(M.mode==="reading"&&M.section==="works"&&(M.highlightedWorkId=null,location.hash.startsWith("#work/"))){if(Wa())return;Ai("#works");const e=document.getElementById("work-card-"+n);e?.focus({preventScroll:!0}),e?.scrollIntoView({block:"nearest"}),Me.readerBody.animate?.([{opacity:.55,translate:"-2% 0"},{opacity:1,translate:"0 0"}],M.reducedMotion?0:190)}}});function pg(n,e=!0){M.lcd=n,(M.experiments.expD!=="adaptive"||document.documentElement.dataset.mask!=="auto")&&(M.experiments.expD="adaptive",document.documentElement.dataset.mask="auto",Me.readerOverlay.classList.remove("is-lcd4"),document.body.dataset.expD="adaptive",ee?.setExperiments({expD:"adaptive"})),Me.readerOverlay.style.setProperty("--lcd-strength",n/70),ee?.setLCD(n),e&&Yn()}function mg(n){M.autoZoom=n,Yn(),nt.play("toggle")}const Zt=zp({host:Me.readerOverlay,control:kt,announce:ri,audio:nt,state:M}),$t=Ic({state:M,control:kt,applyAesthetics:Ro,applyExperiments:Ca,setAudioEnabled:Co,setLCD:pg,setAutoZoom:mg,replayBoot:Io,play:n=>nt.play(n),setSwapSpeed(n){Nc(n),Ca({swapSpeed:n,expC:"insert_ritual"})},setVoice(n){M.breathVoice=n,nt.setVoice(n),Yn(),nt.previewVoice()},stopPreview:()=>nt.cancelVoicePreview()});function Yn(){Fc({lcd:M.lcd,autoZoom:M.autoZoom,breathVoice:M.breathVoice,experiments:M.experiments,aesthetics:M.aesthetics,audioEnabled:M.audioEnabled,screenTheme:M.screenTheme})}function Ai(n){window.location.hash!==n&&(Ra=!0,window.history.replaceState(null,"",`${window.location.pathname}${window.location.search}${n}`),queueMicrotask(()=>{Ra=!1}))}function Xa(){if(M.cartridges=Np({works:M.works,publications:M.publications}),ee&&typeof ee.updateCartridges=="function")try{ee.updateCartridges(M.cartridges)}catch(n){console.warn("[sunami-handheld] updateCartridges failed:",n)}}function qa(n){return n?typeof n=="string"?M.cartridges.find(e=>e.id===n)||{id:n,title:n}:n:null}function gg(n){const e=String(n||"").replace(/^#\/?/,"").trim();if(!e||e==="landing"||e==="home"||e==="menu")return{cartridgeId:null,section:"landing",paperIndex:null,workId:null,hash:""};if(e.startsWith("paper/")){const a=Number.parseInt(e.slice(6),10),s=Number.isFinite(a)?a:0;return{cartridgeId:`paper/${s}`,section:"research",paperIndex:s,workId:null,hash:`#paper/${s}`}}if(e.startsWith("work/")){const a=e.slice(5);return{cartridgeId:`work/${a}`,section:"works",paperIndex:null,workId:a,hash:`#work/${encodeURIComponent(a)}`}}const i=new Set(["about","research","works","cv","contact"]).has(e)?e:"about";return{cartridgeId:i,section:i,paperIndex:null,workId:null,hash:`#${i}`}}function En(){document.body.toggleAttribute("data-phone",Ht()),M.phase!=="boot_logo"&&(document.getElementById("touch-start").hidden=!0),document.body.dataset.mode=M.mode,document.body.dataset.phase=M.phase,document.body.dataset.expA=M.experiments.expA,document.body.dataset.expB=M.experiments.expB,document.body.dataset.expC=M.experiments.expC,Me.readerOverlay.style.setProperty("--lcd-strength",M.lcd/70),document.body.dataset.expD=M.experiments.expD,document.body.dataset.form=M.aesthetics.form,document.body.dataset.shell=M.aesthetics.shell,Me.readerOverlay.dataset.screenTheme=M.screenTheme,Me.workDialog.dataset.screenTheme=M.screenTheme,document.body.dataset.whole=String(M.whole),document.body.dataset.webgl=M.stageFailed?"fallback":"on",Me.readerOverlay.dataset.section=M.section}function Eo(n){const e=qa(n);M.hoveredCartridgeId=e?.id||null;const t=document.getElementById("touch-insert");t.hidden=!e,e&&(t.querySelector("span").textContent="Insert "+(e.id==="menu"?"Sunami.top":e.id==="cv"?"CV":e.id[0].toUpperCase()+e.id.slice(1)))}function bn(){const n=Me.readerOverlay;if(M.experiments.expA!=="framed_zoom"||M.stageFailed){n.style.transform="",Bn=null,Number.isNaN(kn.left)||(n.style.left="",n.style.top="",n.style.width="",n.style.height="",kn={left:NaN,top:NaN,width:NaN,height:NaN});return}const e=window.innerWidth,t=window.innerHeight;let i=null;if(ee&&typeof ee.getScreenRectPx=="function")try{i=ee.getScreenRectPx(),M.lastScreenRectPx=i}catch{i=null}let a,s,r,o;const c=i&&i.visible!==!1&&i.width>=72&&i.height>=44,l=Fa(e,t);if(l&&!M.whole&&M.stageReady&&!ee?.viewTween&&!ee?.peek)a=0,s=l,r=e,o=t-l;else if(c)a=Math.max(4,Math.min(e-72,i.left)),s=Math.max(4,Math.min(t-44,i.top)),r=Math.min(e-a-4,i.width),o=Math.min(t-s-(Ht()&&!M.whole?0:4),i.height);else{const f=Math.round(t*.175),d=Math.max(260,t-f-20);r=Math.max(360,Math.min(Math.round(e*.72),Math.round(d*1.5))),o=Math.max(240,Math.min(d,Math.round(r/1.5))),a=(e-r)/2,s=f+(d-o)/2}if(c&&i.quad&&ee.tracking&&i.width<=e-4&&(M.whole||!Ht())){const f=[e,t,M.whole,M.aesthetics.form,M.section].join("/");if(!Bn||Bn.key!==f||Bn.zoom&&!ee.viewTween){const P=ee.consoleRig.getScreenMetricsLocal();Bn={key:f,zoom:!!ee.viewTween,left:a,top:s,width:r,height:r*P.h/P.w}}({left:a,top:s,width:r,height:o}=Bn);const[d,p,h,b]=i.quad.map(P=>({x:P.x-a,y:P.y-s})),v=d.x-p.x+h.x-b.x,m=d.y-p.y+h.y-b.y,E=(p.x-h.x)*(b.y-h.y)-(b.x-h.x)*(p.y-h.y),y=(v*(b.y-h.y)-m*(b.x-h.x))/E,w=(m*(p.x-h.x)-v*(p.y-h.y))/E,R=r,T=o;n.style.transformOrigin="0 0",n.style.transform="matrix3d("+[(p.x*(1+y)-d.x)/R,(p.y*(1+y)-d.y)/R,0,y/R,(b.x*(1+w)-d.x)/T,(b.y*(1+w)-d.y)/T,0,w/T,0,0,1,0,d.x,d.y,0,1].join(",")+")"}else n.style.transform="",Bn=null;const u=ee?.viewTween?.5:.01;Math.abs(a-kn.left)<u&&Math.abs(s-kn.top)<u&&Math.abs(r-kn.width)<u&&Math.abs(o-kn.height)<u||(kn={left:a,top:s,width:r,height:o},n.style.left=`${a.toFixed(1)}px`,n.style.top=`${s.toFixed(1)}px`,n.style.width=`${r.toFixed(1)}px`,n.style.height=`${o.toFixed(1)}px`,Ht()&&n.style.setProperty("--glass-gap",Math.max(0,t-s-o).toFixed(1)+"px"))}function To(){if(Kn(),!(M.mode==="reading"||M.mode==="landing")||M.experiments.expA!=="framed_zoom")return;const e=()=>{!(M.mode==="reading"||M.mode==="landing")||M.experiments.expA!=="framed_zoom"||((ee?.viewTween||M.viewJustChanged||ee?.tracking&&performance.now()<ee.awakeUntil+160)&&bn(),M.viewJustChanged=!!ee?.viewTween,bi=requestAnimationFrame(e))};bn(),bi=requestAnimationFrame(e)}function Kn(){bi&&(cancelAnimationFrame(bi),bi=0)}let oi;function Ki(){Zt.reset();const n=M.experiments.expA==="framed_zoom"&&!M.stageFailed;Me.readerOverlay.classList.toggle("is-framed",n),Me.readerOverlay.classList.toggle("is-breakout",!n),Me.readerOverlay.classList.toggle("is-lcd4",M.experiments.expD==="lcd4"),Me.readerOverlay.dataset.screenTheme=M.screenTheme,M.highlightedWorkId&&(M.pendingWorkDialogId=M.highlightedWorkId),oi?.dispose?.();const e=Me.readerOverlay.dataset.prepared===M.section;delete Me.readerOverlay.dataset.prepared,oi=Uc({prepared:e,onInput:t=>kt(t),container:Me.readerBody,section:M.section,publications:M.publications,works:M.works,highlightedPaperIndex:M.highlightedPaperIndex,highlightedWorkId:M.highlightedWorkId,onJumpRoute:t=>Lt(t),onPaperChange:t=>{M.highlightedPaperIndex=t},onPaperRead:t=>Ai(t===null?"#research":"#paper/"+t),onBrowseShelf:()=>qn(),onOpenWork:t=>Ao(t),onWorkChange:(t,i)=>ee?.setWorkLandscape(t,i),onAnnounce:ri}),n&&bn()}function vg(){document.body.offsetHeight,requestAnimationFrame(()=>{requestAnimationFrame(()=>{document.body.classList.remove("no-ui-transition")})})}function Un({mode:n="reading",phase:e=null,animate:t=!0}={}){clearTimeout(Va),t||document.body.classList.add("no-ui-transition"),M.mode=n,M.phase=e||(n==="landing"?"landing_zoom":"reading_zoom"),M.lastSectionBeforeBrowse=M.section,M.browseCooldownUntilMs=performance.now()+360,En(),Me.readerOverlay.hidden=!1,Me.readerOverlay.classList.toggle("is-entering",t&&!M.reducedMotion),Ki(),t||vg(),M.experiments.expA==="framed_zoom"?To():(Kn(),bn());const i=performance.now();if(M.lastReadableAtMs=i,M.lastSelectAtMs!==null&&n==="reading"&&(M.lastSelectToReadableMs=Math.round((i-M.lastSelectAtMs)*100)/100),M.pendingWorkDialogId){const o=M.works.find(c=>c.id===M.pendingWorkDialogId);M.pendingWorkDialogId=null,o&&Jt.open(o,M.publications)}const a=Me.workDialog.open?Me.workDialog:Me.readerBody;(a.querySelector(".picked")||a.querySelector("button:not([type=submit],[data-key]),a[href]"))?.classList.add("picked");const r=document.getElementById("reader-heading");if(Bi){const{leaf:o,href:c,scroll:l}=Bi;Bi=null,o!=null&&a.querySelector(`[data-leaf="${o}"]`)?.click();const u=[...a.querySelectorAll("a[data-related]")].find(d=>d.hash===c);u?.focus({preventScroll:!0});const f=u?.closest(".leaf,article,dialog");f&&(f.scrollTop=l)}else r&&!Me.workDialog.open&&!a.querySelector(".catalog.reading")&&r.focus({preventScroll:!0});ri(`Opened ${M.section} in handheld archive OS.`)}function yo(){clearTimeout(Va),Kn(),Jt.close(),M.mode="shelf_browse",M.phase="shelf_browse",En(),oi?.dispose?.(),Me.readerOverlay.hidden=!0,Me.readerOverlay.classList.remove("is-entering"),ri("Shelf browse mode active. Move across the top cartridge rack and click to insert.")}function wo(n="boot_static"){clearTimeout(Va),Kn(),Jt.close(),M.mode="boot",M.phase=n,En(),oi?.dispose?.(),Me.readerOverlay.hidden=!0}function qn(){if(Zt.reset(),$t.setOpen(!1),!(M.mode==="shelf_browse"||M.mode==="transition")&&!M.stageFailed)if(M.experiments.expA==="breakout"&&M.mode==="reading"&&(M.lastSectionBeforeBrowse=M.section),yo(),ee&&!M.stageFailed&&typeof ee.enterShelfBrowse=="function")try{ee.enterShelfBrowse()}catch(n){console.warn("[sunami-handheld] enterShelfBrowse failed:",n)}else nt.play("browse")}function Ya(){if(M.mode!=="shelf_browse")return;if(M.section=M.lastSectionBeforeBrowse||"landing",M.browseCooldownUntilMs=performance.now()+450,ee&&!M.stageFailed&&typeof ee.exitShelfBrowse=="function")try{ee.exitShelfBrowse();return}catch(e){console.warn("[sunami-handheld] exitShelfBrowse failed:",e)}const n=M.section==="landing"?"landing":"reading";Un({mode:n,phase:n==="landing"?"landing_zoom":"reading_zoom",animate:!M.reducedMotion})}function Ao(n){if(!M.works.some(e=>e.id===n))return!1;if(M.section==="works"&&M.mode==="reading"){const e=M.works.find(t=>t.id===n);return e?(Ai("#work/"+n),M.highlightedWorkId=n,Jt.open(e,M.publications),!0):!1}return Lt("work/"+n),!0}function li(){if(M.mode==="boot"){if(nt.play("toggle"),ee&&!M.stageFailed&&typeof ee.skipBoot=="function")try{ee.skipBoot();return}catch(n){console.warn("[sunami-handheld] skipBoot failed:",n)}M.section="landing",Un({mode:"landing",phase:"landing_zoom",animate:!1})}}function Lt(n,{instant:e=!1,skipStageCall:t=!1,from:i=null,restore:a=null}={}){Ei=i,Bi=a,Zt.reset(),$t.setOpen(!1);const s=gg(n),r=!!(e||M.reducedMotion);M.lastSelectAtMs=performance.now();const o=M.cartridges.find(c=>c.id===s.cartridgeId);if(M.activeCartridgeId=o?.id??(s.cartridgeId?s.section:null),M.section=s.section,M.highlightedPaperIndex=s.paperIndex,M.highlightedWorkId=s.workId,M.pendingWorkDialogId=s.workId,M.browseCooldownUntilMs=performance.now()+550,Ai(s.hash),Jt.close(),M.pendingWorkDialogId=s.workId,s.section==="landing"){M.insertedCartridgeId="menu",M.stageReady?(M.whole=!M.autoZoom,ee.handoff.whole=M.whole,ee.home()):Un({mode:"landing",animate:!1});return}Ht()&&M.autoZoom&&M.whole&&M.stageReady&&(M.whole=!1,ee.handoff.whole=!1),!t&&(M.stageReady?ee.openSection(M.activeCartridgeId,{instant:r}):Un({mode:"reading",animate:!1}))}function _g(){qn()}function Ca(n={}){n.expA==="breakout"&&Ia(!1);const e={...n};if(delete e.expB,e.expA==="inframe"&&(e.expA="framed_zoom"),e.expC==="eject850"&&(e.expC="insert_ritual"),M.experiments={...M.experiments,...e},En(),Yn(),ee&&!M.stageFailed&&typeof ee.setExperiments=="function")try{ee.setExperiments(e)}catch(t){console.warn("[sunami-handheld] setExperiments failed:",t)}e.expA&&(M.mode==="reading"||M.mode==="landing")&&(Ki(),M.experiments.expA==="framed_zoom"?To():(Kn(),bn())),nt.play("toggle")}function Ro(n={}){if(n={...n},delete n.form,M.aesthetics={...M.aesthetics,...n},En(),Yn(),ee&&!M.stageFailed&&typeof ee.setAesthetics=="function")try{ee.setAesthetics(n)}catch(e){console.warn("[sunami-handheld] setAesthetics failed:",e)}Object.keys(n).length===1&&n.wear||((M.mode==="reading"||M.mode==="landing")&&M.experiments.expA==="framed_zoom"&&bn(),nt.play("toggle"))}function xg(n){M.screenTheme=n==="light"?"light":"dark",En(),Yn(),nt.play("toggle")}function Co(n){M.audioEnabled=!!n,nt.setEnabled(M.audioEnabled),Yn(),M.audioEnabled&&nt.play("toggle")}function Io(){Zt.reset(),$t.setOpen(!1),Jt.close(),Ai(""),ee&&!M.stageFailed&&typeof ee.replayBoot=="function"?(wo("boot_static"),M.whole=!M.autoZoom,ee.handoff.whole=M.whole,M.section="landing",M.highlightedWorkId=null,M.highlightedPaperIndex=null,M.pendingWorkDialogId=null,ee.replayBoot()):(window.location.hash="",window.location.reload())}function Sg(n=1){ee&&!M.stageFailed&&typeof ee.scrollShelf=="function"&&ee.scrollShelf(n),nt.play("hover")}function Vi(n){const e=qa(n);Eo(e),ee&&!M.stageFailed&&(typeof ee.hoverCartridgeById=="function"?ee.hoverCartridgeById(n||null):typeof ee.focusCartridge=="function"&&ee.focusCartridge(n||null))}function Mg(n={}){const e=String(n.id||`custom-work-${M.works.length+1}`).toLowerCase().replace(/[^a-z0-9-_]/g,"-"),t={id:e,title:n.title||`New Prototype ${M.works.length+1}`,subtitle:n.subtitle||`${n.category||"Prototype"} · ${n.year||"2026"}`,category:n.category||"Prototype",year:String(n.year||"2026"),accentColor:n.accentColor||"#7C3AED",summary:n.summary||"Dynamically added WORKS[] entry for zero-modeling cartridge shelf verification.",detail:n.detail||n.summary||"",tags:Array.isArray(n.tags)?n.tags:["Prototype","Dynamic"],image:n.image||"",imageAlt:n.imageAlt||n.title||e,links:Array.isArray(n.links)?n.links:[],gallery:Array.isArray(n.gallery)?n.gallery:[]},i=M.works.findIndex(a=>a.id===e);return i>=0?M.works[i]=t:M.works.push(t),Xa(),(M.mode==="reading"&&M.section==="works"||M.mode==="landing")&&Ki(),{workId:e,cartridgeId:`work/${e}`,worksCount:M.works.length,cartridgeCount:M.cartridges.length}}function bg(){return Jt.close(),M.works=Ba(ao),M.highlightedWorkId&&!M.works.some(n=>n.id===M.highlightedWorkId)&&(M.highlightedWorkId=null),Xa(),(M.mode==="reading"&&M.section==="works"||M.mode==="landing")&&Ki(),{worksCount:M.works.length,cartridgeCount:M.cartridges.length}}function Ia(n){!M.stageReady||M.experiments.expA==="breakout"||(M.whole=n,ee.setWhole(n),M.viewJustChanged=!0,En())}function kt(n,e=!1,t=null,i=!1){if(!M.stageReady&&!M.stageFailed)return;if(M.mode==="transition"){if(n==="BtnB"||n==="BtnSelect")return Lt("landing");if(n==="BtnL"||n==="BtnR"){ee.consoleRig.pressButton(n);const d=M.cartridges.map(h=>h.id),p=d.indexOf(M.section);return Lt(d[(p+(n==="BtnL"?-1:1)+d.length)%d.length])}else(n==="BtnStart"||n==="BtnA")&&ee.completeCut();return}const a=["Up","Left","BtnL"].includes(n)?-1:1,s=["Up","Down","Left","Right"].includes(n),r=n==="BtnR"||n==="BtnL";if(n==="settings"&&(n="BtnSelect"),n==="zoom"){["landing","reading"].includes(M.mode)&&Ia(!M.whole);return}if(s&&M.mode==="boot"&&ee?.startAt!=null&&ee.skipBoot(),s?ee?.consoleRig?.activeEntry?.pad?.press(n,t):ee?.consoleRig?.pressButton(n),$t.open)return $t.handle(n);if(M.mode==="landing"&&Zt.press(n,i))return;if(n==="BtnSelect"&&M.mode==="landing"){$t.setOpen(!0),nt.play("toggle");return}if(M.mode==="boot"){if(e&&s&&!Ht())return Ia(!0),li();n==="BtnSelect"||s||r?(qn(),Vi(M.cartridges[0].id)):n==="BtnB"?li():ee?.startTitle();return}if(M.mode==="shelf_browse"){const d=ee?.shelf?.rackCards??M.cartridges,p=d.findIndex(h=>h.id===M.hoveredCartridgeId);if(n==="BtnB"||n==="BtnSelect"||n==="BtnStart")return Ya();if(n==="BtnA"&&p>=0)return Lt(d[p].id);Vi(d[p<0?0:(p+a+d.length)%d.length].id);return}if(Me.workDialog.open&&Jt.viewer?.(n)||n==="BtnB"&&!Me.workDialog.open&&M.section==="research"&&Wa())return;if(!Me.workDialog.open&&oi?.(n)){s&&nt.play("hover");return}if(n==="BtnSelect")return qn();if(n==="BtnStart")return Lt("landing");if(n==="BtnB")return Me.workDialog.open?Jt.close():M.section==="landing"?void 0:Lt("landing");if(r){const d=M.cartridges.map(p=>p.id);return M.section==="landing"?kt(a<0?"Up":"Down",!1,null,!0):Lt(d[(d.indexOf(M.section)+a+d.length)%d.length])}const o=Me.workDialog.open?Me.workDialog:Me.readerBody,c=Me.readerBody.querySelector(".resume"),l=Me.workDialog.open?Me.workDialog:c?.scrollHeight>c?.clientHeight?c:Me.readerBody.parentElement,u=[...o.querySelectorAll("button:not([type=submit],[data-key]),a[href],video")].filter(d=>d.getClientRects().length),f=u.findIndex(d=>d.classList.contains("picked"));if(n==="BtnA"){const d=u[Math.max(0,f)];d?.tagName==="VIDEO"?d.paused?d.play():d.pause():d?.click();return}if(s){if((!u.length||["about","cv"].includes(M.section)||Me.workDialog.open)&&["Up","Down"].includes(n)){l.scrollBy({top:a*l.clientHeight*.62,behavior:M.reducedMotion?"instant":"smooth"});return}if(!u.length)return;const d=u[(f+a+u.length)%u.length];for(const p of u)p.classList.toggle("picked",p===d);d.focus({preventScroll:!0}),d.matches(".doi-link")&&!d.parentElement.matches(".current")&&d.dispatchEvent(new Event("padmove")),d.scrollIntoView({block:d.matches(".doi-link")?"start":"nearest"}),nt.play("hover")}}function Eg(){document.getElementById("touch-start").onclick=()=>kt("BtnStart");const n=document.getElementById("touch-zoom");n.insertAdjacentHTML("afterbegin",Dc),n.onclick=()=>kt("zoom"),document.getElementById("touch-skip").onclick=()=>ee?.completeCut(!0),document.getElementById("touch-cancel").onclick=Ya,document.getElementById("touch-insert").onclick=()=>kt("BtnA"),Me.readerOverlay.addEventListener("click",i=>{!Ht()||!M.whole||Zt.active||!i.detail||M.stageFailed||(i.preventDefault(),i.stopImmediatePropagation(),kt("zoom"))},!0);for(const i of["pointerdown","pointerup","keydown"])window.addEventListener(i,a=>{a.isTrusted&&(a.type!=="pointerdown"||a.pointerType==="mouse")&&nt.unlock()},{capture:!0});Me.workDialog.addEventListener("click",i=>{i.target.closest("[data-key=zoom]")&&kt("zoom")}),Me.readerOverlay.addEventListener("click",i=>{const a=i.target.closest("a[data-related]");if(!a||i.defaultPrevented||i.ctrlKey||i.metaKey||i.altKey||i.shiftKey)return;i.preventDefault();const s=a.hash.slice(1);if(Ei?.route===s)return Wa();Lt(s,{from:{route:location.hash.slice(1)||M.section,leaf:a.closest(".leaf")?Me.readerBody.querySelector("[data-leaf][aria-pressed=true]")?.dataset.leaf:null,href:a.hash,scroll:a.closest(".leaf,article,dialog")?.scrollTop||0}})}),Me.readerOverlay.addEventListener("dblclick",i=>{!Zt.active&&!i.target.closest("a,button,video,dialog,input,label,#device-settings")&&!window.getSelection()?.toString()&&kt("zoom")});let e=null;window.addEventListener("pointerdown",i=>{if(i.pointerType==="mouse"||!i.isPrimary||e)return;const a=i.target.closest(`#touch-dock button,.commands :is(a,button),.work-dialog-header button,
      .viewer-controls button,.options button,.bio-detail nav button,.identity [data-bio],
      .projects .selector button,.see-more,.copy,.channel`);!a||Ht()&&M.whole&&Me.readerOverlay.contains(a)&&!Zt.active||(e={id:i.pointerId,key:a},a.classList.add("touch-held"))},!0);const t=i=>{e&&(i===void 0||i===e.id)&&(e.key.classList.remove("touch-held"),e=null),ee?.consoleRig?.activeEntry?.pad?.release(i)};window.addEventListener("keyup",i=>t(i.key));for(const i of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(i,a=>t(a.pointerId),!0);window.addEventListener("blur",()=>t()),window.addEventListener("keydown",i=>{if(Me.workDialog.open&&i.target.closest?.("video")&&!i.ctrlKey&&!i.altKey&&!i.metaKey&&!i.defaultPrevented){const r={escape:"BtnB",backspace:"BtnB",b:"BtnB",z:"zoom",a:"BtnA"}[i.key.toLowerCase()];if(r&&!document.fullscreenElement){i.preventDefault(),i.repeat||kt(r);return}}if(i.defaultPrevented||i.ctrlKey||i.altKey||i.metaKey||!$t.open&&i.target.closest?.("input,textarea,select,video")||i.target.isContentEditable||["Enter"," "].includes(i.key)&&!Zt.expectsA&&(!$t.open||!i.target.closest(".settings-list"))&&i.target.closest?.("button,a")&&!i.target.matches(".doi-link")&&i.target.matches(":focus-visible"))return;const a=i.key==="Process"&&M.mode==="landing"&&!$t.open&&({KeyA:"a",KeyB:"b",KeyS:"s"}[i.code]||i.code)||i.key,s={ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right",Enter:"BtnA"," ":"BtnA",Escape:"BtnB",Backspace:"BtnB",a:"BtnA",b:"BtnB",s:"BtnSelect",l:"BtnL",r:"BtnR",z:"zoom",",":"settings"}[a.length===1?a.toLowerCase():a];s&&(i.preventDefault(),(!i.repeat||["Up","Down","Left","Right"].includes(s))&&kt(s,!1,i.key,i.repeat))}),window.addEventListener("hashchange",()=>{if(Ra)return;const i=io(window.location.hash);i.type==="shelf"?qn():i.type==="landing"?Lt("landing",{instant:!0}):Lt(i.raw,{instant:!0})}),window.addEventListener("resize",()=>{document.body.toggleAttribute("data-phone",Ht()),requestAnimationFrame(()=>{Me.readerOverlay.hidden||bn()}),(M.mode==="reading"||M.mode==="landing")&&M.experiments.expA==="framed_zoom"&&bn()}),bo.addEventListener("change",i=>{M.reducedMotion=i.matches,ee&&(ee.reducedMotion=i.matches,ee.shelf&&(ee.shelf.reducedMotion=i.matches)),Jt.setReducedMotion(i.matches),i.matches&&M.mode==="boot"&&li()})}function Tg(){window.__SUNAMI_DEBUG__={getState(){const n=ee&&typeof ee.getDiagnostics=="function"?ee.getDiagnostics():{},e=Me.readerOverlay.hidden?null:Me.readerOverlay.getBoundingClientRect();return{mode:M.mode,phase:n.phase||M.phase,section:M.section,insertedCartridgeId:ee?n.insertedCartridgeId:M.insertedCartridgeId,activeCartridgeId:M.activeCartridgeId,hoveredCartridgeId:M.hoveredCartridgeId,consolePitchDeg:n.consolePitchDeg??null,bootElapsedMs:n.bootElapsedMs??null,highlightedPaperIndex:M.highlightedPaperIndex,highlightedWorkId:M.highlightedWorkId,openDialogWorkId:Jt.currentWorkId,experiments:{...M.experiments},aesthetics:{...M.aesthetics},screenTheme:M.screenTheme,audioEnabled:M.audioEnabled,breathVoice:M.breathVoice,autoZoom:M.autoZoom,lcd:M.lcd,settingsOpen:$t.open,whole:M.whole,reducedMotion:M.reducedMotion,stageReady:M.stageReady,stageFailed:M.stageFailed,worksCount:M.works.length,publicationsCount:M.publications.length,cartridgeCount:M.cartridges.length,cartridgeIds:M.cartridges.map(t=>t.id),lastSelectToReadableMs:M.lastSelectToReadableMs,readerVisible:!Me.readerOverlay.hidden,readerRectPx:e?{left:Math.round(e.left),top:Math.round(e.top),width:Math.round(e.width),height:Math.round(e.height)}:null,screenRectPx:n.screenRectPx||(ee&&typeof ee.getScreenRectPx=="function"?ee.getScreenRectPx():M.lastScreenRectPx),motionSpecSource:M.motionSpec?.source||"fallback-default"}},getDiagnostics(){const n=ee&&typeof ee.getDiagnostics=="function"?ee.getDiagnostics():{};return{...n,state:n.state||M.mode,phase:n.phase||M.phase,padRotation:ee?.consoleRig?.activeEntry?.pad?.pivot.rotation.toArray().slice(0,2),insertedCartridgeId:n.insertedCartridgeId??M.insertedCartridgeId,activeForm:n.activeForm||M.aesthetics.form,activeShell:n.activeShell||M.aesthetics.shell,experiments:n.experiments||{...M.experiments},screenTheme:M.screenTheme,cartridgeCount:M.cartridges.length,lastSelectToReadableMs:M.lastSelectToReadableMs,motionSpecSource:M.motionSpec?.source||"fallback-default"}},setExperiments:n=>Ca(n),setAesthetics:n=>Ro(n),setScreenTheme:n=>xg(n),skipBoot:()=>li(),replayBoot:()=>Io(),enterShelfBrowse:()=>qn(),exitShelfBrowse:()=>Ya(),hoverCartridge:n=>Vi(n),focusCartridge:n=>Vi(n),scrollShelf:n=>Sg(n),inspectCartridge(n,e=!1,t=!1,i=0){const{shelf:a,shelfScene:s}=ee;if(s.getObjectByName("Cutaway")?.removeFromParent(),ee.consoleRig.root.visible=!n,ee.wake(),!n)return;const r=a.findById(n),o=r.pivot.clone();o.name="Cutaway",o.position.set(0,-.062,1.52),o.rotation.set(i?.28:.095,e?Math.PI+.16+i:-.16+i,i?-.14:0),o.scale.setScalar(3.18),o.visible=!0,o.traverse(u=>{u.isMesh&&(u.raycast=()=>{},u.visible=!t||u.material.name==="Mat_CartCircuit"||u.material===a.goldPinsMat)}),s.add(o);const c=[...a.slots.map(u=>u.pivot.children.find(f=>f.material===u.shellMat)),a.flyingShellMesh,a.seatedShellMesh];return{shared:!a.isFallback&&c.every(u=>u?.geometry===a.sharedShellGeo&&u.material.normalMap===a.sharedLettering&&u.material.aoMap===a.sharedShellAoMap),resin:r.shellMat.userData.resin.value,atlas:a.finish.circuit.value?.name}},inspectSlot(n=0,e=0,t=0){const i=ee.consoleRig.root;n||e?Me.readerOverlay.style.setProperty("display","none","important"):Me.readerOverlay.style.removeProperty("display"),i.rotation.set(e,n,0,"XYZ"),ee.wake();const a=ee.consoleRig.getSlotMount(),s=ee.shelf.seatedGroup;return s.position.y=a.userData.seatedOffsetY+t,{lip:a.position.toArray(),seat:s.position.toArray(),yaw:s.rotation.y}},openSection:(n,e)=>Lt(n,e),selectCartridge:(n,e)=>Lt(n,e),returnToShelf:()=>_g(),openWorkDetail:n=>Ao(n),closeWorkDetail:()=>Jt.close(),addWorkItem:n=>Mg(n),resetWorks:()=>bg(),setSettingsOpen:n=>{Zt.reset(),$t.setOpen(n)},setAudioEnabled:n=>Co(n),getCartridges:()=>M.cartridges.map(n=>({...n})),getWorks:()=>Ba(M.works)}}function yg(n){const e=typeof n=="string"?n:n?.state,t=typeof n=="object"?n?.phase:null;e&&e!=="boot"&&window.skipPrimer?.(),e!=="reading"&&e!=="landing"&&delete Me.readerOverlay.dataset.prepared,e&&e!=="landing"&&(Zt.reset(),$t.setOpen(!1)),t==="cart_flip_insert"&&n?.cartridge?.id==="contact"&&!ee?.contactClean&&nt.prepareRepair(),M.phase==="contact_fail"&&t!=="contact_fail"&&nt.stopSample(nt.lineSample),M.phase==="contact_blow"&&t!=="contact_blow"&&nt.stopSample(nt.breathSample),t&&(M.phase=t,document.body.dataset.phase=t),(e==="boot"||e==="landing")&&(M.insertedCartridgeId="menu"),typeof n=="object"&&n?.cartridge?.id&&(e==="reading"||t==="cart_seated")&&(M.insertedCartridgeId=n.cartridge.id),e==="reading"?Un({mode:"reading",phase:t||"reading_zoom",animate:M.stageReady&&!M.reducedMotion}):e==="landing"||t==="landing_zoom"?(M.section="landing",Un({mode:"landing",phase:"landing_zoom",animate:!1})):e==="shelf"||e==="shelf_browse"||t==="shelf_browse"?yo():e==="boot"?wo(t||"boot_static"):e==="transition"&&(Kn(),oi?.dispose?.(),Me.readerOverlay.hidden=!0,M.mode="transition",t==="cart_title"&&(Me.readerOverlay.dataset.prepared=M.section,Lc(Me.readerBody,M)),t==="contact_fail"&&ri("The cartridge did not start. Retrying automatically. B returns to the menu."),t==="contact_pins"&&ri("Blowing dust off the contacts."),t&&(M.phase=t),En())}async function wg(){const n=new URLSearchParams(location.search);En(),Eg(),Tg(),n.has("inspect")&&(window.__SUNAMI_DEBUG__.inspection=()=>ee),M.motionSpec=await Up(),nt.setMotionSpec(M.motionSpec),Xa();const e=ht.type!=="landing";(ht.type==="section"||ht.type==="paper"||ht.type==="work")&&(M.section=ht.section,M.highlightedPaperIndex=ht.paperIndex,M.highlightedWorkId=ht.workId,M.pendingWorkDialogId=ht.type==="work"?ht.workId:null,M.insertedCartridgeId=ht.type==="paper"?`paper/${ht.paperIndex}`:ht.type==="work"?`work/${ht.workId}`:ht.section);try{ee=new ug(Me.canvas,{motionSpec:M.motionSpec,cartridges:M.cartridges,experiments:{...M.experiments},aesthetics:{...M.aesthetics},reducedMotion:M.reducedMotion,initialRoute:e?ht.raw:null,whole:M.whole,lcd:M.lcd,onFirstFrame:()=>window.showStage(e||ee.state!=="boot"),onGeometryChange:()=>{M.viewJustChanged=!0},onControl:kt,onTitleReady:()=>{document.getElementById("touch-start").hidden=!1},onStateChange:yg,onCartridgeHover:i=>Eo(i),onCartridgeSelect:i=>{const a=qa(i);a?.id&&Lt(a.id,{skipStageCall:!0})},onBootComplete:()=>{!e&&M.mode==="boot"&&(M.section="landing",Un({mode:"landing",phase:"landing_zoom",animate:!1}))},onAudioCue:(i,a)=>nt.play(i,a)}),await ee.init(),M.stageReady=!0;const t=window.consumeIntent?.();t&&!e&&!M.reducedMotion&&requestAnimationFrame(()=>{ee.state==="boot"&&(t!=="start"&&t.clientY<innerHeight*.18&&ee._handlePointerDown(t),ee.state==="boot"&&li())}),ht.type==="shelf"?qn():e?bn():M.reducedMotion&&li()}catch(t){window.consumeIntent?.(),M.stageFailed=!0,window.showStage(!0),console.warn("[sunami-handheld] HandheldStage initialization fallback:",t),Me.webglFallback.hidden=!1;const i=e?"reading":"landing";Un({mode:i,phase:i==="reading"?"reading_zoom":"landing_zoom",animate:!1})}}window.addEventListener("beforeunload",()=>{Kn(),Zt.reset(),nt.dispose(),ee&&typeof ee.dispose=="function"&&ee.dispose()});wg();export{Ea as P};
