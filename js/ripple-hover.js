/**
 * Ripple Hover: water-surface ripples on project card images (desktop only).
 *
 * The pointer touches a still surface; rings travel outward from the touch
 * point, spread, fade and the surface returns to rest. A WebGL canvas is laid
 * over the image only while ripples are alive; at rest the plain <img>/<video>
 * is what the visitor sees and nothing renders.
 *
 * Skipped entirely on touch devices, narrow screens, reduced motion, or when
 * WebGL is unavailable. Weak devices get a lower render resolution and fewer
 * simultaneous ripples.
 */
(function () {
  'use strict';

  const mq = (q) => Boolean(window.matchMedia && window.matchMedia(q).matches);
  const isMobile =
    window.innerWidth < 769 ||
    /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    mq('(hover: none)');
  if (isMobile || mq('(prefers-reduced-motion: reduce)')) return;

  const isWeak =
    (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4) ||
    (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4);

  // Defaults; window.__RIPPLE_CONFIG (test harness only) may override.
  const CFG = Object.assign(
    {
      model: 'analytic', // 'analytic' | 'sim'
      trigger: 'move', // 'enter' | 'move' | 'swipe'
      strength: 1, // displacement multiplier
      specular: true, // faint highlight on wave crests
      tilt: false, // the old 3D tilt of the image box
      moveSpacing: 70, // px of pointer travel between ripples ('move')
      swipeSpeed: 900, // px/s needed to trigger ('swipe')
    },
    window.__RIPPLE_CONFIG || {}
  );

  // Wave shape, in CSS pixels and seconds.
  const WAVE = {
    speed: 150, // ring travel speed
    wavelength: 26,
    width0: 18, // packet half-width at birth
    widthGrow: 34, // packet widening per second (dispersion look)
    decay: 1.7, // amplitude e-folding rate per second
    spread: 70, // radial falloff distance
    life: 3.2, // seconds until a ripple is dropped
    refract: 26, // px of image shift per unit slope
  };
  const MAX_DROPS = isWeak ? 6 : 16;
  const DPR = Math.min(window.devicePixelRatio || 1, isWeak ? 1 : 1.5);

  const VERT = `
attribute vec2 aPos;
varying vec2 vPx;
uniform vec2 uRes;
void main() {
  vPx = (aPos * 0.5 + 0.5) * uRes;
  vPx.y = uRes.y - vPx.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

  const FRAG_ANALYTIC = `
precision highp float;
varying vec2 vPx;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uOff;
uniform vec2 uSize;
uniform vec4 uDrops[${MAX_DROPS}];
uniform float uStrength;
uniform float uSpec;
const float SPEED = ${WAVE.speed.toFixed(1)};
const float K = ${(2 * Math.PI / WAVE.wavelength).toFixed(5)};
const float W0 = ${WAVE.width0.toFixed(1)};
const float WG = ${WAVE.widthGrow.toFixed(1)};
const float DECAY = ${WAVE.decay.toFixed(2)};
const float R0 = ${WAVE.spread.toFixed(1)};
float height(vec2 p) {
  float h = 0.0;
  for (int i = 0; i < ${MAX_DROPS}; i++) {
    vec4 d = uDrops[i];
    if (d.w <= 0.0) continue;
    float age = d.z;
    float r = distance(p, d.xy);
    float x = r - SPEED * age;
    float w = W0 + WG * age;
    float env = exp(-(x * x) / (w * w));
    float grow = smoothstep(0.0, 0.12, age);
    h += d.w * grow * exp(-age * DECAY) * env * cos(K * x) / (1.0 + r / R0);
  }
  return h;
}
void main() {
  vec2 p = vPx;
  float e = 1.0;
  vec2 g = vec2(height(p + vec2(e, 0.0)) - height(p - vec2(e, 0.0)),
                height(p + vec2(0.0, e)) - height(p - vec2(0.0, e))) / (2.0 * e);
  vec2 q = p - g * ${WAVE.refract.toFixed(1)} * uStrength;
  vec2 uv = clamp((q - uOff) / uSize, 0.0, 1.0);
  vec3 col = texture2D(uTex, uv).rgb;
  float hl = max(dot(g, normalize(vec2(-0.6, -0.8))), 0.0);
  col += uSpec * vec3(1.0, 0.96, 0.88) * pow(min(hl * 3.0, 1.0), 2.0) * 0.22 * uStrength;
  gl_FragColor = vec4(col, 1.0);
}`;

  // Height-field simulation (model 'sim'): state texture R = h(t), G = h(t-1).
  const FRAG_SIM_STEP = `
precision highp float;
varying vec2 vPx;
uniform sampler2D uState;
uniform vec2 uGrid;
uniform vec4 uNew[4];
uniform float uDamp;
void main() {
  vec2 uv = vPx / uGrid;
  vec2 t = 1.0 / uGrid;
  vec4 s = texture2D(uState, uv);
  float n = texture2D(uState, uv + vec2(t.x, 0.0)).r + texture2D(uState, uv - vec2(t.x, 0.0)).r +
            texture2D(uState, uv + vec2(0.0, t.y)).r + texture2D(uState, uv - vec2(0.0, t.y)).r;
  float next = (n * 0.5 - s.g) * uDamp;
  for (int i = 0; i < 4; i++) {
    vec4 d = uNew[i];
    if (d.w <= 0.0) continue;
    float r = distance(vPx, d.xy);
    next += d.w * exp(-(r * r) / (d.z * d.z));
  }
  gl_FragColor = vec4(next, s.r, 0.0, 1.0);
}`;

  const FRAG_SIM_DRAW = `
precision highp float;
varying vec2 vPx;
uniform sampler2D uTex;
uniform sampler2D uState;
uniform vec2 uRes;
uniform vec2 uGrid;
uniform vec2 uOff;
uniform vec2 uSize;
uniform float uStrength;
uniform float uSpec;
void main() {
  vec2 suv = vPx / uRes;
  vec2 t = 1.0 / uGrid;
  float cell = uRes.x / uGrid.x;
  vec2 g = vec2(texture2D(uState, suv + vec2(t.x, 0.0)).r - texture2D(uState, suv - vec2(t.x, 0.0)).r,
                texture2D(uState, suv + vec2(0.0, t.y)).r - texture2D(uState, suv - vec2(0.0, t.y)).r) / (2.0 * cell);
  vec2 q = vPx - g * ${WAVE.refract.toFixed(1)} * uStrength;
  vec2 uv = clamp((q - uOff) / uSize, 0.0, 1.0);
  vec3 col = texture2D(uTex, uv).rgb;
  float hl = max(dot(g, normalize(vec2(-0.6, -0.8))), 0.0);
  col += uSpec * vec3(1.0, 0.96, 0.88) * pow(min(hl * 3.0, 1.0), 2.0) * 0.22 * uStrength;
  gl_FragColor = vec4(col, 1.0);
}`;

  function compile(gl, vs, fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, src]) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    });
    gl.bindAttribLocation(p, 0, 'aPos');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const name = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, '');
      u[name] = gl.getUniformLocation(p, name);
    }
    return { p, u };
  }

  function makeTex(gl, filter) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }

  class Surface {
    constructor(box) {
      this.box = box;
      this.media = box.querySelector('img, video');
      this.drops = [];
      this.alive = false;
      this.gl = null;
      this.lastPt = null;
      this.travel = 0;
      this.lastDropAt = -1e9;
      this.tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    }

    ensureGL() {
      if (this.gl || this.failed) return Boolean(this.gl);
      try {
        const c = document.createElement('canvas');
        c.className = 'ripple-canvas';
        c.setAttribute('aria-hidden', 'true');
        const gl =
          (CFG.model === 'sim' && c.getContext('webgl2', { alpha: false, antialias: false })) ||
          c.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false });
        if (!gl) throw new Error('no webgl');
        this.canvas = c;
        this.gl = gl;
        this.isGL2 = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        this.tex = makeTex(gl, gl.LINEAR);
        if (CFG.model === 'sim') {
          if (!this.isGL2 || !gl.getExtension('EXT_color_buffer_float')) throw new Error('no float targets');
          this.step = compile(gl, VERT, FRAG_SIM_STEP);
          this.draw = compile(gl, VERT, FRAG_SIM_DRAW);
          this.state = [0, 1].map(() => {
            const t = makeTex(gl, gl.LINEAR);
            const fb = gl.createFramebuffer();
            return { t, fb };
          });
          this.cur = 0;
        } else {
          this.draw = compile(gl, VERT, FRAG_ANALYTIC);
        }
        this.media.insertAdjacentElement('afterend', c);
        this.texReady = false;
      } catch (err) {
        this.failed = true;
        this.gl = null;
        if (this.canvas) this.canvas.remove();
        return false;
      }
      return true;
    }

    resize() {
      const w = this.box.clientWidth;
      const h = this.box.clientHeight;
      if (w === this.w && h === this.h) return;
      this.w = w;
      this.h = h;
      const gl = this.gl;
      this.canvas.width = Math.max(1, Math.round(w * DPR));
      this.canvas.height = Math.max(1, Math.round(h * DPR));
      if (CFG.model === 'sim') {
        this.grid = [Math.max(8, Math.round(w / 3)), Math.max(8, Math.round(h / 3))];
        this.state.forEach((s) => {
          gl.bindTexture(gl.TEXTURE_2D, s.t);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, this.grid[0], this.grid[1], 0, gl.RGBA, gl.HALF_FLOAT, null);
          gl.bindFramebuffer(gl.FRAMEBUFFER, s.fb);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, s.t, 0);
          gl.clearColor(0, 0, 0, 1);
          gl.clear(gl.COLOR_BUFFER_BIT);
        });
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
    }

    uploadMedia() {
      const m = this.media;
      const isVideo = m.tagName === 'VIDEO';
      if (isVideo ? m.readyState < 2 : !(m.complete && m.naturalWidth)) return false;
      if (this.texReady && !isVideo) return true;
      const gl = this.gl;
      gl.bindTexture(gl.TEXTURE_2D, this.tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m);
      this.mw = isVideo ? m.videoWidth : m.naturalWidth;
      this.mh = isVideo ? m.videoHeight : m.naturalHeight;
      this.texReady = true;
      return true;
    }

    addDrop(x, y, amp, now) {
      if (!this.ensureGL()) return;
      this.drops.push({ x, y, t0: now, amp, fresh: true });
      if (this.drops.length > MAX_DROPS) this.drops.shift();
      this.lastDropAt = now;
      this.wake();
    }

    wake() {
      if (!this.alive) {
        this.alive = true;
        this.canvas.style.visibility = 'visible';
        startLoop();
      }
    }

    sleep() {
      this.alive = false;
      this.drops = [];
      if (this.canvas) this.canvas.style.visibility = 'hidden';
      if (CFG.model === 'sim' && this.gl && this.state) {
        const gl = this.gl;
        this.state.forEach((s) => {
          gl.bindFramebuffer(gl.FRAMEBUFFER, s.fb);
          gl.clear(gl.COLOR_BUFFER_BIT);
        });
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
    }

    frame(now) {
      this.drops = this.drops.filter((d) => (now - d.t0) / 1000 < WAVE.life);
      const simQuiet = CFG.model === 'sim' && (now - this.lastDropAt) / 1000 > WAVE.life;
      if ((CFG.model !== 'sim' && !this.drops.length) || (CFG.model === 'sim' && simQuiet)) {
        this.sleep();
        return false;
      }
      this.resize();
      if (!this.uploadMedia()) return true;
      // Follow the image's own CSS transform (hover zoom) so the layers line up.
      const tf = getComputedStyle(this.media).transform;
      if (tf !== this.lastTf) {
        this.canvas.style.transform = tf === 'none' ? '' : tf;
        this.lastTf = tf;
      }
      const s = Math.max(this.w / this.mw, this.h / this.mh);
      const dw = this.mw * s;
      const dh = this.mh * s;
      const off = [(this.w - dw) / 2, (this.h - dh) / 2];
      const gl = this.gl;
      if (CFG.model === 'sim') this.simStep(now);
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.useProgram(this.draw.p);
      const u = this.draw.u;
      gl.uniform2f(u.uRes, this.w, this.h);
      gl.uniform2f(u.uOff, off[0], off[1]);
      gl.uniform2f(u.uSize, dw, dh);
      gl.uniform1f(u.uStrength, CFG.strength);
      gl.uniform1f(u.uSpec, CFG.specular ? 1 : 0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.tex);
      gl.uniform1i(u.uTex, 0);
      if (CFG.model === 'sim') {
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, this.state[this.cur].t);
        gl.uniform1i(u.uState, 1);
        gl.uniform2f(u.uGrid, this.grid[0], this.grid[1]);
      } else {
        const arr = new Float32Array(MAX_DROPS * 4);
        this.drops.forEach((d, i) => {
          arr.set([d.x, d.y, (now - d.t0) / 1000, d.amp], i * 4);
        });
        gl.uniform4fv(u.uDrops, arr);
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return true;
    }

    simStep(now) {
      const gl = this.gl;
      const st = this.step;
      const scale = this.grid[0] / this.w;
      const fresh = this.drops.filter((d) => d.fresh).slice(-4);
      const arr = new Float32Array(16);
      fresh.forEach((d, i) => {
        arr.set([d.x * scale, d.y * scale, 2.2, d.amp * 0.9], i * 4);
        d.fresh = false;
      });
      gl.viewport(0, 0, this.grid[0], this.grid[1]);
      gl.useProgram(st.p);
      gl.uniform2f(st.u.uGrid, this.grid[0], this.grid[1]);
      gl.uniform1f(st.u.uDamp, 0.982);
      for (let k = 0; k < 2; k++) {
        gl.uniform4fv(st.u.uNew, k === 0 ? arr : new Float32Array(16));
        const src = this.state[this.cur];
        const dst = this.state[1 - this.cur];
        gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, src.t);
        gl.uniform1i(st.u.uState, 1);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        this.cur = 1 - this.cur;
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    updateTilt() {
      if (!CFG.tilt) return false;
      const t = this.tilt;
      t.x += (t.tx - t.x) * 0.06;
      t.y += (t.ty - t.y) * 0.06;
      const moving = Math.abs(t.x) > 0.02 || Math.abs(t.y) > 0.02 || t.tx || t.ty;
      this.box.style.transform = moving
        ? `perspective(800px) rotateX(${t.x.toFixed(2)}deg) rotateY(${t.y.toFixed(2)}deg)`
        : '';
      return moving;
    }
  }

  const surfaces = [];
  let raf = null;

  function loop(now) {
    raf = null;
    if (document.hidden) return;
    let busy = false;
    surfaces.forEach((s) => {
      if (s.alive && s.frame(now)) busy = true;
      if (s.updateTilt()) busy = true;
    });
    if (busy) raf = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (!raf) raf = requestAnimationFrame(loop);
  }

  function bind(s) {
    const box = s.box;
    const local = (e) => {
      const r = box.getBoundingClientRect();
      // Undo the box's own scale if any (tilt keeps size, GSAP may scale the card).
      const kx = box.clientWidth / r.width || 1;
      const ky = box.clientHeight / r.height || 1;
      return { x: (e.clientX - r.left) * kx, y: (e.clientY - r.top) * ky, t: performance.now() };
    };
    box.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      const p = local(e);
      s.lastPt = p;
      s.travel = 0;
      if (CFG.trigger === 'enter' || CFG.trigger === 'move') s.addDrop(p.x, p.y, 1, p.t);
    });
    box.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const p = local(e);
      const prev = s.lastPt || p;
      const dist = Math.hypot(p.x - prev.x, p.y - prev.y);
      const dt = Math.max(p.t - prev.t, 1);
      const speed = (dist / dt) * 1000;
      s.lastPt = p;
      if (CFG.tilt) {
        s.tilt.tx = -(p.y / box.clientHeight - 0.5) * 2.5;
        s.tilt.ty = (p.x / box.clientWidth - 0.5) * 2.5;
        startLoop();
      }
      if (CFG.trigger === 'move') {
        s.travel += dist;
        if (s.travel >= CFG.moveSpacing) {
          s.travel = 0;
          s.addDrop(p.x, p.y, Math.min(0.45 + speed / 1600, 1), p.t);
        }
      } else if (CFG.trigger === 'swipe') {
        if (speed > CFG.swipeSpeed && p.t - s.lastDropAt > 160) s.addDrop(p.x, p.y, 1, p.t);
      }
    });
    box.addEventListener('pointerleave', () => {
      s.lastPt = null;
      s.tilt.tx = 0;
      s.tilt.ty = 0;
      if (CFG.tilt) startLoop();
    });
  }

  function init() {
    document.querySelectorAll('.project-card .project-card-image').forEach((box) => {
      const s = new Surface(box);
      if (!s.media) return;
      surfaces.push(s);
      bind(s);
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && surfaces.some((s) => s.alive)) startLoop();
    });
    if (window.__RIPPLE_CONFIG) window.__ripple = { surfaces, CFG, WAVE };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
