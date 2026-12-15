import { DataArrayTexture, LinearFilter, LinearMipmapLinearFilter, RedFormat } from "three";

// Face order shared with the shader: -x, +z, +x, -z, top, bottom.
const FACES = 6;

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function surface(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas is not available");
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, width, height);
  ctx.lineCap = "round";
  return { canvas, ctx };
}

type Crossing = { at: number; width: number };

/** Where a point on the rim of the side strip lands on the top or bottom face, and which way is inwards. */
function ontoCap(at: number, size: number): [number, number, number] {
  const face = ((Math.floor(at / size) % 4) + 4) % 4;
  const u = at - Math.floor(at / size) * size;
  if (face === 0) return [0, u, 0];
  if (face === 1) return [u, size, -Math.PI / 2];
  if (face === 2) return [size, size - u, Math.PI];
  return [size - u, 0, Math.PI / 2];
}

/**
 * Mineral veins for the six faces. The four sides are drawn as one unrolled strip, and the top and
 * bottom pick up wherever a vein leaves the strip, so every vein carries on around the cube's edges.
 * `core` holds the fine lines and `halo` the stain that spreads around them.
 */
export function createVeinTextures(size: number) {
  const rand = seeded(29);
  const k = size / 1024;
  const strip = surface(size * 4, size);
  const caps = [surface(size, size), surface(size, size)];
  const leavesTop: Crossing[] = [];
  const leavesBottom: Crossing[] = [];

  function grow(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    heading: number,
    width: number,
    length: number,
    depth: number,
    { wrap, tapered = false }: { wrap: boolean; tapered?: boolean },
  ) {
    let angle = heading;
    let kink = 0;
    for (let d = 0; d < length; ) {
      const step = (5 + rand() * 9) * k;
      if (rand() < 0.22) kink = (rand() - 0.5) * 1.5;
      kink *= 0.86;
      angle += (heading - angle) * 0.16 + (rand() - 0.5) * 0.42 + kink * 0.3;
      const nx = x + Math.cos(angle) * step;
      const ny = y + Math.sin(angle) * step;
      const left = 1 - d / length;
      const start = tapered ? Math.min(1, 0.12 + d / (130 * k)) : 1;
      const w = Math.max(1.2 * k, width * start * (0.25 + 0.75 * left) * (0.7 + rand() * 0.6));
      ctx.strokeStyle = `rgba(255,255,255,${Math.min(1, 0.42 + (w / k) * 0.06)})`;
      ctx.lineWidth = w;
      for (const shift of wrap ? [-size * 4, 0, size * 4] : [0]) {
        ctx.beginPath();
        ctx.moveTo(x + shift, y);
        ctx.lineTo(nx + shift, ny);
        ctx.stroke();
      }
      x = nx;
      y = ny;
      d += step;
      if (y < 0 || y > size) {
        if (wrap) (y < 0 ? leavesTop : leavesBottom).push({ at: x, width: w });
        return;
      }
      if (depth > 0 && rand() < 0.08) {
        const side = rand() < 0.5 ? -1 : 1;
        const turn = angle + side * (0.45 + rand() * 0.75);
        grow(ctx, x, y, turn, w * 0.55, length * left * (0.4 + rand() * 0.4), depth - 1, { wrap });
      }
    }
  }

  const down = Math.PI / 2;
  const fromTop = (x: number, lean: number, width: number, length: number) => {
    leavesTop.push({ at: x * k, width: width * k });
    grow(strip.ctx, x * k, 0, down + lean, width * k, length * k, 3, { wrap: true });
  };
  const within = (x: number, y: number, heading: number, width: number, length: number) =>
    grow(strip.ctx, x * k, y * k, heading, width * k, length * k, 3, { wrap: true, tapered: true });

  // Left and right faces of the opening view; x = 1024 is the edge between them.
  fromTop(400, 0.18, 12, 520);
  within(350, 400, Math.PI - 0.55, 17, 440);
  within(170, 520, down - 0.75, 7, 760);
  fromTop(1012, 0.01, 12, 1150);
  fromTop(1330, -0.42, 16, 640);
  within(1500, 420, 0.72, 21, 780);
  fromTop(1760, -0.2, 7, 640);
  // The two faces that come round as it turns.
  fromTop(2300, 0.3, 14, 900);
  fromTop(2790, -0.35, 9, 620);
  within(2560, 470, 0.6, 17, 720);
  fromTop(3330, 0.25, 13, 980);
  within(3700, 380, Math.PI - 0.7, 16, 620);
  within(3640, 560, down - 0.5, 8, 560);

  [leavesTop, leavesBottom].forEach((crossings, i) => {
    for (const { at, width } of crossings) {
      const [x, y, inwards] = ontoCap(at, size);
      const length = (220 + rand() * 520) * k;
      grow(caps[i].ctx, x, y, inwards + (rand() - 0.5) * 0.7, width, length, 2, { wrap: false });
    }
  });

  const core = new Uint8Array(size * size * FACES);
  const readInto = (ctx: CanvasRenderingContext2D, x: number, layer: number) => {
    const pixels = ctx.getImageData(x, 0, size, size).data;
    const offset = layer * size * size;
    for (let i = 0; i < size * size; i++) core[offset + i] = pixels[i * 4];
  };
  for (let f = 0; f < 4; f++) readInto(strip.ctx, f * size, f);
  caps.forEach((cap, i) => readInto(cap.ctx, 0, 4 + i));

  // Blurred by hand because canvas filters are not available in every browser.
  const small = size / 4;
  const halo = new Uint8Array(small * small * FACES);
  const spread = (source: HTMLCanvasElement, width: number, wrap: boolean) => {
    const { ctx } = surface(width, small);
    ctx.drawImage(source, 0, 0, width, small);
    const pixels = ctx.getImageData(0, 0, width, small).data;
    let values = Float32Array.from({ length: width * small }, (_, i) => pixels[i * 4]);
    const radius = Math.max(1, Math.round(small / 110));
    const blur = (along: number, across: number, strideAlong: number, strideAcross: number, loop: boolean) => {
      const out = new Float32Array(values.length);
      for (let b = 0; b < across; b++)
        for (let a = 0; a < along; a++) {
          let sum = 0;
          for (let o = -radius; o <= radius; o++) {
            const at = loop ? (a + o + along) % along : Math.min(along - 1, Math.max(0, a + o));
            sum += values[b * strideAcross + at * strideAlong];
          }
          out[b * strideAcross + a * strideAlong] = sum / (radius * 2 + 1);
        }
      values = out;
    };
    for (let pass = 0; pass < 3; pass++) {
      blur(width, small, 1, width, wrap);
      blur(small, width, width, 1, false);
    }
    return values;
  };
  const sides = spread(strip.canvas, small * 4, true);
  for (let f = 0; f < 4; f++)
    for (let y = 0; y < small; y++)
      for (let x = 0; x < small; x++)
        halo[(f * small + y) * small + x] = Math.min(255, sides[y * small * 4 + f * small + x] * 1.6);
  caps.forEach((cap, i) => {
    const values = spread(cap.canvas, small, false);
    for (let j = 0; j < values.length; j++) halo[(4 + i) * small * small + j] = Math.min(255, values[j] * 1.6);
  });

  const texture = (data: Uint8Array<ArrayBuffer>, side: number) => {
    const t = new DataArrayTexture(data, side, side, FACES);
    t.format = RedFormat;
    t.minFilter = LinearMipmapLinearFilter;
    t.magFilter = LinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = 8;
    t.unpackAlignment = 1;
    t.needsUpdate = true;
    return t;
  };
  return { core: texture(core, size), halo: texture(halo, small) };
}
