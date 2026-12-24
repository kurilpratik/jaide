import { ImageResponse } from "next/og";
import { site } from "../../content";
import { colors, loadFonts, ogSize } from "../../og";
import { posts, tones } from "../posts";

export const alt = "Blog post by Jaide Ecotech";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug) ?? posts[0];
  const fonts = await loadFonts();

  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "64px 72px 72px", fontFamily: "Geist", position: "relative", ...tones[post.tone].og }}>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 600, letterSpacing: -2, lineHeight: 1 }}>JAIDE</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Barlow", fontWeight: 700, fontSize: 24, letterSpacing: 2.4, textTransform: "uppercase" }}>
            {post.topic}
          </div>
          <div style={{ marginTop: 14, maxWidth: 940, fontSize: 84, fontWeight: 600, letterSpacing: -4, lineHeight: 1 }}>{post.title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 22 }}>{`${site.url.replace("https://www.", "")}/blog`}</div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 18, background: colors.footerGradient }} />
      </div>
    ),
    { ...size, fonts },
  );
}
