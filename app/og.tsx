import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

/* Shared pieces for the generated social preview images (opengraph-image.tsx files).
   They render at build time, so reading from disk and the network here costs nothing at request time. */

export const ogSize = { width: 1200, height: 630 };

export const colors = {
  ink: "#2a0a52",
  muted: "#6e6c7e",
  terracotta: "#b5532b",
  footerGradient: "linear-gradient(115deg,#b5532b 0%,#d2692f 22%,#e59a5c 48%,#e8cfae 74%,#efeddc 100%)",
};

type Font = { name: string; data: ArrayBuffer; weight: 400 | 600 | 700; style: "normal" };

/* Every file and network read sits in a "use cache" function: with Cache Components an uncached read
   would make the image render on each request instead of once at build. */

/** A Google font as base64 TTF, the format the image renderer reads. */
async function googleFont(family: string, weight: number): Promise<string | null> {
  "use cache";
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    const font: ArrayBuffer = await (await fetch(url)).arrayBuffer();
    return Buffer.from(font).toString("base64");
  } catch {
    return null;
  }
}

async function bundledGeist() {
  "use cache";
  const file = await readFile(join(process.cwd(), "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf"));
  return file.toString("base64");
}

const decode = (base64: string) => {
  const b = Buffer.from(base64, "base64");
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};

/** Geist and Barlow Condensed, as on the site. Falls back to the Geist Regular that ships with Next if offline. */
export async function loadFonts(): Promise<Font[]> {
  const [geist, barlow, regular] = await Promise.all([
    googleFont("Geist", 600),
    googleFont("Barlow+Condensed", 700),
    bundledGeist(),
  ]);
  return [
    { name: "Geist", data: decode(regular), weight: 400, style: "normal" },
    { name: "Geist", data: decode(geist ?? regular), weight: 600, style: "normal" },
    { name: "Barlow", data: decode(barlow ?? geist ?? regular), weight: 700, style: "normal" },
  ];
}

/** A file from /public as a data URI, resized, flattened onto white and re-encoded (the renderer cannot read WebP). */
export async function publicImage(path: string, width: number) {
  "use cache";
  const buffer = await sharp(join(process.cwd(), "public", path))
    .resize({ width, withoutEnlargement: true })
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 82 })
    .toBuffer();
  return `data:image/jpeg;base64,${buffer.toString("base64")}`;
}
