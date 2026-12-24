import type { Metadata } from "next";
import Image from "next/image";
import { contact, site } from "../content";
import { SiteFooter } from "../site-footer";
import { SiteShell } from "../site-shell";
import { Downloads, svgAndPng } from "./downloads";
import { LockupPanel } from "./lockup-panel";
import { LogoPanel } from "./logo-panel";
import { SectionNav } from "./section-nav";
import { Stationery } from "./stationery";
import { type Swatch, Swatches } from "./swatches";

const gutter = "px-6 md:px-12 lg:px-[6vw]";

const title = "Brand kit";
const description = "Download the Jaide logo, symbol, gradients, video call backgrounds and posters, and find the colours, typefaces and spacing rules that go with them.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: site.brandUrl },
  openGraph: { type: "website", locale: "en_IN", url: site.brandUrl, siteName: site.name, title, description, images: "/opengraph-image.jpg" },
  twitter: { card: "summary_large_image", title, description, images: "/opengraph-image.jpg" },
};

const sections = [
  { id: "logo", label: "Logo" },
  { id: "descriptor", label: "With descriptor" },
  { id: "symbol", label: "Symbol" },
  { id: "spacing", label: "Space and size" },
  { id: "colours", label: "Colours" },
  { id: "gradients", label: "Gradients" },
  { id: "typography", label: "Typography" },
  { id: "partnerships", label: "Partnerships" },
  { id: "stationery", label: "Stationery" },
  { id: "video-backgrounds", label: "Video backgrounds" },
  { id: "posters", label: "Posters" },
];

const symbols = [
  { file: "colour", label: "App icon", panel: "bg-tile text-ink", size: "w-32 md:w-40", width: 1000, height: 1000 },
  { file: "square", label: "Profile picture", panel: "bg-sand text-ink", size: "w-32 md:w-40", width: 1000, height: 1000 },
  { file: "ink", label: "Ink", panel: "bg-cream text-ink", size: "w-20 md:w-24", width: 497, height: 726 },
  { file: "white", label: "White", panel: "bg-ink text-white", size: "w-20 md:w-24", width: 497, height: 726 },
];

/* Keep in step with the colours in globals.css. */
const primary: Swatch[] = [
  { name: "Ink", hex: "#2a0a52", dark: true },
  { name: "White", hex: "#ffffff" },
  { name: "Purple", hex: "#8e2bf0", dark: true },
  { name: "Terracotta", hex: "#b5532b", dark: true },
];
const secondary: Swatch[] = [
  { name: "Indigo", hex: "#21178a", dark: true },
  { name: "Slate", hex: "#3d3b52", dark: true },
  { name: "Ember", hex: "#d2692f" },
  { name: "Peach", hex: "#ffd0a8" },
  { name: "Cream", hex: "#fef4e8" },
  { name: "Sand", hex: "#efeddc" },
];

const gradients = [
  { file: "glow", name: "Glow", span: "sm:col-span-3" },
  { file: "haze", name: "Haze", span: "sm:col-span-3" },
  { file: "violet", name: "Violet", span: "sm:col-span-2" },
  { file: "ember", name: "Ember", span: "sm:col-span-2" },
  { file: "dawn", name: "Dawn", span: "sm:col-span-2" },
];

const videoBackgrounds = ["Ink J", "Gradient slant", "White", "Terracotta A", "Sand and peach", "Purple D"];

/* One letter of the logo each, in order. */
const posters = [
  { letter: "J", label: "One team", line: "One team. Two disciplines. Zero seams." },
  { letter: "A", label: "Real work", line: "Real work for real businesses." },
  { letter: "I", label: "See it working", line: "See it working before you commit." },
  { letter: "D", label: "First call", line: "From first call to ongoing support." },
  { letter: "E", label: "Clear ranges", line: "Clear ranges. Clear boundaries." },
];

function Section({ id, title, body, children }: { id: string; title: string; body: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28">
      <div data-reveal className="mb-8 grid gap-x-12 gap-y-4 md:grid-cols-2 lg:mb-10">
        <h2 id={`${id}-title`} className="text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-ink md:text-5xl">
          {title}
        </h2>
        <p className="max-w-[46ch] leading-relaxed text-pretty">{body}</p>
      </div>
      {children}
    </section>
  );
}

/* The gap around the logo is half its height. All numbers are in the logo's own units: 2611 by 726. */
function ClearSpace() {
  return (
    <svg viewBox="-10 -10 3357 1472" role="img" aria-label="The Jaide logo inside a frame half its height away on every side" className="w-full max-w-2xl">
      <g fill="var(--color-terracotta-100)">
        <rect width="3337" height="363" />
        <rect y="1089" width="3337" height="363" />
        <rect y="363" width="363" height="726" />
        <rect x="2974" y="363" width="363" height="726" />
      </g>
      <g fill="none" stroke="var(--color-terracotta-600)" strokeWidth="1.5" strokeDasharray="6 5">
        <rect width="3337" height="1452" vectorEffect="non-scaling-stroke" />
        <rect x="363" y="363" width="2611" height="726" vectorEffect="non-scaling-stroke" />
      </g>
      <image href="/brand/logo/jaide-logo-ink.svg" x="363" y="363" width="2611" height="726" />
      <g fill="var(--color-terracotta-700)" fontSize="130" fontWeight="500" textAnchor="middle" dominantBaseline="central">
        <text x="1668" y="181">½ height</text>
        <text x="181" y="726">½</text>
        <text x="3155" y="726">½</text>
        <text x="1668" y="1270">½ height</text>
      </g>
    </svg>
  );
}

/* The same rule with a real partner, in colour. The Travways PNG is 460px wide, so max-w-md keeps it sharp on 2x screens. */
function TravwaysLockup() {
  return (
    <svg viewBox="0 0 6745 726" role="img" aria-label="Jaide and Travways Tours" className="w-full max-w-md">
      <image href="/brand/logo/jaide-logo-colour.svg" width="2611" height="726" />
      <path d="M2974 0V726" stroke="var(--color-ghost)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <image href="/clients/travways.png" x="3337" width="3408" height="726" />
    </svg>
  );
}

export default function BrandKitPage() {
  return (
    <SiteShell barAlwaysShown page="brand-kit" home={site.url}>
      <main>
        <div
          className={`${gutter} bg-[radial-gradient(120%_95%_at_50%_118%,#fbe9dc_0%,#f0a26a_16%,#d2692f_32%,#b5532b_46%,#9a3a8c_62%,var(--color-purple-500)_82%)] pt-32 pb-64 text-white lg:pt-40 lg:pb-72`}
        >
          <h1 className="text-6xl leading-none font-semibold tracking-[-0.045em] md:text-8xl">Brand kit</h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-snug text-pretty md:text-xl">
            Everything you need to show Jaide properly: the logo, symbol, colours, gradients and typefaces, ready to download.
          </p>
          <a
            href="/brand/jaide-brand-kit.zip"
            download
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-white px-6 font-medium text-ink outline-offset-4 outline-white transition hover:bg-peach"
          >
            Download all files (ZIP, 6 MB)
          </a>
        </div>

        <div className={`${gutter} grid grid-cols-[minmax(0,1fr)] gap-x-12 py-20 lg:grid-cols-[11rem_minmax(0,1fr)] lg:py-32`}>
          <SectionNav sections={sections} />
          <div className="space-y-24 lg:space-y-36">
            <Section
              id="logo"
              title="Logo"
              body="JAIDE in capitals is our main logo. Use the colour version on white, the ink version on other light backgrounds and the white version on dark ones."
            >
              <LogoPanel file="jaide-logo" name="Jaide logo" alt="Jaide logo" width={2611} height={726} />
            </Section>

            <Section
              id="descriptor"
              title="With descriptor"
              body="Use this one where people may be meeting us for the first time, such as posters, proposals and event boards. If the small line is hard to read, switch to the plain logo."
            >
              <LogoPanel
                file="jaide-logo-descriptor"
                name="Jaide logo with descriptor"
                alt="Jaide logo with the line Design & Technology Studio"
                width={2611}
                height={1135}
              />
            </Section>

            <Section
              id="symbol"
              title="Symbol"
              body="The J stands in for the logo where space is tight: app icons, favicons and social profiles. The profile picture has extra room around the J, so a circular crop never cuts it."
            >
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {symbols.map((s) => (
                  <li key={s.file} data-reveal className={`flex flex-col rounded-3xl p-5 md:p-7 ${s.panel}`}>
                    <div className="grid min-h-64 grow place-items-center md:min-h-80">
                      <Image src={`/brand/symbol/jaide-symbol-${s.file}.svg`} alt="" width={s.width} height={s.height} className={`h-auto ${s.size}`} />
                    </div>
                    <Downloads label={s.label} name={`Jaide symbol, ${s.label.toLowerCase()}`} files={svgAndPng(`/brand/symbol/jaide-symbol-${s.file}`)} />
                  </li>
                ))}
              </ul>
            </Section>

            <Section
              id="spacing"
              title="Space and size"
              body="Keep a gap of at least half the logo’s height clear on every side. Don’t stretch, tilt, outline or recolour it."
            >
              <div data-reveal className="grid items-center gap-10 rounded-3xl bg-surface p-5 md:p-10 xl:grid-cols-[minmax(0,1fr)_14rem] xl:gap-16">
                <ClearSpace />
                <dl className="grid grid-cols-2 gap-8 text-ink xl:grid-cols-1">
                  <div>
                    <dt className="text-sm text-muted">Smallest logo</dt>
                    <dd className="mt-1 font-medium">72 px or 20 mm wide</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">Smallest with descriptor</dt>
                    <dd className="mt-1 font-medium">200 px or 45 mm wide</dd>
                  </div>
                </dl>
              </div>
            </Section>

            <Section
              id="colours"
              title="Colours"
              body="Ink and white do most of the work. Purple and terracotta bring the energy, and the secondary colours support them. Select a colour to copy its HEX value."
            >
              <h3 className="mb-4 text-2xl font-semibold tracking-[-0.02em] text-ink">Primary</h3>
              <Swatches swatches={primary} className="grid-cols-2 md:min-h-96 md:grid-cols-[2fr_1fr_1fr_1fr]" />
              <h3 className="mt-12 mb-4 text-2xl font-semibold tracking-[-0.02em] text-ink">Secondary</h3>
              <Swatches swatches={secondary} className="grid-cols-2 md:grid-cols-3 xl:grid-cols-6" />
            </Section>

            <Section
              id="gradients"
              title="Gradients"
              body="Backgrounds built from the palette, for covers, slides and social posts. Put the white logo on Glow, Haze and Violet, and the ink logo on Ember and Dawn."
            >
              <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-6">
                {gradients.map((g) => (
                  <li key={g.file} data-reveal className={g.span}>
                    <div className="relative aspect-video overflow-hidden rounded-3xl">
                      <Image
                        src={`/brand/gradients/jaide-${g.file}-logo.jpg`}
                        alt={`${g.name} gradient with the Jaide logo`}
                        fill
                        sizes="(min-width: 640px) 40vw, 90vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="mt-1 text-ink">
                      <Downloads
                        label={g.name}
                        name={`${g.name} gradient`}
                        files={[
                          { href: `/brand/gradients/jaide-${g.file}-logo.jpg`, format: "With logo" },
                          { href: `/brand/gradients/jaide-${g.file}.jpg`, format: "Plain" },
                        ]}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Section>

            <Section
              id="typography"
              title="Typography"
              body="Geist carries headlines and reading text. Barlow Condensed is for short capitals: labels, poster lines and the company name. Both are free on Google Fonts."
            >
              <div className="space-y-2.5">
                <div data-reveal className="flex min-h-80 flex-col justify-between gap-12 rounded-3xl bg-tile p-5 text-ink md:min-h-96 md:p-10">
                  <p className="text-7xl leading-none font-semibold tracking-[-0.045em] md:text-9xl">Geist</p>
                  <TypeDetails use="Headlines and body" weights="Regular, Medium, SemiBold" href="https://fonts.google.com/specimen/Geist" name="Geist" />
                </div>
                <div data-reveal className="flex min-h-80 flex-col justify-between gap-12 rounded-3xl bg-ink p-5 text-white md:min-h-96 md:p-10">
                  <p className="font-display text-6xl leading-[0.9] font-bold uppercase md:text-9xl">Barlow Condensed</p>
                  <TypeDetails
                    use="Labels and short capitals"
                    weights="SemiBold, Bold"
                    href="https://fonts.google.com/specimen/Barlow+Condensed"
                    name="Barlow Condensed"
                  />
                </div>
              </div>
            </Section>

            <Section
              id="partnerships"
              title="Partnerships"
              body="Next to a partner, set both logos to the same height with a thin line between them. Leave half the logo’s height on each side of the line."
            >
              <LockupPanel />
              <div data-reveal className="mt-2.5 flex min-h-64 items-center justify-center rounded-3xl p-6 ring-1 ring-line ring-inset md:min-h-[28rem] md:p-16">
                <TravwaysLockup />
              </div>
            </Section>

            <Section
              id="stationery"
              title="Stationery"
              body="The letterhead, envelope, ID card and business card share an oversized J and one slanted edge. The colour logo stays on white and the white logo on ink or the gradient."
            >
              <Stationery />
            </Section>

            <Section
              id="video-backgrounds"
              title="Video call backgrounds"
              body="Six backgrounds at 1920 × 1080 for Zoom, Meet and Teams. The logo sits in the top corner, so you won’t cover it."
            >
              <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
                {videoBackgrounds.map((name, i) => (
                  <li key={name} data-reveal>
                    <Image
                      src={`/brand/video-backgrounds/jaide-video-background-${i + 1}.png`}
                      alt=""
                      width={1920}
                      height={1080}
                      sizes="(min-width: 1024px) 38vw, (min-width: 640px) 45vw, 90vw"
                      className={`h-auto w-full rounded-3xl ${name === "White" ? "ring-1 ring-line" : ""}`}
                    />
                    <div className="mt-1 text-ink">
                      <Downloads
                        label={name}
                        name={`${name} video call background`}
                        files={[{ href: `/brand/video-backgrounds/jaide-video-background-${i + 1}.png`, format: "PNG" }]}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Section>

            <Section
              id="posters"
              title="Posters"
              body="Five posters that spell JAIDE when they hang in a row. Each comes as an A3 poster and as a square post for Instagram."
            >
              <PosterRow heading="A3" folder="posters" width={2246} height={3174} />
              <PosterRow heading="Square" folder="social" width={1080} height={1080} className="mt-12" />
              <p className="mt-10 max-w-[56ch] leading-relaxed text-pretty">
                Need another format, or not sure how to use something? Write to{" "}
                <a
                  href={`mailto:${contact.email}`}
                  className="font-medium text-ink underline underline-offset-4 outline-offset-4 outline-ink hover:text-terracotta-600"
                >
                  {contact.email}
                </a>
                .
              </p>
            </Section>
          </div>
        </div>
      </main>
      <SiteFooter home={site.url} />
    </SiteShell>
  );
}

/* Five across on desktop. On smaller screens the row scrolls sideways to the screen edge, so the word stays in one line. */
function PosterRow({ heading, folder, width, height, className = "" }: { heading: string; folder: "posters" | "social"; width: number; height: number; className?: string }) {
  return (
    <div className={className}>
      <h3 className="mb-4 text-2xl font-semibold tracking-[-0.02em] text-ink">{heading}</h3>
      <ul className="-mx-6 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 md:-mx-12 md:scroll-px-12 md:px-12 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
        {posters.map((p) => {
          const src = `/brand/${folder}/jaide-${folder === "posters" ? "poster" : "post"}-${p.letter.toLowerCase()}.png`;
          return (
            <li key={p.letter} data-reveal className="w-[62vw] shrink-0 snap-start sm:w-[34vw] lg:w-auto">
              <Image
                src={src}
                alt={`Poster with a giant ${p.letter} and the line: ${p.line}`}
                width={width}
                height={height}
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 34vw, 62vw"
                className="h-auto w-full rounded-2xl"
              />
              <div className="mt-1 text-ink">
                <Downloads label={p.label} name={`${p.label}, ${heading}`} files={[{ href: src, format: "PNG" }]} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function TypeDetails({ use, weights, href, name }: { use: string; weights: string; href: string; name: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 text-sm">
      <p>
        <span className="block font-medium">{use}</span>
        {weights}
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name} on Google Fonts`}
        className="flex min-h-11 items-center font-medium underline underline-offset-4 outline-offset-4 outline-current hover:decoration-2"
      >
        Google Fonts
      </a>
    </div>
  );
}
