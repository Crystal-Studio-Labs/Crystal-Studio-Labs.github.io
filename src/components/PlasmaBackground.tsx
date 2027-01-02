import { useEffect, useRef } from 'react';

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

/* Pure Black & White / Silver Obsidian Liquid Plasma shader.
 * Soft-capped luminance (~0.24 max) so foreground Apple Liquid Glass typography stays razor-sharp.
 */
const FRAG_SRC = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = uv * 2.0 - 1.0;
  float aspect = u_res.x / max(u_res.y, 1.0);
  p.x *= aspect;

  float t = u_time * 0.22;

  // Domain-warped liquid plasma interference waves
  vec2 q = p * 1.15;
  float w1 = sin(q.x * 1.45 + t * 0.8 + sin(q.y * 1.35 - t * 0.6));
  float w2 = cos(q.y * 1.55 - t * 0.7 + cos(q.x * 1.25 + t * 0.5));
  float w3 = sin((q.x + q.y) * 1.1 + t * 0.55 + w1 * 0.65);
  float w4 = cos((q.x - q.y) * 0.95 - t * 0.45 + w2 * 0.6);

  float field = (w1 + w2 + w3 + w4) * 0.25;
  // Silk-like monochrome plasma ridge + soft ambient cloud
  float ridge = pow(max(0.0, 1.0 - abs(field * 1.35)), 3.2);
  float cloud = smoothstep(-0.65, 0.75, field) * 0.52;

  // Subtle top-center studio falloff keeping edges deep obsidian black
  float vig = smoothstep(2.15, 0.15, length(vec2(p.x * 0.58, (uv.y - 0.18) * 1.35)));

  float lum = (cloud * 0.11 + ridge * 0.20) * (0.42 + 0.58 * vig);
  lum = clamp(lum, 0.0, 0.26);

  // Subtle cool-neutral silver curve (imperceptible monochrome depth)
  vec3 col = vec3(lum * 0.96, lum * 0.97, lum * 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function PlasmaBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_res');
    const timeLoc = gl.getUniformLocation(program, 'u_time');

    gl.useProgram(program);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let start = performance.now();
    let hidden = document.hidden;

    // Render at ~0.38x internal resolution for velvety smooth liquid plasma & ultra-low iGPU load
    const resize = () => {
      const scale = window.innerWidth < 768 ? 0.32 : 0.38;
      const w = Math.max(240, Math.round(window.innerWidth * scale));
      const h = Math.max(160, Math.round(window.innerHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
    };

    const drawFrame = (elapsedSec: number) => {
      gl.uniform1f(timeLoc, elapsedSec);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const loop = (now: number) => {
      if (hidden || reducedMotion) return;
      drawFrame((now - start) / 1000);
      rafId = window.requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      hidden = document.hidden;
      if (hidden) {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!reducedMotion && !rafId) {
        start = performance.now() - ((performance.now() - start) % 1000000);
        rafId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    drawFrame(3.2); // Crisp immediate first frame

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  return (
    <div className="plasma-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="plasma-canvas" />
      <div className="plasma-vignette" />
    </div>
  );
}
