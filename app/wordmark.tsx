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
const float RISE = 0.6;  // most height it may cover, so a tall panel zooms in instead of running out of bubbles
const float EYE = 0.055; // half the distance between the two viewpoints
const float FOCUS = 4.2; // distance at which the two views line up

const float BLUR = 0.7;  // 0 is a hard edge, 1 is fully diffuse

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
    // Out of focus: each bubble fades from well inside its radius to well outside it.
    float cover = 1.0 - smoothstep(r * (1.0 - BLUR), r * (1.0 + BLUR), dist);
    if (cover <= 0.0) continue;
    vec2 n = off.xy / (r * (1.0 + BLUR));
    vec3 c = gradient(vec2(0.5 + n.x * 0.5, 0.55 - n.y * 0.95));
    acc += vec4(c, 1.0) * cover * (1.0 - acc.a);
  }
  return acc;
}

void main() {
  vec2 q = vec2(uv.x - 0.5, (0.5 - uv.y) * size.y / size.x) * min(SPAN, RISE * size.x / size.y);
  vec4 l = view(q, -EYE);
  vec4 r = view(q, EYE);
  float both = min(l.a, r.a);
  float any = max(l.a, r.a);
  vec3 body = (l.rgb + r.rgb) / max(l.a + r.a, 0.001);
  // Where only one eye sees a bubble, its edge picks up a warm or pink cast.
  vec3 edge = l.a > r.a ? vec3(0.941, 0.635, 0.416) : vec3(0.780, 0.270, 0.560);
  vec3 col = INK * (1.0 - any) + body * both + edge * (any - both);
  // A little noise keeps the long fades from banding.
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 128.0;
  gl_FragColor = vec4(col, 1.0);
}`;

// Fixed pseudo-random sizes, so every visit gets the same composition.
const radii = Array.from({ length: COUNT }, (_, i) => 0.55 + 0.6 * ((i * 0.618) % 1));

function startBubbles(canvas: HTMLCanvasElement, reflection: HTMLCanvasElement | null) {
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

  const mirror = reflection?.getContext("2d");
  let mirroring = false;

  // Copies the bottom strip of the light upside down. Must run straight after drawing, while the WebGL frame is still readable.
  const reflect = () => {
    if (!reflection || !mirror || !mirroring) return;
    const { width, height } = reflection;
    const strip = (canvas.width * height) / width;
    mirror.setTransform(1, 0, 0, -1, 0, height);
    mirror.drawImage(canvas, 0, canvas.height - strip, canvas.width, strip, 0, 0, width, height);
  };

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
    reflect();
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
    mirroring = !!reflection?.clientWidth; // hidden on phones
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

const letters =
  "flex justify-center text-[38cqw] leading-[0.76] font-semibold tracking-[-0.045em] whitespace-nowrap text-white select-none md:bg-white md:text-black md:mix-blend-screen";

/**
 * JAIDE across the width, stopping short of the fixed menu button (44px plus a 24px gap), its letters opening onto soft, drifting gradient light. The text layer is
 * black on white and screen-blended, so white hides the canvas and black lets it through. Without
 * WebGL the letters are plain ink.
 *
 * On phones the letters would be too small for that, so the light fills an edge-to-edge panel instead,
 * with JAIDE in white at its base.
 *
 * From md up, a short, faint reflection sits under the letters, as if they stood on glass. It takes no
 * layout space, and multiplies so its white never washes out the headline on short screens.
 */
export function Wordmark() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reflection = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvas.current) return startBubbles(canvas.current, reflection.current) ?? undefined;
  }, []);

  return (
    <div className="@container relative max-md:-mx-6 max-md:flex max-md:flex-1 max-md:flex-col md:mr-17">
      <div
        data-wordmark
        className="@container relative isolate overflow-hidden max-md:flex max-md:min-h-[70vw] max-md:flex-1 max-md:flex-col max-md:justify-end max-md:px-6 max-md:pb-6"
      >
        {/* Inset at the sides and bottom so rounding never leaves a sliver of it outside the white layer. */}
        <canvas ref={canvas} aria-hidden className="absolute top-0 left-0 size-full bg-ink md:left-0.5 md:h-[calc(100%-2px)] md:w-[calc(100%-4px)]" />
        {/* The negative margin trims the space above the capitals, so they start at the very top of the box. */}
        <p className={`relative -mt-[0.026em] ${letters}`}>
          {/* Evens out the side bearings of J and E. */}
          <span className="-translate-x-[0.02em]">JAIDE</span>
        </p>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-full -mt-[0.5cqw] h-[5cqw] overflow-hidden opacity-20 mix-blend-multiply blur-[1px] mask-b-from-0% mask-b-to-100% max-md:hidden"
      >
        {/* Same shape as the box above: 100cqw by 5cqw. */}
        <canvas ref={reflection} width={400} height={20} className="absolute top-0 left-0.5 h-full w-[calc(100%-4px)] bg-ink" />
        <p className={`relative -scale-y-100 ${letters}`}>
          <span className="-translate-x-[0.02em]">JAIDE</span>
        </p>
      </div>
    </div>
  );
}
