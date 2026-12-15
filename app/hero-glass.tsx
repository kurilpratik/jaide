"use client";

import { useEffect, useRef } from "react";
import { fullscreenProgram } from "./gl";

// Photo by Michael Burrows on Pexels (7128985), free to use. It is also the WebGL texture, so any
// replacement must be same-origin or served with CORS headers.
const photo = {
  src: "https://images.pexels.com/photos/7128985/pexels-photo-7128985.jpeg?auto=compress&cs=tinysrgb&w=1600",
  alt: "A designer by a studio window, looking through printed photos",
  width: 1600,
  height: 2400,
};

// Crop anchor, as object-position: 0 is left/top, 1 is right/bottom.
const FOCUS = [0.5, 0.42] as const;

const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D photo;
uniform vec2 size;   // CSS pixels
uniform vec2 image;  // photo pixels
uniform vec2 focus;
uniform vec2 light;  // 0 to 1 across the pane
uniform float flute; // ridge width in CSS pixels

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

// object-fit: cover
vec3 sampleAt(vec2 q) {
  float scale = max(size.x / image.x, size.y / image.y);
  vec2 visible = size / (image * scale);
  return texture2D(photo, clamp(q, 0.002, 0.998) * visible + (1.0 - visible) * focus).rgb;
}

void main() {
  // Cast glass is never perfectly straight: the ridges vary in width and lean slightly.
  float x = uv.x * size.x / flute;
  x += 0.22 * sin(x * 0.9) + 0.05 * sin(uv.y * 5.0 + x * 0.6);
  float id = floor(x);
  float u = fract(x) * 2.0 - 1.0;
  float seed = hash(id);

  // Each ridge is a convex lens, bending hardest at its edges.
  float slope = u * (0.55 + 0.45 * u * u);
  float px = flute / size.x;
  float bend = slope * px * mix(0.14, 0.38, seed);
  vec2 q = uv + vec2(bend, (seed - 0.5) * 0.006 + 0.002 * sin(uv.y * 9.0 + id));

  // Smear sideways, more toward the ridge edges.
  float spread = px * mix(0.07, 0.22, abs(u));
  float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  vec3 c = vec3(0.0);
  for (int i = 0; i < 14; i++) {
    float t = (float(i) + 0.5 + jitter) / 14.0 * 2.0 - 1.0;
    c += sampleAt(q + vec2(t * spread, t * 0.002));
  }
  c /= 14.0;

  // Jade body: the photo read through green stone, keeping some of its own colour.
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  vec3 jade = mix(vec3(0.012, 0.085, 0.062), vec3(0.13, 0.39, 0.29), smoothstep(0.0, 0.52, l));
  jade = mix(jade, vec3(0.66, 0.84, 0.74), smoothstep(0.42, 1.0, l));
  vec3 col = mix(c * vec3(0.74, 0.88, 0.80), jade, 0.4);

  // Thicker glass at the ridge edges absorbs more.
  col *= mix(vec3(1.0), vec3(0.74, 0.87, 0.81), pow(abs(u), 3.0));

  // Green light, caught by the side of each ridge that faces it.
  vec2 d = (uv - light) * vec2(size.x / size.y, 1.0);
  float glow = exp(-dot(d, d) * 2.6);
  float facing = clamp(0.5 - u * sign(d.x) * 0.5 * smoothstep(0.0, 0.15, abs(d.x)), 0.0, 1.0);
  col += vec3(0.04, 0.14, 0.09) * glow * (0.25 + 0.75 * facing);

  // Specular lines: a thin crest highlight and a bright seam between ridges.
  float crest = exp(-pow((u + 0.62) / 0.07, 2.0)) * (0.35 + 0.65 * hash(id + 7.0));
  float seam = exp(-pow((1.0 - abs(u)) / 0.035, 2.0));
  float fall = 0.35 + 0.65 * smoothstep(1.1, 0.0, uv.y);
  col += vec3(0.62, 1.0, 0.80) * (crest * 0.13 + seam * 0.08) * fall * (0.55 + 1.1 * glow);

  col += jitter * 0.012;
  gl_FragColor = vec4(col, 1.0);
}`;

/** Draws the pane over `img`. Returns a cleanup, or null when WebGL or the texture is unavailable. */
function startGlass(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  const program = gl && fullscreenProgram(gl, FRAGMENT);
  if (!gl || !program) return null;

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [name, value] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D, name, value);
  }
  try {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  } catch {
    return null;
  }

  const at = (name: string) => gl.getUniformLocation(program, name);
  const uSize = at("size");
  const uLight = at("light");
  const uFlute = at("flute");
  gl.uniform2f(at("image"), img.naturalWidth, img.naturalHeight);
  gl.uniform2f(at("focus"), ...FOCUS);

  const light = { x: 0.72, y: 0.18 };
  const target = { ...light };
  let frame = 0;

  // Frames are only drawn on resize and while the light is still catching up with the pointer.
  const draw = () => {
    frame = 0;
    light.x += (target.x - light.x) * 0.07;
    light.y += (target.y - light.y) * 0.07;
    gl.uniform2f(uLight, light.x, light.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (Math.abs(target.x - light.x) + Math.abs(target.y - light.y) > 0.002) queue();
  };
  const queue = () => {
    frame ||= requestAnimationFrame(draw);
  };

  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uSize, w, h);
    gl.uniform1f(uFlute, Math.min(64, Math.max(34, w / 13)));
    // Resizing clears the canvas, so redraw before the next paint.
    cancelAnimationFrame(frame);
    draw();
  });
  resize.observe(canvas);

  const follow = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    if (!follow.matches || r.bottom < 0) return;
    target.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    target.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    queue();
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    window.removeEventListener("pointermove", onMove);
  };
}

/** Hero photo behind a pane of fluted jade glass. Without WebGL the photo shows with a jade tint. */
export function HeroGlass() {
  const img = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const image = img.current;
    const pane = canvas.current;
    if (!image || !pane) return;
    let stop: (() => void) | null = null;
    let cancelled = false;
    image
      .decode()
      .then(() => {
        if (cancelled) return;
        stop = startGlass(pane, image);
        if (stop) pane.style.opacity = "1";
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <div className="relative size-full overflow-hidden bg-[#1c5a43]">
      {/* eslint-disable-next-line @next/next/no-img-element -- the shader reads this element as its texture */}
      <img
        ref={img}
        {...photo}
        alt={photo.alt}
        crossOrigin="anonymous"
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
        style={{ objectPosition: `${FOCUS[0] * 100}% ${FOCUS[1] * 100}%` }}
      />
      <div aria-hidden className="absolute inset-0 bg-[#2f8f69] opacity-45 mix-blend-multiply" />
      <canvas
        ref={canvas}
        aria-hidden
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 motion-reduce:transition-none"
      />
    </div>
  );
}
