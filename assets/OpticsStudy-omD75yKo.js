const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-DT9_rYYq.js","./main-DeuFQ46P.js","./preload-helper-B5U0W3t5.js","./urlState-DwefjapN.js","./urlState-Bg1Rxm3v.css","./lake-CxvLT5tk.js","./main-Dmy1Sseb.css"])))=>i.map(i=>d[i]);
import{_ as b}from"./preload-helper-B5U0W3t5.js";import{P as _}from"./main-DeuFQ46P.js";import{k as v,O as F,h as M,i as p,L as S,ag as R,df as L,dH as z,Q as B,B as D,o as f,V as q,ax as A,aB as C,dI as P,z as T}from"./urlState-DwefjapN.js";import"./lake-CxvLT5tk.js";const k=new F(-1,1,1,-1,0,1);class G extends M{constructor(){super(),this.setAttribute("position",new p([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new p([0,2,0,0,2,0],2))}}const O=new G;class U{constructor(e){this._mesh=new v(O,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,k)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}async function N(s,e,m){if(s.disposed||(m&&(s.edgeFocus=new W),!e))return;const{HDRLoader:n}=await b(async()=>{const{HDRLoader:o}=await import("./HDRLoader-DT9_rYYq.js");return{HDRLoader:o}},__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url),t=await new n().loadAsync(new URL(""+new URL("window-X4QT8ceY.hdr",import.meta.url).href,import.meta.url).href);if(s.disposed){t.dispose();return}const l=s.studio;t.name="Window | Brown Photostudio 07",t.generateMipmaps=!0,t.minFilter=S,t.wrapS=R,t.needsUpdate=!0;const c=new _(s.renderer),a=new L,r=new v(new z(8,64,32),new B({map:t,side:D,toneMapped:!1}));r.scale.z=-1,a.add(r);let i;try{i=c.fromScene(a,.025)}catch(o){throw t.dispose(),o}finally{c.dispose(),r.geometry.dispose(),r.material.dispose()}l.probeGain=.153,s.scene.environment=i.texture,l.disposables.push(i,t);for(const o of[s.shellMaterials.shellMatFresnel,s.consoleRig.lensMat])o.uniforms.uRoom={value:t},o.defines.SUN_WINDOW=1,o.needsUpdate=!0}class W{constructor(){this.size=new f,this.strength=new f,this.screen=new q,this.quad=new U(new A({uniforms:{image:{value:null},extent:{value:this.size},amount:{value:this.strength},screen:{value:this.screen}},depthWrite:!1,depthTest:!1,blending:C,toneMapped:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
        uniform sampler2D image;
        uniform vec2 extent,amount;
        uniform vec4 screen;
        void main(){
          vec2 uv=gl_FragCoord.xy/extent;
          float y=uv.y+.016*(uv.x-.5);
          // In a tall view the five labels are small. Keep the blur above their print.
          float top=extent.x<.86*extent.y?smoothstep(.93,1.015,y):smoothstep(.73,1.045,y);
          float fall=amount.x*top+amount.y*(1.-smoothstep(-.045,.24,y));
          // Project the real display each frame. A zoom trims the soft band
          // around the LCD instead of switching the entire pass off.
          vec2 delta=abs(uv-screen.xy)-screen.zw;
          float outside=max(delta.x,delta.y);
          fall*=smoothstep(.005,.06,outside);
          float radius=fall*clamp(min(extent.x*.96,extent.y)/900.,.72,2.5);
          if(radius<.25)discard;
          vec3 color=texture2D(image,uv).rgb;
          // Average squared samples to keep reflections bright.
          vec3 sum=color*color;
          vec2 v=vec2(.174,.985);
          for(int i=0;i<16;i++){
            float a=sqrt((float(i)+.5)/16.);
            vec3 b=texture2D(image,uv+radius*a*v/extent).rgb;
            sum+=b*b;
            v=mat2(-.737369,.67549,-.67549,-.737369)*v;
          }
          color=mix(color,sqrt(sum/17.),smoothstep(.25,1.3,radius));
          gl_FragColor=vec4(color,1.);
        }`}))}render(e,m){const{renderer:n,state:t,handoff:l,peek:c}=e;n.getDrawingBufferSize(this.size);const{x:a,y:r}=this.size;if(!a||!r)return;const i=l.projectScreenRect(e.consoleRig,e.camera,a,r,e.experiments.expA,e.phase);this.screen.set((i.left+i.width*.5)/a,1-(i.top+i.height*.5)/r,i.width*.5/a,i.height*.5/r);const o=c||t==="shelf"||t==="transition",w=!l.whole&&["landing","reading"].includes(t),y=o?1.04:t==="boot"?3.55:2.24,x=w?3.6:o?4.3:5.1,{strength:d}=this,h=e.reducedMotion||!e.presented?1:1-Math.exp(-m*(o?18:9));if(d.x+=(y-d.x)*h,d.y+=(x-d.y)*h,!this.copy||this.copy.image.width!==a||this.copy.image.height!==r){this.copy?.dispose();const u=this.copy=new P(a,r);u.magFilter=u.minFilter=T,this.quad.material.uniforms.image.value=u}n.copyFramebufferToTexture(this.copy);const g=n.autoClear;n.autoClear=!1,this.quad.render(n),n.autoClear=g}dispose(){this.copy?.dispose(),this.quad.material.dispose(),this.quad.dispose()}}export{N as installOptics};
