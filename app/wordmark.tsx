"use client";

import { useEffect, useRef } from "react";
import { fullscreenProgram } from "./gl";

const COUNT = 24;

const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform vec2 size;             // canvas pixels
uniform vec2 camera;
uniform vec4 bubbles[${COUNT}]; // xyz and radius, nearest first

const float SPAN = 1.6;  // width of the view at distance 1
const float EYE = 0.055; // half the distance between the two viewpoints
const float FOCUS = 4.2; // distance at which the two views line up

const vec3 INK = vec3(0.165, 0.039, 0.322);

// The brand gradient: a peach glow low in the frame, through terracotta, up to purple.
vec3 gradient(vec2 at) {
  float d = length((at - vec2(0.5, 1.18)) / vec2(1.2, 0.95));
  vec3 c = mix(vec3(0.984, 0.914, 0.863), vec3(0.941, 0.635, 0.416), smoothstep(0.0, 0.16, d));
  c = mix(c, vec3(0.824, 0.412, 0.184), smoothstep(0.16, 0.32, d));
  c = mix(c, vec3(0.710, 0.325, 0.169), smoothstep(0.32, 0.46, d));
  c = mix(c, vec3(0.604, 0.227, 0.549), smoothstep(0.46, 0.62, d));
  return mix(c, vec3(0.557, 0.169, 0.941), smoothstep(0.62, 0.82, d));
}

// The bubbles seen from one eye, premultiplied.
vec4 view(vec2 q, float eye) {
  vec3 origin = vec3(camera.x + eye, camera.y, 0.0);
  vec3 ray = normalize(vec3(q.x - eye / FOCUS, q.y, -1.0));
  vec4 acc = vec4(0.0);
  for (int i = 0; i < ${COUNT}; i++) {
    vec3 to = bubbles[i].xyz - origin;
    float r = bubbles[i].w;
    float along = dot(to, ray);
    if (along <= 0.0) continue;
    vec3 off = along * ray - to;
    float dist = length(off);
    float cover = clamp((r - dist) / (along * SPAN / size.x) + 0.5, 0.0, 1.0);
    if (cover <= 0.0) continue;
    vec2 n = off.xy / r;
    vec3 c = gradient(vec2(0.5 + n.x * 0.5, 0.5 - n.y * 0.5));
    acc += vec4(c, 1.0) * cover * (1.0 - acc.a);
  }
  return acc;
}

void main() {
  vec2 q = vec2(uv.x - 0.5, (0.5 - uv.y) * size.y / size.x) * SPAN;
  vec4 l = view(q, -EYE);
  vec4 r = view(q, EYE);
  float both = min(l.a, r.a);
  float any = max(l.a, r.a);
  vec3 body = (l.rgb + r.rgb) / max(l.a + r.a, 0.001);
  // Where only one eye sees a bubble, its edge splits off as a band of flat colour.
  vec3 edge = l.a > r.a ? vec3(0.941, 0.635, 0.416) : vec3(0.780, 0.270, 0.560);
  gl_FragColor = vec4(INK * (1.0 - any) + body * both + edge * (any - both), 1.0);
}`;

// Fixed pseudo-random sizes, so every visit gets the same composition.
const radii = Array.from({ length: COUNT }, (_, i) => 0.25 + 0.75 * ((i * 0.618) % 1));

function startBubbles(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  const program = gl && fullscreenProgram(gl, FRAGMENT);
  if (!gl || !program) return null;

  const uSize = gl.getUniformLocation(program, "size");
  const uCamera = gl.getUniformLocation(program, "camera");
  const uBubbles = gl.getUniformLocation(program, "bubbles");

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const camera = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  const data = new Float32Array(COUNT * 4);
  let frame = 0;
  let last = 0;
  let time = 8;
  let visible = false;

  const draw = () => {
    const bubbles = radii
      .map((r, i) => [
        4.2 * Math.cos(time * 0.13 + i * 2.4),
        1.5 * Math.sin(time * 0.16 + i * 1.7),
        -5.2 + 2.4 * Math.sin(time * 0.07 + i * 4.1),
        r,
      ])
      .sort((a, b) => b[2] - a[2]);
    bubbles.forEach((b, i) => data.set(b, i * 4));
    gl.uniform4fv(uBubbles, data);
    gl.uniform2f(uCamera, camera.x, camera.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    const ease = 1 - Math.exp(-dt * 3);
    camera.x += (target.x - camera.x) * ease;
    camera.y += (target.y - camera.y) * ease;
    draw();
    frame = requestAnimationFrame(tick);
  };

  // Runs only while on screen, and never with reduced motion.
  const sync = () => {
    cancelAnimationFrame(frame);
    if (visible && !still.matches) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const resize = new ResizeObserver(() => {
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uSize, canvas.width, canvas.height);
    draw();
  });
  resize.observe(canvas);

  const inView = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  inView.observe(canvas);

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    target.x = (e.clientX / window.innerWidth - 0.5) * 3;
    target.y = (0.5 - e.clientY / window.innerHeight) * 1.6;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  still.addEventListener("change", sync);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    inView.disconnect();
    window.removeEventListener("pointermove", onMove);
    still.removeEventListener("change", sync);
  };
}

/**
 * JAIDE across the full width, its letters opening onto drifting gradient bubbles. The text layer is
 * black on white and screen-blended, so white hides the canvas and black lets it through. Without
 * WebGL the letters are plain ink.
 */
export function Wordmark() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvas.current) return startBubbles(canvas.current) ?? undefined;
  }, []);

  return (
    <div className="@container relative isolate overflow-hidden">
      {/* Inset so rounding never leaves a sliver of it outside the white layer. */}
      <canvas ref={canvas} aria-hidden className="absolute inset-0.5 size-[calc(100%-4px)] bg-ink" />
      <p className="relative flex justify-center bg-white text-[38cqw] leading-[0.76] font-semibold tracking-[-0.045em] whitespace-nowrap text-black mix-blend-screen select-none">
        {/* Evens out the side bearings of J and E. */}
        <span className="-translate-x-[0.02em]">JAIDE</span>
      </p>
    </div>
  );
}
