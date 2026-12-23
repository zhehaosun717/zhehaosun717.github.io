const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-D3PcAl7s.js","./main-EP8YeFOR.js","./preload-helper-B5U0W3t5.js","./urlState-BNkmz8uf.js","./urlState-C73us2fV.css","./lake-CxvLT5tk.js","./main-B5tT3ZSi.css"])))=>i.map(i=>d[i]);
import{_}from"./preload-helper-B5U0W3t5.js";import{P as z,l as m}from"./main-EP8YeFOR.js";import{k as g,O as F,h as L,i as y,L as P,ag as R,dk as C,dR as T,Q as A,B as D,o as v,V as x,f as k,ax as B,aB as E,cW as q,dS as G,z as W}from"./urlState-BNkmz8uf.js";import"./lake-CxvLT5tk.js";const U=new F(-1,1,1,-1,0,1);class V extends L{constructor(){super(),this.setAttribute("position",new y([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new y([0,2,0,0,2,0],2))}}const O=new V;class I{constructor(e){this._mesh=new g(O,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,U)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}async function X(n,e,c){if(n.disposed||(c&&(n.edgeFocus=new j(n.renderer.getPixelRatio()>1.5||matchMedia("(pointer:coarse)").matches)),!e))return;const{HDRLoader:o}=await _(async()=>{const{HDRLoader:r}=await import("./HDRLoader-D3PcAl7s.js");return{HDRLoader:r}},__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url),t=await new o().loadAsync(new URL(""+new URL("window-X4QT8ceY.hdr",import.meta.url).href,import.meta.url).href);if(n.disposed){t.dispose();return}const l=n.studio;t.name="Window | Brown Photostudio 07",t.generateMipmaps=!0,t.minFilter=P,t.wrapS=R,t.needsUpdate=!0;const d=new z(n.renderer),a=new C,s=new g(new T(8,64,32),new A({map:t,side:D,toneMapped:!1}));s.scale.z=-1,a.add(s);let i;try{i=d.fromScene(a,.025)}catch(r){throw t.dispose(),r}finally{d.dispose(),s.geometry.dispose(),s.material.dispose()}l.probeGain=.153,n.scene.environment=i.texture,l.disposables.push(i,t);for(const r of[n.shellMaterials.shellMatFresnel,n.consoleRig.lensMat])r.uniforms.uRoom={value:t},r.defines.SUN_WINDOW=1,r.needsUpdate=!0}class j{constructor(e){this.compact=e,this.size=new v,this.strength=new v,this.screen=new x,this.lens=new x,this.travel=new x,this.previous=new v,this.point=new k,this.quad=new I(new B({defines:{SAMPLES:e?8:14},uniforms:{image:{value:null},extent:{value:this.size},amount:{value:this.strength},screen:{value:this.screen},lens:{value:this.lens},travel:{value:this.travel}},depthWrite:!1,depthTest:!1,blending:E,toneMapped:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
        uniform sampler2D image;
        uniform vec2 extent,amount;
        uniform vec4 screen,lens,travel;
        void main(){
          vec2 uv=gl_FragCoord.xy/extent;
          float y=uv.y+.027*(uv.x-.5);
          // In a tall view the five labels are small. Keep the blur above their print.
          float top=extent.x<.86*extent.y?smoothstep(.93-lens.y*.28,1.015,y):smoothstep(.73-lens.y,1.045,y);
          float fall=amount.x*top+amount.y*(1.-smoothstep(-.045,.24+lens.y,y));
          // Project the real display each frame. A zoom trims the soft band
          // around the LCD instead of switching the entire pass off.
          vec2 delta=abs(uv-screen.xy)-screen.zw;
          float outside=max(delta.x,delta.y);
          if(outside<.003)discard;
          float protect=smoothstep(.003,.065,outside);
          float scale=clamp(min(extent.x*.96,extent.y)/900.,.72,2.5);
          float radius=fall*protect*scale*lens.z;
          // Fixed falloff. Velocity changes sampling only, never exposure.
          vec2 p=(uv-.5)*2.;
          float shade=smoothstep(.34,1.94,dot(p,p))*protect;
          vec2 local=(uv-travel.xy)*vec2(extent.x/extent.y,1.);
          vec2 speed=travel.zw*(1.-smoothstep(.115,.35,length(local)))*protect*scale;
          float size=max(radius,length(speed));
          if(size<.25 && shade<.003)discard;
          vec3 color=texture2D(image,uv).rgb;
          if(size>.25){
            vec3 sum=color*color;
            vec2 v=vec2(.174,.985);
            for(int i=0;i<SAMPLES;i++){
              float a=(float(i)+.5)/float(SAMPLES);
              vec2 offset=radius*sqrt(a)*v+speed*(a-.45);
              vec3 b=texture2D(image,uv+offset/extent).rgb;
              sum+=b*b;
              v=mat2(-.737369,.67549,-.67549,-.737369)*v;
            }
            color=mix(color,sqrt(sum/float(SAMPLES+1)),smoothstep(.25,1.3,size));
          }else if(shade>.24 && lens.w>0.){
            vec2 drift=p*(shade-.24)*lens.w*scale/extent;
            color.r=texture2D(image,uv+drift).r;
            color.b=texture2D(image,uv-drift).b;
          }
          vec3 grade=mix(vec3(1.1,1.,.75),vec3(.76,1.,1.17),clamp(.5+.42*(p.y-p.x),0.,1.));
          color*=1.-lens.x*shade*grade;
          color+=lens.x*shade*vec3(.018,.023,.046);
          gl_FragColor=vec4(color,1.);
        }`}))}render(e,c){const{renderer:o,state:t,handoff:l,peek:d}=e;o.getDrawingBufferSize(this.size);const{x:a,y:s}=this.size;if(!a||!s)return;const i=l.projectScreenRect(e.consoleRig,e.camera,a,s,e.experiments.expA,e.phase);this.screen.set((i.left+i.width*.5)/a,1-(i.top+i.height*.5)/s,i.width*.5/a,i.height*.5/s);const r=d||t==="shelf"||t==="transition",h=!l.whole&&["landing","reading"].includes(t),p=e.viewTween&&!e.reducedMotion?Math.sin(Math.PI*q.clamp((performance.now()-e.viewTween.start)/470,0,1)):0;this.lens.set(m.edge,m.reach+p*.05,m.blur+p*.45,this.compact?0:m.flare*.85),this.trackCard(e,c);const M=r?1.04:t==="boot"?3.55:2.24,b=h?3.6:r?4.3:5.1,{strength:u}=this,w=e.reducedMotion||!e.presented?1:1-Math.exp(-c*(r?18:9));if(u.x+=(M-u.x)*w,u.y+=(b-u.y)*w,!this.copy||this.copy.image.width!==a||this.copy.image.height!==s){this.copy?.dispose();const f=this.copy=new G(a,s);f.magFilter=f.minFilter=W,this.quad.material.uniforms.image.value=f}o.copyFramebufferToTexture(this.copy);const S=o.autoClear;o.autoClear=!1,this.quad.render(o),o.autoClear=S}trackCard(e,c){const{transitionState:o,shelf:t}=e,l=o?.mode==="extract"||o?.mode==="menu"?t.seatedGroup:t.flyingGroup;if(this.travel.set(0,0,0,0),!this.compact&&!e.reducedMotion&&o&&l.visible){const d=l.getWorldPosition(this.point).project(e.camera),a=.5+.5*d.x,s=.5+.5*d.y;if(this.lastCard===l&&this.lastTr===o){const i=(a-this.previous.x)*e.camera.aspect,r=s-this.previous.y,h=Math.hypot(i,r);if(h>.25*c&&h<.18){const p=Math.min(9/h,2.9/c)*m.flare;this.travel.set(a,s,i*p,r*p)}}this.previous.set(a,s),this.lastTr=o,this.lastCard=l}else this.lastCard=this.lastTr=null}dispose(){this.copy?.dispose(),this.quad.material.dispose(),this.quad.dispose()}}export{X as installOptics};
