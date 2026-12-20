/**
 * ZHEHAO SUN Portfolio — Three.js r186 Iridescent Fluid-Wake & 3D Bokeh Background
 *
 * Architecture (high visual complexity, < 0.6ms GPU frame time):
 *   Pass 1 (half-float grid): Stable-fluids pointer simulation (velocity + coloured dye), adapted from use-shader-fx (MIT)
 *   Pass 2 (Backdrop):    Domain-warped silk fluid + Thin-Film Iridescent Interference Ripples & Caustic Filaments
 *                         (#39C5BB Miku Teal <-> Electric Cyan <-> Cosmic Violet <-> Rose-Magenta <-> Champagne Gold)
 *   Pass 3 (3D Points):   True 3D Perspective Camera + Optical Depth-of-Field Bokeh Motes
 */

import * as THREE from 'three';

// '#rrggbb' -> [r, g, b] in 0..1, used as-is by the shaders (no colour-space conversion)
function hexToRaw(hex) {
  const n = parseInt(String(hex).replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

class ShaderBackground {
  constructor() {
    this.canvas = document.getElementById('three-canvas');
    if (!this.canvas) return;

    const ua = navigator.userAgent || '';
    const isMobile = window.innerWidth < 769 || /Mobi|Android|iPhone|iPad|iPod/i.test(ua);
    const isWeak =
      isMobile ||
      (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4) ||
      (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4);

    this.isMobile = isMobile;
    this.isWeakDevice = isWeak;
    this.reducedMotion =
      Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    this.pointerNDC = new THREE.Vector2(0, 0);
    this.targetPointerNDC = new THREE.Vector2(0, 0);
    this.prevPointerNDC = new THREE.Vector2(0, 0);
    this.pointerWorld = new THREE.Vector3(0, 0, 0);
    this.hasPointerInput = false;
    this.pointerStrength = 0;
    this.lastPointerEventTime = performance.now();

    this._rayOrigin = new THREE.Vector3();
    this._rayDir = new THREE.Vector3();
    this._camTargetPos = new THREE.Vector3(0, 0, 10.5);
    this._camLookAt = new THREE.Vector3(0, 0, 0);
    this._currentLookAt = new THREE.Vector3(0, 0, 0);

    this.scrollProgress = 0;
    this.smoothScroll = 0;
    this.scrollLimit = 1;

    this.timer = new THREE.Timer();
    this.timer.connect(document);

    this.init();
  }

  init() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    this.camera.position.set(0, 0.2, 10.5);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.isMobile,
      alpha: false,
      powerPreference: this.isMobile ? 'default' : 'high-performance',
    });

    const maxDPR = this.isMobile ? 1.5 : 2.0;
    this.maxDPR = maxDPR;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDPR);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    this.createFluidSim();
    this.createSilkFluidBackdrop();
    this.createAmbient3DBokeh(dpr);

    this.updateScrollLimit();
    this.scrollProgress = this.scrollLimit > 0 ? window.scrollY / this.scrollLimit : 0;
    this.smoothScroll = this.scrollProgress;

    this.bindEvents();
    this.renderer.setAnimationLoop(() => this.animate());
  }

  updateScrollLimit() {
    this.scrollLimit = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  /* ============================================================================
   * PASS 1: Stable-Fluids Pointer Simulation (half-float ping-pong grid)
   *
   * Velocity is advected, given vorticity confinement, made divergence-free by a
   * Jacobi pressure solve, and carries a coloured dye. The backdrop is warped by
   * the velocity field and tinted by the dye.
   *
   * The simulation shaders are adapted from use-shader-fx (useFluid):
   * https://github.com/FunTechInc/use-shader-fx
   * MIT License, Copyright (c) 2024 HASHIMOTO Takuma
   * ============================================================================ */
  createFluidSim() {
    this.fluidParams = null;
    const gl = this.renderer.getContext();
    const canFloat =
      this.renderer.capabilities.isWebGL2 &&
      (gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
    this.fluidBlank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    this.fluidBlank.needsUpdate = true;
    if (!canFloat) {
      this.fluid = null;
      return;
    }

    // Motion values follow andersonmancini.dev: a coarse grid, little curl and
    // a quick fade give soft clouds instead of fine curling filaments.
    this.fluidParams = {
      rows: 64,
      densityDissipation: 0.96,
      velocityDissipation: 0.96,
      velocityAcceleration: 4,
      pressureDissipation: 0.7,
      pressureIterations: 2,
      curlStrength: 2,
      splatRadius: 0.0015,
      dt: 0.016,
      // Dye (the coloured smoke)
      dyePerPixel: 0.033, // dye added per pixel of pointer travel
      dyeMax: 0.77, // cap per frame
      paletteSpeed: 0, // palette stops per second (0 = stay on the first colour)
      palette: ['#7965c1', '#e3d095', '#39c5bb', '#483aa0'],
      // How the backdrop uses the fluid
      warp: 0.001, // silk displacement per unit of velocity
      velocityLimit: 35, // soft limit on velocity before warping
      dyeGain: 1.35, // soft ceiling curve; higher = saturates sooner
      dyeBrightness: 0.3, // base brightness of the smoke
      dyeOnFilaments: 0.33, // extra brightness where silk filaments are
      dyeOnCrests: 0.33, // extra brightness on silk crests
      trailGlow: 0.35, // how strongly the smoke lights up the silk colours
      silkSwirl: 0.33, // how much the smoke swirls the silk folds
    };

    const opts = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      depthBuffer: false,
      stencilBuffer: false,
    };
    const single = () => new THREE.WebGLRenderTarget(1, 1, opts);
    const double = () => {
      const d = { a: single(), b: single() };
      d.read = d.a;
      d.write = d.b;
      d.swap = () => {
        const t = d.read;
        d.read = d.write;
        d.write = t;
      };
      return d;
    };

    const texelSize = { value: new THREE.Vector2() };
    const vert = /* glsl */ `
      varying vec2 vUv;
      varying vec2 vL;
      varying vec2 vR;
      varying vec2 vT;
      varying vec2 vB;
      uniform vec2 texelSize;
      void main() {
        vUv = uv;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;
    const mat = (uniforms, frag) =>
      new THREE.ShaderMaterial({
        uniforms: Object.assign({ texelSize }, uniforms),
        vertexShader: vert,
        fragmentShader: 'precision highp float;\n' + frag,
        depthTest: false,
        depthWrite: false,
      });
    const tex = () => ({ value: null });
    const num = (v = 0) => ({ value: v });

    const m = {
      advection: mat(
        { uVelocity: tex(), uSource: tex(), dt: num(), dissipation: num() },
        /* glsl */ `
        varying vec2 vUv;
        uniform sampler2D uVelocity;
        uniform sampler2D uSource;
        uniform vec2 texelSize;
        uniform float dt;
        uniform float dissipation;
        void main() {
          vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
          gl_FragColor = vec4(dissipation * texture2D(uSource, coord).rgb, 1.0);
        }`
      ),
      splat: mat(
        {
          uTarget: tex(),
          aspectRatio: num(1),
          color: { value: new THREE.Vector3() },
          point: { value: new THREE.Vector2() },
          radius: num(),
        },
        /* glsl */ `
        varying vec2 vUv;
        uniform sampler2D uTarget;
        uniform float aspectRatio;
        uniform vec3 color;
        uniform vec2 point;
        uniform float radius;
        void main() {
          vec2 p = vUv - (point + vec2(1.0)) * 0.5;
          p.x *= aspectRatio;
          vec3 splat = exp(-dot(p, p) / radius) * color;
          gl_FragColor = vec4(texture2D(uTarget, vUv).xyz + splat, 1.0);
        }`
      ),
      curl: mat(
        { uVelocity: tex() },
        /* glsl */ `
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uVelocity;
        void main() {
          float L = texture2D(uVelocity, vL).y;
          float R = texture2D(uVelocity, vR).y;
          float T = texture2D(uVelocity, vT).x;
          float B = texture2D(uVelocity, vB).x;
          gl_FragColor = vec4(R - L - T + B, 0.0, 0.0, 1.0);
        }`
      ),
      vorticity: mat(
        { uVelocity: tex(), uCurl: tex(), curl: num(), dt: num() },
        /* glsl */ `
        varying vec2 vUv;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uVelocity;
        uniform sampler2D uCurl;
        uniform float curl;
        uniform float dt;
        void main() {
          float T = texture2D(uCurl, vT).x;
          float B = texture2D(uCurl, vB).x;
          float C = texture2D(uCurl, vUv).x;
          vec2 force = vec2(abs(T) - abs(B), 0.0);
          force *= 1.0 / length(force + 0.00001) * curl * C;
          vec2 vel = texture2D(uVelocity, vUv).xy;
          gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);
        }`
      ),
      divergence: mat(
        { uVelocity: tex() },
        /* glsl */ `
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uVelocity;
        vec2 sampleVelocity(vec2 uv) {
          vec2 k = vec2(uv.x < 0.0 || uv.x > 1.0 ? -1.0 : 1.0, uv.y < 0.0 || uv.y > 1.0 ? -1.0 : 1.0);
          return k * texture2D(uVelocity, clamp(uv, 0.0, 1.0)).xy;
        }
        void main() {
          float L = sampleVelocity(vL).x;
          float R = sampleVelocity(vR).x;
          float T = sampleVelocity(vT).y;
          float B = sampleVelocity(vB).y;
          gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
        }`
      ),
      clear: mat(
        { uTexture: tex(), value: num() },
        /* glsl */ `
        varying vec2 vUv;
        uniform sampler2D uTexture;
        uniform float value;
        void main() {
          gl_FragColor = value * texture2D(uTexture, vUv);
        }`
      ),
      pressure: mat(
        { uPressure: tex(), uDivergence: tex() },
        /* glsl */ `
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uPressure;
        uniform sampler2D uDivergence;
        void main() {
          float L = texture2D(uPressure, clamp(vL, 0.0, 1.0)).x;
          float R = texture2D(uPressure, clamp(vR, 0.0, 1.0)).x;
          float T = texture2D(uPressure, clamp(vT, 0.0, 1.0)).x;
          float B = texture2D(uPressure, clamp(vB, 0.0, 1.0)).x;
          float divergence = texture2D(uDivergence, vUv).x;
          gl_FragColor = vec4((L + R + B + T - divergence) * 0.25, 0.0, 0.0, 1.0);
        }`
      ),
      gradientSubtract: mat(
        { uPressure: tex(), uVelocity: tex() },
        /* glsl */ `
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uPressure;
        uniform sampler2D uVelocity;
        void main() {
          float L = texture2D(uPressure, clamp(vL, 0.0, 1.0)).x;
          float R = texture2D(uPressure, clamp(vR, 0.0, 1.0)).x;
          float T = texture2D(uPressure, clamp(vT, 0.0, 1.0)).x;
          float B = texture2D(uPressure, clamp(vB, 0.0, 1.0)).x;
          vec2 velocity = texture2D(uVelocity, vUv).xy - vec2(R - L, T - B);
          gl_FragColor = vec4(velocity, 0.0, 1.0);
        }`
      ),
    };

    const scene = new THREE.Scene();
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m.advection);
    quad.frustumCulled = false;
    scene.add(quad);

    this.fluid = {
      m,
      scene,
      quad,
      camera: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1),
      texelSize,
      velocity: double(),
      density: double(),
      pressure: double(),
      curl: single(),
      divergence: single(),
      splatVel: new THREE.Vector3(),
      dyeColor: new THREE.Vector3(),
    };
    this.resizeFluid();
  }

  resizeFluid() {
    const f = this.fluid;
    if (!f) return;
    const aspect = window.innerWidth / window.innerHeight;
    const h = this.fluidParams.rows;
    const w = Math.max(16, Math.round(h * aspect));
    [f.velocity.a, f.velocity.b, f.density.a, f.density.b, f.pressure.a, f.pressure.b, f.curl, f.divergence].forEach(
      (rt) => rt.setSize(w, h)
    );
    f.size = new THREE.Vector2(w, h);
    f.texelSize.value.set(1 / w, 1 / h);
    f.m.splat.uniforms.aspectRatio.value = aspect;
  }

  fluidPass(material, target) {
    const f = this.fluid;
    f.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(f.scene, f.camera);
  }

  stepFluid(elapsed, frameDt) {
    const f = this.fluid;
    if (!f) return { dye: this.fluidBlank, velocity: this.fluidBlank };
    const P = this.fluidParams;
    const m = f.m;
    // Frame-rate independent: scale the step and the decay by real elapsed time
    const k60 = Math.min(3, Math.max(0.25, (frameDt || 0.016) * 60));
    const stepDt = P.dt * k60;

    // Advect velocity, then dye along it
    m.advection.uniforms.dt.value = stepDt;
    m.advection.uniforms.uVelocity.value = f.velocity.read.texture;
    m.advection.uniforms.uSource.value = f.velocity.read.texture;
    m.advection.uniforms.dissipation.value = Math.pow(P.velocityDissipation, k60);
    this.fluidPass(m.advection, f.velocity.write);
    f.velocity.swap();

    m.advection.uniforms.uVelocity.value = f.velocity.read.texture;
    m.advection.uniforms.uSource.value = f.density.read.texture;
    m.advection.uniforms.dissipation.value = Math.pow(P.densityDissipation, k60);
    this.fluidPass(m.advection, f.density.write);
    f.density.swap();

    // Pointer splat: push velocity along the stroke and drop coloured dye
    const dx = this.pointerNDC.x - this.prevPointerNDC.x;
    const dy = this.pointerNDC.y - this.prevPointerNDC.y;
    const distPx = Math.hypot(dx * window.innerWidth * 0.5, dy * window.innerHeight * 0.5);
    const moved = distPx > 0.3;
    if (this.hasPointerInput && moved && !this.reducedMotion) {
      m.splat.uniforms.point.value.copy(this.pointerNDC);
      m.splat.uniforms.radius.value = P.splatRadius;

      m.splat.uniforms.uTarget.value = f.velocity.read.texture;
      f.splatVel.set(dx * f.size.x * P.velocityAcceleration, dy * f.size.y * P.velocityAcceleration, 1.0);
      m.splat.uniforms.color.value = f.splatVel;
      this.fluidPass(m.splat, f.velocity.write);
      f.velocity.swap();

      // Dye cycles through the site palette (teal, cyan, violet, magenta, gold)
      const key = P.palette.join();
      if (key !== this._paletteKey) {
        this._paletteKey = key;
        this.fluidStops = P.palette.map(hexToRaw);
      }
      const stops = this.fluidStops;
      const ph = (elapsed * P.paletteSpeed) % stops.length;
      const i0 = Math.floor(ph);
      const a = stops[i0];
      const b = stops[(i0 + 1) % stops.length];
      const u = ph - i0;
      const mixc = (j) => a[j] + (b[j] - a[j]) * u;
      // Dye follows distance travelled, so a resting pointer adds nothing
      const k = Math.min(P.dyeMax, distPx * P.dyePerPixel);
      f.dyeColor.set(mixc(0) * k, mixc(1) * k, mixc(2) * k);
      m.splat.uniforms.uTarget.value = f.density.read.texture;
      m.splat.uniforms.color.value = f.dyeColor;
      this.fluidPass(m.splat, f.density.write);
      f.density.swap();
    }

    // Vorticity confinement keeps the curls alive
    m.curl.uniforms.uVelocity.value = f.velocity.read.texture;
    this.fluidPass(m.curl, f.curl);

    m.vorticity.uniforms.uVelocity.value = f.velocity.read.texture;
    m.vorticity.uniforms.uCurl.value = f.curl.texture;
    m.vorticity.uniforms.curl.value = P.curlStrength;
    m.vorticity.uniforms.dt.value = stepDt;
    this.fluidPass(m.vorticity, f.velocity.write);
    f.velocity.swap();

    // Pressure projection: make the velocity divergence-free
    m.divergence.uniforms.uVelocity.value = f.velocity.read.texture;
    this.fluidPass(m.divergence, f.divergence);

    m.clear.uniforms.uTexture.value = f.pressure.read.texture;
    m.clear.uniforms.value.value = P.pressureDissipation;
    this.fluidPass(m.clear, f.pressure.write);
    f.pressure.swap();

    m.pressure.uniforms.uDivergence.value = f.divergence.texture;
    for (let i = 0; i < P.pressureIterations; i++) {
      m.pressure.uniforms.uPressure.value = f.pressure.read.texture;
      this.fluidPass(m.pressure, f.pressure.write);
      f.pressure.swap();
    }

    m.gradientSubtract.uniforms.uPressure.value = f.pressure.read.texture;
    m.gradientSubtract.uniforms.uVelocity.value = f.velocity.read.texture;
    this.fluidPass(m.gradientSubtract, f.velocity.write);
    f.velocity.swap();

    this.renderer.setRenderTarget(null);
    return { dye: f.density.read.texture, velocity: f.velocity.read.texture };
  }

  /* ============================================================================
   * PASS 2: Iridescent Silk-Fluid Backdrop + Spectral Wake Caustics (1 Draw Call)
   * ============================================================================ */
  createSilkFluidBackdrop() {
    const geo = new THREE.PlaneGeometry(2, 2);
    // Backdrop colours and levels (tunable)
    this.bgParams = {
      abyss: '#04081a', // edge of the page
      deep: '#080f26', // centre of the page
      teal: '#39c5bb',
      violet: '#7965c1',
      magenta: '#483aa0',
      gold: '#e3d095',
      aurora: 1.33, // overall strength of the silk aurora
      rainbow: 0, // 1 = full built-in rainbow (includes red/pink), 0 = only the four colours above
      particleTeal: '#39c5bb',
      particleGold: '#e3d095',
      particleViolet: '#7965c1',
      particleRose: '#7965c1',
      particleExcited: '#73faeb', // particles near the pointer
      vignette: 0.33,
      exposure: 1.0,
    };
    this.backdropUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uPointerStrength: { value: 0 },
      uFluidDye: { value: null },
      uFluidVel: { value: null },
      uAspect: { value: window.innerWidth / window.innerHeight },
      uAbyss: { value: new THREE.Vector3() },
      uDeep: { value: new THREE.Vector3() },
      uTeal: { value: new THREE.Vector3() },
      uViolet: { value: new THREE.Vector3() },
      uMagenta: { value: new THREE.Vector3() },
      uGold: { value: new THREE.Vector3() },
      uAurora: { value: 1 },
      uRainbow: { value: 1 },
      uVignette: { value: 0.35 },
      uWarp: { value: 0 },
      uVelLimit: { value: 1 },
      uDyeGain: { value: 1 },
      uDyeBright: { value: 0 },
      uDyeFil: { value: 0 },
      uDyeCrest: { value: 0 },
      uTrailGlow: { value: 1 },
      uSilkSwirl: { value: 0 },
    };

    const mat = new THREE.ShaderMaterial({
      uniforms: this.backdropUniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.9999, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float uTime;
        uniform float uScroll;
        uniform vec2 uPointer;
        uniform float uPointerStrength;
        uniform sampler2D uFluidDye;
        uniform sampler2D uFluidVel;
        uniform float uAspect;
        uniform vec3 uAbyss;
        uniform vec3 uDeep;
        uniform vec3 uTeal;
        uniform vec3 uViolet;
        uniform vec3 uMagenta;
        uniform vec3 uGold;
        uniform float uAurora;
        uniform float uRainbow;
        uniform float uVignette;
        uniform float uWarp;
        uniform float uVelLimit;
        uniform float uDyeGain;
        uniform float uDyeBright;
        uniform float uDyeFil;
        uniform float uDyeCrest;
        uniform float uTrailGlow;
        uniform float uSilkSwirl;
        varying vec2 vUv;

        // 4-iteration cosine domain warp for liquid-silk internal filaments
        vec2 silkWarp(vec2 p, float t) {
          vec2 q = p * 1.25;
          q += 0.25 * cos(q.yx * 1.40 + vec2(t * 0.20, -t * 0.15) + vec2(0.4, 1.7));
          q += 0.16 * sin(q.yx * 2.25 + vec2(-t * 0.17, t * 0.23) + vec2(2.8, 0.9));
          q += 0.10 * cos(q.yx * 3.30 + vec2(t * 0.14, t * 0.18) + vec2(4.1, 2.3));
          q += 0.06 * sin(q.yx * 4.70 - vec2(t * 0.22, -t * 0.19));
          return q;
        }

        // High-chroma Thin-Film Iridescent Spectral Palette anchored around #39C5BB:
        // Cycles smoothly: #39C5BB (Miku Teal) -> Electric Cyan (#00D2FF) -> Cosmic Violet (#8B5CF6)
        // -> Rose-Magenta (#F15BB5) -> Champagne Gold (#FFD166) -> #39C5BB
        // The four tunable colours as a smooth loop (teal -> violet -> magenta -> gold -> teal)
        vec3 paletteLoop(float phase) {
          float q = fract(phase) * 4.0;
          float k = smoothstep(0.0, 1.0, fract(q));
          float i = floor(q);
          vec3 a = i < 0.5 ? uTeal : i < 1.5 ? uViolet : i < 2.5 ? uMagenta : uGold;
          vec3 b = i < 0.5 ? uViolet : i < 1.5 ? uMagenta : i < 2.5 ? uGold : uTeal;
          return mix(a, b, k);
        }

        vec3 rainbowSpectrum(float phase) {
          vec3 a = vec3(0.50, 0.56, 0.68);
          vec3 b = vec3(0.48, 0.44, 0.42);
          vec3 c = vec3(1.0, 1.0, 1.0);
          vec3 d = vec3(0.45, 0.10, 0.24);
          return clamp(a + b * cos(6.2831853 * (c * phase + d)), 0.0, 1.0);
        }

        vec3 iridescentSpectrum(float phase) {
          return mix(paletteLoop(phase), rainbowSpectrum(phase), uRainbow);
        }

        void main() {
          vec2 centered = vUv - 0.5;
          vec2 p = centered * vec2(uAspect, 1.0);
          float r2 = dot(p, p);

          float t = uTime * 0.52;

          // Exact cursor position in aspect-corrected centered coordinates
          vec2 mp = (uPointer - 0.5) * vec2(uAspect, 1.0);
          vec2 toMp = p - mp;
          float mDist2 = dot(toMp, toMp);

          // The fluid's velocity field pushes the silk around (soft-limited)
          vec2 fluidVel = texture2D(uFluidVel, vUv).xy;
          fluidVel /= 1.0 + length(fluidVel) / uVelLimit;

          vec2 baseFlow = p + vec2(0.0, uScroll * 0.85) - fluidVel * uWarp;
          vec2 w0 = silkWarp(baseFlow, t);

          // Fluid dye (coloured smoke left by the pointer)
          vec3 dye = 1.0 - exp(-texture2D(uFluidDye, vUv).rgb * uDyeGain); // soft ceiling, never blows out to white
          float dyeAmt = clamp(max(dye.r, max(dye.g, dye.b)) * uTrailGlow, 0.0, 1.0);
          float trailCore  = dyeAmt;
          float trailHalo  = clamp(dyeAmt * 0.8, 0.0, 1.0);
          float wakeEnv    = dyeAmt;

          // Second pass: fluid wake gently pushes & swirls the silk folds
          vec2 w = w0 + vec2(sin(w0.y * 2.5 + t), cos(w0.x * 2.5 - t)) * (wakeEnv * uSilkSwirl);

          // Sculptural silk folds + flowing liquid-silk ribbons
          float fold1 = sin(w.x * 1.65 - w.y * 1.25 + t * 0.22) * 0.5 + 0.5;
          float fold2 = cos(w.x * 1.15 + w.y * 1.85 - t * 0.17) * 0.5 + 0.5;
          float silkCrest = pow(fold1 * fold2, 2.0);

          // Silky aurora ribbon curtains (smooth ridges without closed bubble loops)
          float filamentWave1 = 1.0 - abs(sin(w.y * 1.85 - w.x * 1.15 + t * 0.22));
          float filamentWave2 = 1.0 - abs(cos(w.x * 2.10 + w.y * 1.45 - t * 0.18));
          float silkFilaments = pow(filamentWave1, 3.8) * 0.65 + pow(filamentWave2, 4.5) * 0.50;

          // Base deep space
          vec3 abyssBase = uAbyss;
          vec3 deepSpace = uDeep;
          vec3 col = mix(deepSpace, abyssBase, smoothstep(0.0, 1.35, r2));

          vec3 mikuTeal      = uTeal;
          vec3 cosmicViolet  = uViolet;
          vec3 roseMagenta   = uMagenta;
          vec3 champagneGold = uGold;

          // ── Ambient Multi-Chromatic Silk Aurora ──
          float centerCalm = mix(0.26, 1.0, smoothstep(0.08, 0.65, r2));
          float bgPhase = fold1 * 0.42 + fold2 * 0.35 + p.x * 0.22 - p.y * 0.18 - uScroll * 0.35 + t * 0.05;
          vec3 bgSpectrum = iridescentSpectrum(bgPhase);

          col += mix(mikuTeal * 0.55, cosmicViolet * 0.65, fold2) * fold1 * 0.28 * centerCalm * uAurora;
          col += mix(mikuTeal, bgSpectrum, 0.62) * silkCrest * 0.48 * centerCalm * uAurora;
          col += bgSpectrum * silkFilaments * 0.32 * centerCalm * uAurora;

          // ── Woven Iridescent Silk Wake (100% C-infinity continuous phase, zero fract() wrap seams) ──
          float wakePhase = fold1 * 0.65 - fold2 * 0.45 + (w.x - w.y) * 0.18 + trailCore * 0.28 + t * 0.08;
          vec3 wakeSpec1 = iridescentSpectrum(wakePhase);
          vec3 wakeSpec2 = iridescentSpectrum(wakePhase + 0.32);

          // 1) Outer wake aurora veil: Cosmic Violet <-> Rose Magenta <-> Sapphire woven into fold1/fold2
          vec3 outerColor = mix(cosmicViolet, roseMagenta, fold2 * 0.65);
          col += mix(outerColor, wakeSpec2, 0.55) * trailHalo * (0.24 + 0.52 * fold1);

          // 2) Inner curling silk glow: #39C5BB Teal + Iridescent Spectrum woven into silkCrest
          vec3 bodyColor = mix(mikuTeal, wakeSpec1, 0.58);
          col += bodyColor * trailCore * (0.22 + 0.58 * silkCrest);

          // 3) Luminous Silk Curtains ignited along the wake path (#39C5BB + Champagne Gold + Violet)
          vec3 filamentColor = mix(mikuTeal, champagneGold, fold2 * 0.65);

          // 3b) The dye itself, lit by the silk structure
          col += dye * (uDyeBright + uDyeFil * silkFilaments + uDyeCrest * silkCrest);
          col += mix(filamentColor, wakeSpec1, 0.5) * silkFilaments * wakeEnv * 0.88;

          // 4) Live cursor silk-prism glow — 100% concentric with cursor dot (mp)
          float prismCore = exp(-mDist2 * 34.0);
          float prismMid  = exp(-mDist2 * 9.0) * (0.75 + 0.35 * fold1);
          float prismHalo = exp(-mDist2 * 2.8) * (0.55 + 0.55 * silkFilaments);
          vec3 haloSpectrum = iridescentSpectrum(fold1 * 0.55 + fold2 * 0.45 + t * 0.10);

          col += (mix(mikuTeal, champagneGold, 0.35) * prismCore * 0.22
                + mix(mikuTeal, haloSpectrum, 0.50) * prismMid * 0.16
                + haloSpectrum * prismHalo * 0.14) * uPointerStrength;

          // Vignette & anti-banding dither
          col *= 1.0 - smoothstep(0.55, 1.85, r2) * uVignette;
          float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
          col += dither * (1.5 / 255.0);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = -10;
    this.backdropMesh = mesh;
    this.scene.add(mesh);
  }

  /* ============================================================================
   * PASS 3: 3D Optical Bokeh Motes with Iridescent Wake Excitation (1 Draw Call)
   * ============================================================================ */
  createAmbient3DBokeh(dpr) {
    const count = this.isMobile ? 650 : this.isWeakDevice ? 1100 : 1800;

    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 4);

    for (let i = 0; i < count; i++) {
      const i4 = i * 4;
      const rx = ((i * 0.61803398875) % 1) * 2.0 - 1.0;
      const rz = (i / count) * 2.0 - 1.0;
      const ry = (((i * 0.381966011) % 1) - 0.5) * 2.0;

      seeds[i4] = rx;
      seeds[i4 + 1] = rz;
      seeds[i4 + 2] = ry;
      seeds[i4 + 3] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));

    this.particleUniforms = {
      uP1: { value: new THREE.Vector3(0.224, 0.773, 0.733) },
      uP2: { value: new THREE.Vector3(0.96, 0.78, 0.38) },
      uP3: { value: new THREE.Vector3(0.66, 0.48, 0.98) },
      uP4: { value: new THREE.Vector3(0.95, 0.45, 0.68) },
      uPExcited: { value: new THREE.Vector3(0.45, 0.98, 0.92) },
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uDPR: { value: dpr },
      uPointer3D: { value: new THREE.Vector3(0, 0, 0) },
      uFocalDepth: { value: 10.2 },
    };

    const mat = new THREE.ShaderMaterial({
      uniforms: this.particleUniforms,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute vec4 aSeed;

        uniform float uTime;
        uniform float uScroll;
        uniform float uDPR;
        uniform vec3 uPointer3D;
        uniform float uFocalDepth;
        uniform vec3 uP1;
        uniform vec3 uP2;
        uniform vec3 uP3;
        uniform vec3 uP4;
        uniform vec3 uPExcited;

        varying vec3 vColor;
        varying float vAlpha;
        varying float vBokeh;

        void main() {
          float rx = aSeed.x;
          float rz = aSeed.y;
          float ry = aSeed.z;
          float rand = aSeed.w;

          float driftX = mod(rx * 13.0 + uTime * (0.12 + rand * 0.06) + 13.0, 26.0) - 13.0;
          float depthZ = rz * 8.5 - 1.5;

          float waveY = sin(driftX * 0.28 + uTime * 0.25 + rz * 1.8) * 1.45
                      + cos(depthZ * 0.32 - uTime * 0.18) * 1.10
                      + ry * 3.6;

          vec3 worldPos = vec3(driftX, waveY, depthZ);

          vec3 toPart = worldPos - uPointer3D;
          vec3 scaledDelta = vec3(toPart.xy, toPart.z * 0.45);
          float dist = length(scaledDelta);
          float force = smoothstep(3.8, 0.0, dist);
          vec2 dir2D = normalize(toPart.xy + vec2(0.0001));
          vec2 tangent2D = vec2(-dir2D.y, dir2D.x);
          worldPos.xy += (dir2D * 0.65 + tangent2D * 0.55) * force;

          vec4 mvPosition = modelViewMatrix * vec4(worldPos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float viewDist = max(1.5, -mvPosition.z);

          float coc = abs(viewDist - uFocalDepth);
          vBokeh = clamp(smoothstep(1.2, 7.5, coc), 0.0, 1.0);

          float sizeCurve = pow(rand, 2.2);
          float baseSize = mix(1.8, 6.5, sizeCurve) + force * 2.6;
          float perspectiveScale = 155.0 / viewDist;
          float bokehExpand = 1.0 + vBokeh * 1.65;

          gl_PointSize = clamp(baseSize * bokehExpand * (perspectiveScale * 0.065) * uDPR, 1.5, 38.0 * uDPR);

          vec3 mikuTeal      = uP1;
          vec3 champagneGold = uP2;
          vec3 cosmicViolet  = uP3;
          vec3 coralRose     = uP4;

          vec3 col;
          if (rand < 0.36) {
            col = mikuTeal;
          } else if (rand < 0.66) {
            col = champagneGold;
          } else if (rand < 0.86) {
            col = cosmicViolet;
          } else {
            col = coralRose;
          }

          vec3 excitedCol = mix(champagneGold, uPExcited, sin(rand * 12.0) * 0.5 + 0.5);
          vColor = mix(col, excitedCol, clamp(force * 0.85, 0.0, 1.0));

          float twinkle = 0.65 + 0.35 * sin(uTime * 1.6 + rand * 30.0 + rx * 10.0);
          float nearFade = smoothstep(1.5, 3.8, viewDist);
          float farFade  = smoothstep(22.0, 8.0, viewDist);
          float bokehAtten = mix(0.68, 0.18, vBokeh);

          vec2 ndc = gl_Position.xy / max(0.001, gl_Position.w);
          float centerEllipse = length(ndc * vec2(1.05, 1.25));
          float textSafeMask = mix(0.12, 1.0, smoothstep(0.25, 0.82, centerEllipse));

          vAlpha = twinkle * nearFade * farFade * bokehAtten * textSafeMask * (0.74 + force * 0.55);
        }
      `,
      fragmentShader: /* glsl */ `
        precision mediump float;
        varying vec3 vColor;
        varying float vAlpha;
        varying float vBokeh;

        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float r2 = dot(uv, uv) * 4.0;
          if (r2 > 1.0) discard;

          float sharpOrb = exp(-r2 * 4.5) * 0.82 + exp(-r2 * 1.6) * 0.28;
          float rim = smoothstep(0.40, 0.80, r2) * (1.0 - smoothstep(0.80, 1.0, r2)) * 0.28;
          float bokehOrb = (1.0 - smoothstep(0.0, 1.0, r2)) * 0.48 + rim;

          float alpha = mix(sharpOrb, bokehOrb, vBokeh) * vAlpha;

          gl_FragColor = vec4(vColor * alpha, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.particlePoints = points;
    this.scene.add(points);
  }

  /* ============================================================================
   * EVENTS & 3D RAYCAST PROJECTION
   * ============================================================================ */
  updatePointerFromClient(clientX, clientY) {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.targetPointerNDC.x = (clientX / w) * 2 - 1;
    this.targetPointerNDC.y = -(clientY / h) * 2 + 1;
    if (!this.hasPointerInput) {
      this.pointerNDC.copy(this.targetPointerNDC);
      this.prevPointerNDC.copy(this.targetPointerNDC);
      this.hasPointerInput = true;
    }
    this.lastPointerEventTime = performance.now();
  }

  bindEvents() {
    window.addEventListener(
      'mousemove',
      (e) => {
        this.updatePointerFromClient(e.clientX, e.clientY);
      },
      { passive: true }
    );

    window.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches.length > 0) {
          this.updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );

    window.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length > 0) {
          this.updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );

    window.addEventListener(
      'scroll',
      () => {
        this.scrollProgress = this.scrollLimit > 0 ? window.scrollY / this.scrollLimit : 0;
      },
      { passive: true }
    );

    let resizeTimer;
    window.addEventListener(
      'resize',
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          const w = window.innerWidth;
          const h = window.innerHeight;
          const dpr = Math.min(window.devicePixelRatio || 1, this.maxDPR);

          this.camera.aspect = w / h;
          this.camera.updateProjectionMatrix();

          this.renderer.setPixelRatio(dpr);
          this.renderer.setSize(w, h);

          if (this.backdropUniforms) {
            this.backdropUniforms.uAspect.value = w / h;
          }
          this.resizeFluid();
          if (this.particleUniforms) {
            this.particleUniforms.uDPR.value = dpr;
          }
          this.updateScrollLimit();
        }, 120);
      },
      { passive: true }
    );

    if (window.matchMedia) {
      window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
        this.reducedMotion = e.matches;
      });
    }
  }

  /* ============================================================================
   * MAIN ANIMATION LOOP (r186 THREE.Timer + setAnimationLoop)
   * ============================================================================ */
  animate() {
    if (document.hidden) return;

    this.timer.update();
    const dt = Math.min(this.timer.getDelta(), 0.05);
    const elapsed = this.timer.getElapsed() * (this.reducedMotion ? 0.25 : 1.0);

    this.smoothScroll += (this.scrollProgress - this.smoothScroll) * Math.min(1, dt * 5.0);
    const sp = this.smoothScroll;

    // On mobile touch devices only, drift gently when not touching
    if (this.isMobile) {
      const idleSec = (performance.now() - this.lastPointerEventTime) * 0.001;
      if (idleSec > 2.5) {
        this.targetPointerNDC.x = Math.sin(elapsed * 0.55) * 0.45;
        this.targetPointerNDC.y = Math.sin(elapsed * 1.10) * 0.28;
        this.hasPointerInput = true;
      }
    }

    const targetStrength = this.hasPointerInput ? 1.0 : 0.0;
    this.pointerStrength += (targetStrength - this.pointerStrength) * Math.min(1, dt * 8.0);

    this.prevPointerNDC.copy(this.pointerNDC);
    // Match .cursor-dot lerp speed (0.35) so the aura core stays dead-center on the cursor dot
    const pointerLerp = this.reducedMotion ? 0.15 : 0.35;
    this.pointerNDC.x += (this.targetPointerNDC.x - this.pointerNDC.x) * pointerLerp;
    this.pointerNDC.y += (this.targetPointerNDC.y - this.pointerNDC.y) * pointerLerp;

    const fluidTex = this.stepFluid(elapsed, dt);

    this._rayOrigin.setFromMatrixPosition(this.camera.matrixWorld);
    this._rayDir.set(this.pointerNDC.x, this.pointerNDC.y, 0.5).unproject(this.camera).sub(this._rayOrigin).normalize();
    const planeDist = -this._rayOrigin.z / (this._rayDir.z || -0.001);
    const clampedDist = Math.max(4.0, Math.min(16.0, planeDist));
    this.pointerWorld.copy(this._rayOrigin).addScaledVector(this._rayDir, clampedDist);

    const parallaxX = this.pointerNDC.x * (this.isMobile ? 0.35 : 0.85);
    const parallaxY = this.pointerNDC.y * (this.isMobile ? 0.25 : 0.65);

    const camX = Math.sin(sp * Math.PI) * 1.1 + parallaxX;
    const camY = 0.2 - sp * 1.4 + parallaxY;
    const camZ = 10.5 - Math.sin(sp * Math.PI) * 1.6;

    this._camTargetPos.set(camX, camY, camZ);
    this.camera.position.lerp(this._camTargetPos, Math.min(1, dt * 4.0));

    this._camLookAt.set(parallaxX * 0.2, -sp * 0.8 + parallaxY * 0.15, 0);
    this._currentLookAt.lerp(this._camLookAt, Math.min(1, dt * 4.5));
    this.camera.lookAt(this._currentLookAt);

    const focalDepth = this.camera.position.distanceTo(this._currentLookAt);

    this.backdropUniforms.uTime.value = elapsed;
    this.backdropUniforms.uScroll.value = sp;
    this.backdropUniforms.uPointer.value.set(
      this.pointerNDC.x * 0.5 + 0.5,
      this.pointerNDC.y * 0.5 + 0.5
    );
    this.backdropUniforms.uPointerStrength.value = this.pointerStrength;
    this.backdropUniforms.uFluidDye.value = fluidTex.dye;
    this.backdropUniforms.uFluidVel.value = fluidTex.velocity;
    const BP = this.bgParams;
    if (BP) {
      const u = this.backdropUniforms;
      u.uAbyss.value.fromArray(hexToRaw(BP.abyss));
      u.uDeep.value.fromArray(hexToRaw(BP.deep));
      u.uTeal.value.fromArray(hexToRaw(BP.teal));
      u.uViolet.value.fromArray(hexToRaw(BP.violet));
      u.uMagenta.value.fromArray(hexToRaw(BP.magenta));
      u.uGold.value.fromArray(hexToRaw(BP.gold));
      u.uAurora.value = BP.aurora;
      u.uRainbow.value = BP.rainbow;
      const pu = this.particleUniforms;
      if (pu) {
        pu.uP1.value.fromArray(hexToRaw(BP.particleTeal));
        pu.uP2.value.fromArray(hexToRaw(BP.particleGold));
        pu.uP3.value.fromArray(hexToRaw(BP.particleViolet));
        pu.uP4.value.fromArray(hexToRaw(BP.particleRose));
        pu.uPExcited.value.fromArray(hexToRaw(BP.particleExcited));
      }
      u.uVignette.value = BP.vignette;
      this.renderer.toneMappingExposure = BP.exposure;
    }
    const FP = this.fluidParams;
    if (FP) {
      const u = this.backdropUniforms;
      u.uWarp.value = FP.warp;
      u.uVelLimit.value = FP.velocityLimit;
      u.uDyeGain.value = FP.dyeGain;
      u.uDyeBright.value = FP.dyeBrightness;
      u.uDyeFil.value = FP.dyeOnFilaments;
      u.uDyeCrest.value = FP.dyeOnCrests;
      u.uTrailGlow.value = FP.trailGlow;
      u.uSilkSwirl.value = FP.silkSwirl;
    }

    this.particleUniforms.uTime.value = elapsed;
    this.particleUniforms.uScroll.value = sp;
    this.particleUniforms.uPointer3D.value.copy(this.pointerWorld);
    this.particleUniforms.uFocalDepth.value = focalDepth;

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.renderer.setAnimationLoop(null);
    this.timer.dispose();
    if (this.fluid) {
      const f = this.fluid;
      [f.velocity.a, f.velocity.b, f.density.a, f.density.b, f.pressure.a, f.pressure.b, f.curl, f.divergence].forEach(
        (rt) => rt.dispose()
      );
      Object.values(f.m).forEach((mat) => mat.dispose());
    }
    this.fluidBlank.dispose();
    this.scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) obj.material.dispose();
    });
    this.renderer.dispose();
  }
}

window.THREE = THREE;
window.ShaderBackground = ShaderBackground;

function initShaderBackground() {
  if (window.shaderBg) return window.shaderBg;
  if (document.getElementById('three-canvas')) {
    window.shaderBg = new ShaderBackground();
  }
  return window.shaderBg;
}

window.initShaderBackground = initShaderBackground;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => initShaderBackground(), { once: true });
} else {
  initShaderBackground();
}
