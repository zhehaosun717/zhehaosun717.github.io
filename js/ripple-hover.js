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
      strength: 1, // displacement multiplier
      specular: true, // faint highlight on wave crests
      tilt: false, // the old 3D tilt of the image box
      moveSpacing: 110, // px of pointer travel between ripples
    },
    window.__RIPPLE_CONFIG || {}
  );

  // Wave shape, in CSS pixels and seconds.
  const WAVE = Object.assign(
    {
      speed: 170, // ring travel speed
      wavelength: 44,
      width0: 26, // packet half-width at birth
      widthGrow: 40, // packet widening per second (dispersion look)
      decay: 2.2, // amplitude e-folding rate per second
      spread: 110, // radial falloff distance
      life: 2.4, // seconds until a ripple is dropped
      refract: 20, // px of image shift per unit slope
    },
    CFG.wave || {}
  );
  const MAX_DROPS = isWeak ? 6 : 16;
  const dprNow = () => Math.min(window.devicePixelRatio || 1, isWeak ? 1 : 1.5);
  // The img is drawn at CSS scale 1.1 (1.06 on hover) and the canvas copies that
  // transform, so render the canvas at the largest scale: it is then only ever
  // shrunk slightly by CSS, never stretched, and stays as sharp as the img.
  const MEDIA_SCALE = 1.1;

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
      this.tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    }

    ensureGL() {
      if (this.gl || this.failed) return Boolean(this.gl);
      try {
        const c = document.createElement('canvas');
        c.className = 'ripple-canvas';
        c.setAttribute('aria-hidden', 'true');
        const gl = c.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false });
        if (!gl) throw new Error('no webgl');
        this.canvas = c;
        this.gl = gl;
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        this.tex = makeTex(gl, gl.LINEAR);
        this.draw = compile(gl, VERT, FRAG_ANALYTIC);
        this.media.insertAdjacentElement('afterend', c);
        this.texReady = false;
        // If the GPU drops the context, fall back to the plain image for good.
        c.addEventListener('webglcontextlost', () => {
          this.failed = true;
          this.alive = false;
          this.gl = null;
          c.remove();
        });
        // Video: upload a texture only when the decoder has a new frame.
        const m = this.media;
        if (m.tagName === 'VIDEO' && 'requestVideoFrameCallback' in m) {
          this.frameCb = () => {
            this.newFrame = true;
            m.requestVideoFrameCallback(this.frameCb);
          };
          m.requestVideoFrameCallback(this.frameCb);
        }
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
      const dpr = dprNow() * MEDIA_SCALE;
      if (w === this.w && h === this.h && dpr === this.dpr) return;
      this.w = w;
      this.h = h;
      this.dpr = dpr;
      this.canvas.width = Math.max(1, Math.round(w * dpr));
      this.canvas.height = Math.max(1, Math.round(h * dpr));
    }

    uploadMedia() {
      const m = this.media;
      const isVideo = m.tagName === 'VIDEO';
      if (isVideo ? m.readyState < 2 : !(m.complete && m.naturalWidth)) return false;
      const mw = isVideo ? m.videoWidth : m.naturalWidth;
      const mh = isVideo ? m.videoHeight : m.naturalHeight;
      // Pre-scale the media to the exact pixel size it covers on the canvas, with the
      // browser's high-quality resampler, so the resting canvas matches the img and
      // showing or hiding the canvas causes no visible change in sharpness.
      const s = Math.max(this.w / mw, this.h / mh);
      const pw = Math.max(1, Math.round(mw * s * this.dpr));
      const ph = Math.max(1, Math.round(mh * s * this.dpr));
      const key = m.currentSrc + '|' + pw + 'x' + ph;
      if (key !== this.texKey) this.texReady = false;
      if (this.texReady && (!isVideo || (this.frameCb && !this.newFrame))) return true;
      if (!isVideo) return this.uploadImage(m, key, pw, ph, mw, mh);
      this.texKey = key;
      this.newFrame = false;
      if (!this.pre) {
        this.pre = document.createElement('canvas');
        this.preCtx = this.pre.getContext('2d');
      }
      if (this.pre.width !== pw || this.pre.height !== ph) {
        this.pre.width = pw;
        this.pre.height = ph;
      }
      const c = this.preCtx;
      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = 'high';
      c.drawImage(m, 0, 0, pw, ph);
      const gl = this.gl;
      gl.bindTexture(gl.TEXTURE_2D, this.tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.pre);
      this.mw = mw;
      this.mh = mh;
      this.texReady = true;
      return true;
    }

    // Images: resize off the main thread, then upload. Until the bitmap is ready
    // the canvas stays hidden and the plain img shows; prewarm makes it ready early.
    uploadImage(m, key, pw, ph, mw, mh) {
      if (this.pending === key) return false;
      if (this.bitmap && this.bitmapKey === key) {
        const gl = this.gl;
        gl.bindTexture(gl.TEXTURE_2D, this.tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.bitmap);
        this.bitmap.close();
        this.bitmap = null;
        this.texKey = key;
        this.mw = mw;
        this.mh = mh;
        this.texReady = true;
        return true;
      }
      this.pending = key;
      // Decoding from a Blob runs off the main thread; createImageBitmap(img) with a
      // resize blocks it for ~50 ms. The fetch is served from the HTTP cache.
      const opts = { resizeWidth: pw, resizeHeight: ph, resizeQuality: 'high' };
      fetch(m.currentSrc)
        .then((r) => (r.ok ? r.blob() : Promise.reject()))
        .then((blob) => createImageBitmap(blob, opts))
        .catch(() => createImageBitmap(m, opts))
        .then((b) => {
          if (this.bitmap) this.bitmap.close();
          this.bitmap = b;
          this.bitmapKey = key;
        })
        .catch(() => {})
        .finally(() => {
          if (this.pending === key) this.pending = null;
          if (this.alive) return;
          if (this.warmed) this.render(performance.now());
        });
      return false;
    }

    addDrop(x, y, amp, now) {
      if (!this.ensureGL()) return;
      this.drops.push({ x, y, t0: now, amp });
      if (this.drops.length > MAX_DROPS) this.drops.shift();
      this.wake();
    }

    wake() {
      if (!this.alive) {
        this.alive = true;
        this.wokeAt = performance.now();
        this.canvas.style.opacity = '0';
        startLoop();
      }
    }

    sleep() {
      this.alive = false;
      this.drops = [];
      if (this.canvas) this.canvas.style.visibility = 'hidden';
      this.lastOp = null;
    }

    frame(now) {
      this.drops = this.drops.filter((d) => (now - d.t0) / 1000 < WAVE.life);
      if (!this.drops.length) {
        this.sleep();
        return false;
      }
      // Crossfade with the img at both ends. The canvas can never match the img
      // pixel for pixel (it is resampled once more), so a hard swap would show as
      // a one-frame change in sharpness. By the fade-out the ripple is ~1% strong.
      const newest = Math.max(...this.drops.map((d) => d.t0));
      const fadeIn = Math.min(1, (now - this.wokeAt) / 150);
      const fadeOut = Math.min(1, (WAVE.life * 1000 - (now - newest)) / 350);
      const op = Math.max(0, Math.min(fadeIn, fadeOut));
      const opStr = op >= 1 ? '1' : op.toFixed(3);
      if (opStr !== this.lastOp) {
        this.canvas.style.opacity = opStr;
        this.lastOp = opStr;
      }
      this.render(now);
      return true;
    }

    // Compile shaders and upload the image ahead of the first hover.
    warm() {
      if (!this.ensureGL() || this.warmed) return;
      this.warmed = true;
      this.render(performance.now());
    }

    render(now) {
      if (!this.gl) return;
      this.resize();
      if (!this.uploadMedia()) return;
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
      const arr = new Float32Array(MAX_DROPS * 4);
      this.drops.forEach((d, i) => {
        arr.set([d.x, d.y, (now - d.t0) / 1000, d.amp], i * 4);
      });
      gl.uniform4fv(u.uDrops, arr);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      // Show the canvas only once it holds a real frame (alpha:false starts black).
      if (this.alive && this.canvas.style.visibility !== 'visible') this.canvas.style.visibility = 'visible';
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
      s.addDrop(p.x, p.y, 1, p.t);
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
      // A ring where the pointer enters, then one every moveSpacing px of travel;
      // faster strokes drop slightly stronger rings.
      s.travel += dist;
      if (s.travel >= CFG.moveSpacing) {
        s.travel = 0;
        s.addDrop(p.x, p.y, Math.min(0.45 + speed / 1600, 1), p.t);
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
    // Warm up GL when the works section comes near, one card per idle slot.
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));
    const works = document.querySelector('.works') || document.body;
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          surfaces.forEach((s, i) => setTimeout(() => idle(() => s.warm()), i * 120));
        },
        { rootMargin: '800px 0px' }
      );
      io.observe(works);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && surfaces.some((s) => s.alive)) startLoop();
    });
    if (window.__RIPPLE_CONFIG) window.__ripple = { surfaces, CFG, WAVE };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
