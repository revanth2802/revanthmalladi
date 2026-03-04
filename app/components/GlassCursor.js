"use client";
import { useEffect, useRef } from "react";

/*
  WebGL liquid glass surface.
  GPU-accelerated 2D wave equation with smooth refraction,
  caustic highlights, and organic ripple physics.
  Two-pass: heightmap simulation → visual render.
*/

/* ── GLSL Shaders ── */

// Vertex shader (shared by both passes)
const VERT = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Pass 1 — ripple simulation (ping-pong between two textures)
const SIM_FRAG = `
  precision highp float;
  uniform sampler2D u_prev;
  uniform sampler2D u_curr;
  uniform vec2 u_res;
  uniform float u_damping;
  // mouse drop uniforms
  uniform vec2 u_drop;      // -1 if no drop this frame
  uniform float u_dropRad;
  uniform float u_dropStr;

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res;
    vec2 dx = vec2(1.0 / u_res.x, 0.0);
    vec2 dy = vec2(0.0, 1.0 / u_res.y);

    // Sample neighbours from current height
    float c  = texture2D(u_curr, uv).r;
    float l  = texture2D(u_curr, uv - dx).r;
    float r  = texture2D(u_curr, uv + dx).r;
    float t  = texture2D(u_curr, uv - dy).r;
    float b  = texture2D(u_curr, uv + dy).r;

    // Previous height at this cell
    float p = texture2D(u_prev, uv).r;

    // 2D wave equation
    float h = (l + r + t + b) * 0.5 - p;
    h *= u_damping;

    // Mouse drop
    if (u_drop.x >= 0.0) {
      float dist = length(gl_FragCoord.xy - u_drop);
      if (dist < u_dropRad) {
        float falloff = 1.0 - dist / u_dropRad;
        falloff = falloff * falloff;  // quadratic falloff for smoothness
        h += u_dropStr * falloff;
      }
    }

    gl_FragColor = vec4(h, h, h, 1.0);
  }
`;

// Pass 2 — visual render: refraction + caustics
const RENDER_FRAG = `
  precision highp float;
  uniform sampler2D u_height;
  uniform vec2 u_res;

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res;
    vec2 dx = vec2(1.0 / u_res.x, 0.0);
    vec2 dy = vec2(0.0, 1.0 / u_res.y);

    // Surface normal from height differences
    float l = texture2D(u_height, uv - dx).r;
    float r = texture2D(u_height, uv + dx).r;
    float t = texture2D(u_height, uv - dy).r;
    float b = texture2D(u_height, uv + dy).r;

    float dhdx = r - l;
    float dhdy = b - t;

    // Specular highlight (simulated directional light from top-left)
    vec3 normal = normalize(vec3(-dhdx * 3.0, -dhdy * 3.0, 1.0));
    vec3 lightDir = normalize(vec3(0.4, -0.3, 1.0));
    float spec = pow(max(dot(normal, lightDir), 0.0), 12.0);

    // Caustic pattern from curvature
    float laplacian = (l + r + t + b - 4.0 * texture2D(u_height, uv).r);
    float caustic = abs(laplacian) * 8.0;
    caustic = caustic * caustic;

    // Combine: white highlights + subtle dark refractions
    float bright = spec * 0.45 + caustic * 0.2;
    float dark = max(-dhdx * 0.15, 0.0);

    // Fresnel-like edge glow
    float fresnel = 1.0 - normal.z;
    fresnel = fresnel * fresnel * 0.1;

    float alpha = bright + fresnel - dark * 0.3;
    alpha = clamp(alpha, 0.0, 0.35);

    gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
  }
`;

/* ── Helper to compile & link shaders ── */
function createProgram(gl, vertSrc, fragSrc) {
  const vs = gl.createShader(gl.VERTEX_SHADER);
  gl.shaderSource(vs, vertSrc);
  gl.compileShader(vs);

  const fs = gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(fs, fragSrc);
  gl.compileShader(fs);

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  return prog;
}

/* ── Create a float-capable framebuffer texture ── */
function createFBO(gl, w, h) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA,
    w, h, 0, gl.RGBA, gl.FLOAT, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0,
    gl.TEXTURE_2D, tex, 0);

  return { tex, fbo };
}

export default function LiquidSurface() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
    });
    if (!gl) return;  // WebGL not supported

    // Enable float textures
    const floatExt = gl.getExtension("OES_texture_float");
    gl.getExtension("OES_texture_float_linear");

    // If no float texture support, fall back gracefully
    if (!floatExt) return;

    /* ── Simulation resolution (lower = faster, higher = smoother) ── */
    const SIM_SCALE = 0.35;  // 35% of screen size
    let W = window.innerWidth;
    let H = window.innerHeight;
    let simW = Math.floor(W * SIM_SCALE);
    let simH = Math.floor(H * SIM_SCALE);

    canvas.width = W;
    canvas.height = H;

    /* ── Full-screen quad ── */
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1, 1, -1, -1, 1, 1, 1
    ]), gl.STATIC_DRAW);

    /* ── Programs ── */
    const simProg = createProgram(gl, VERT, SIM_FRAG);
    const renderProg = createProgram(gl, VERT, RENDER_FRAG);

    /* ── Sim uniforms ── */
    const sLoc = {
      pos: gl.getAttribLocation(simProg, "a_pos"),
      prev: gl.getUniformLocation(simProg, "u_prev"),
      curr: gl.getUniformLocation(simProg, "u_curr"),
      res: gl.getUniformLocation(simProg, "u_res"),
      damping: gl.getUniformLocation(simProg, "u_damping"),
      drop: gl.getUniformLocation(simProg, "u_drop"),
      dropRad: gl.getUniformLocation(simProg, "u_dropRad"),
      dropStr: gl.getUniformLocation(simProg, "u_dropStr"),
    };

    /* ── Render uniforms ── */
    const rLoc = {
      pos: gl.getAttribLocation(renderProg, "a_pos"),
      height: gl.getUniformLocation(renderProg, "u_height"),
      res: gl.getUniformLocation(renderProg, "u_res"),
    };

    /* ── 3 FBOs: prev, curr, next (ping-pong) ── */
    let fbo0 = createFBO(gl, simW, simH);
    let fbo1 = createFBO(gl, simW, simH);
    let fbo2 = createFBO(gl, simW, simH);

    /* ── Interaction state ── */
    let dropQueue = [];
    const DAMPING = 0.985;

    const queueDrop = (px, py, strength, radius) => {
      // Convert screen coords to sim coords
      dropQueue.push({
        x: px * SIM_SCALE,
        y: (H - py) * SIM_SCALE,  // flip Y for GL
        strength,
        radius: radius * SIM_SCALE,
      });
    };

    /* ── Event handlers ── */
    let lastMx = -1, lastMy = -1;
    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const dx = x - lastMx;
      const dy = y - lastMy;
      const speed = Math.sqrt(dx * dx + dy * dy);
      if (speed > 3) {
        // Strength scales with movement speed for natural feel
        const str = Math.min(speed * 0.003, 0.35);
        queueDrop(x, y, str, 15 + speed * 0.3);
        lastMx = x;
        lastMy = y;
      }
    };

    const onDown = (e) => {
      queueDrop(e.clientX, e.clientY, 0.6, 30);
    };

    const onTouch = (e) => {
      for (const t of e.touches) {
        queueDrop(t.clientX, t.clientY, 0.25, 20);
      }
    };
    const onTouchStart = (e) => {
      for (const t of e.touches) {
        queueDrop(t.clientX, t.clientY, 0.6, 30);
      }
    };

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
      simW = Math.floor(W * SIM_SCALE);
      simH = Math.floor(H * SIM_SCALE);
      // Recreate FBOs at new size
      fbo0 = createFBO(gl, simW, simH);
      fbo1 = createFBO(gl, simW, simH);
      fbo2 = createFBO(gl, simW, simH);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("resize", onResize);

    /* ── Render loop ── */
    let raf;
    const tick = () => {
      /* — Simulation pass (render to fbo2, reading from fbo0=prev & fbo1=curr) — */
      gl.viewport(0, 0, simW, simH);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo2.fbo);

      gl.useProgram(simProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(sLoc.pos);
      gl.vertexAttribPointer(sLoc.pos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fbo0.tex);
      gl.uniform1i(sLoc.prev, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, fbo1.tex);
      gl.uniform1i(sLoc.curr, 1);

      gl.uniform2f(sLoc.res, simW, simH);
      gl.uniform1f(sLoc.damping, DAMPING);

      // Process one drop per frame (or none)
      if (dropQueue.length > 0) {
        const d = dropQueue.shift();
        gl.uniform2f(sLoc.drop, d.x, d.y);
        gl.uniform1f(sLoc.dropRad, d.radius);
        gl.uniform1f(sLoc.dropStr, d.strength);
      } else {
        gl.uniform2f(sLoc.drop, -1, -1);
        gl.uniform1f(sLoc.dropRad, 0);
        gl.uniform1f(sLoc.dropStr, 0);
      }

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      /* — Rotate FBOs: prev=curr, curr=next — */
      const tmp = fbo0;
      fbo0 = fbo1;
      fbo1 = fbo2;
      fbo2 = tmp;

      /* — Visual render pass (to screen) — */
      gl.viewport(0, 0, W, H);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);

      gl.useProgram(renderProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(rLoc.pos);
      gl.vertexAttribPointer(rLoc.pos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fbo1.tex); // current height
      gl.uniform1i(rLoc.height, 0);
      gl.uniform2f(rLoc.res, W, H);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.disable(gl.BLEND);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2,
        pointerEvents: "none",
      }}
    />
  );
}
