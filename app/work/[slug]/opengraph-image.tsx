import { ImageResponse } from "next/og";
import { site } from "../../content";
import { colors, loadFonts, ogSize, publicImage } from "../../og";
import { projects } from "../projects";

export const alt = "Case study by Jaide Ecotech";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug) ?? projects[0];
  // The static import gives a hashed /_next path; map it back to the file in /public.
  const file = publicPath(project.desktop.src);
  const [fonts, shot] = await Promise.all([loadFonts(), publicImage(file, 1100)]);
  const fg = project.dark ? "#fff" : colors.ink;
  const shotHeight = Math.round((760 * project.desktop.height) / project.desktop.width);

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: project.color, color: fg, fontFamily: "Geist", position: "relative", overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={shot}
          width={760}
          height={shotHeight}
          alt=""
          style={{ position: "absolute", left: 500, top: 96, borderRadius: 18, border: `1px solid ${project.dark ? "rgba(255,255,255,0.18)" : "rgba(42,10,82,0.12)"}`, boxShadow: "0 30px 80px rgba(0,0,0,0.45)" }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 450, height: "100%", padding: "64px 0 72px 72px" }}>
          {/* Set like the hero wordmark: Geist SemiBold capitals with tight tracking. */}
          <div style={{ display: "flex", fontSize: 44, fontWeight: 600, letterSpacing: -2, lineHeight: 1 }}>JAIDE</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Barlow", fontWeight: 700, fontSize: 24, letterSpacing: 2.4, textTransform: "uppercase", opacity: 0.75 }}>
              Case study
            </div>
            <div style={{ marginTop: 14, fontSize: project.name.length > 14 ? 58 : 74, fontWeight: 600, letterSpacing: -2.8, lineHeight: 1.02 }}>
              {project.name}
            </div>
            {/* Each tag stays whole; a tag that does not fit moves to the next line. */}
            <div style={{ display: "flex", flexWrap: "wrap", marginTop: 24, fontSize: 24, lineHeight: 1.3, opacity: 0.8 }}>
              {project.tags.map((tag, i) => (
                <span key={tag} style={{ whiteSpace: "nowrap", marginRight: 10 }}>
                  {i < project.tags.length - 1 ? `${tag} ·` : tag}
                </span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 22, opacity: 0.7 }}>{site.url.replace("https://www.", "")}</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 18, background: colors.footerGradient }} />
      </div>
    ),
    { ...size, fonts },
  );
}

// "/_next/static/media/sbaclaw-home.1a2b3c.webp" -> "work/sbaclaw-home.webp". sharp fails the build if it is wrong.
function publicPath(src: string) {
  return `work/${src.split("/").pop()!.replace(/\.[^.]+(\.\w+)$/, "$1")}`;
}
