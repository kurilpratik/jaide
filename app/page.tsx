import Image from "next/image";
import deepak from "../public/team/deepak.webp";
import devansh from "../public/team/devansh.webp";
import pratik from "../public/team/pratik.webp";
import roopali from "../public/team/roopali.webp";
import studio from "../public/contact/studio-haze.webp";
import {
  about,
  contact,
  faq,
  getStarted,
  global,
  hero,
  pricing,
  process,
  products,
  services,
  showProducts,
  team,
  teamIntro,
} from "./content";
import { ClientLogos } from "./client-logos";
import { PostFeature } from "./blog/post-links";
import { posts } from "./blog/posts";
import { ContactForm } from "./contact-form";
import { Heading } from "./heading";
import { SiteFooter } from "./site-footer";
import { SiteShell } from "./site-shell";
import { faqPage, JsonLd } from "./structured-data";
import { ctaGradient, SlantButton, SlantPair } from "./slant-pair";
import { Wordmark } from "./wordmark";
import { WorkGallery } from "./work-gallery";

const gutter = "px-6 md:px-12 lg:px-[6vw]";
const panel = `relative ${gutter} py-24 lg:py-32`;

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden>
      <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Dot({ className = "bg-terracotta-600" }: { className?: string }) {
  return <span className={`mt-[0.55em] size-1.5 shrink-0 rounded-full ${className}`} aria-hidden />;
}

const glyphs = [
  // split circle
  <path key="a" d="M10 2a8 8 0 0 0 0 16V2Zm2 0v16a8 8 0 0 0 0-16Z" />,
  // four-point spark
  <path key="b" d="M10 1.5c.7 4.8 3.7 7.8 8.5 8.5-4.8.7-7.8 3.7-8.5 8.5-.7-4.8-3.7-7.8-8.5-8.5 4.8-.7 7.8-3.7 8.5-8.5Z" />,
  // stacked bars
  <path key="c" d="M2 3h16v4H2zM2 8.5h10v4H2zM2 14h16v4H2z" />,
  // quarter
  <path key="d" d="M3 3h6a8 8 0 0 1 8 8v6H3V3Z" />,
];

function Glyph({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 20 20" className="size-6 fill-terracotta-600" aria-hidden>
      {glyphs[i % glyphs.length]}
    </svg>
  );
}

/* Circled arrow set like a letter of the headline. One unit is 1/1000 em, and the 116 line weight sits
   between Geist Semibold's stems (128) and horizontals (104). The arrow is an outline with a thin
   round-joined stroke, which softens its corners without fully rounding the ends.
   It drops out of the ring and returns from the top on a loop (arrow-drop in globals.css). */
function DownArrow() {
  return (
    <svg viewBox="0 0 880 880" className="inline-block size-[0.88em] align-[-0.095em]" fill="none" stroke="currentColor" aria-hidden>
      <circle cx="440" cy="440" r="382" strokeWidth="116" />
      <clipPath id="arrow-ring">
        <circle cx="440" cy="440" r="325" />
      </clipPath>
      <g clipPath="url(#arrow-ring)">
        <path
          d="M398 238L398 475L290 367L231 426L440 635L649 426L590 367L482 475L482 238Z"
          fill="currentColor"
          strokeWidth="32"
          strokeLinejoin="round"
          className="motion-safe:animate-arrow-drop"
        />
      </g>
    </svg>
  );
}

function Hero() {
  const lastWord = hero.lines[1].lastIndexOf(" ") + 1;
  return (
    <section
      id="top"
      data-panel
      className={`relative ${gutter} flex min-h-svh flex-col justify-between gap-8 pb-8 md:gap-12 md:pb-12 lg:gap-10 lg:pb-[7vh]`}
    >
      <Wordmark />
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
        <h1 className="motion-safe:animate-rise -ml-[0.04em] text-[13vw] leading-[0.98] font-semibold tracking-[-0.05em] text-balance text-neutral-900 sm:text-[10vw] lg:text-[min(4.5vw,10.125vh)] lg:leading-[1.06] lg:whitespace-nowrap">
          {hero.lines[0]} <br className="hidden lg:block" />
          {/* The arrow stays on the same line as the last word. */}
          {hero.lines[1].slice(0, lastWord)}
          <span className="whitespace-nowrap">
            {hero.lines[1].slice(lastWord)}
            <a
              href="#work"
              aria-label="Scroll to our work"
              className="ml-[0.16em] rounded-full text-terracotta-400 outline-offset-4 transition-colors hover:text-terracotta-600"
            >
              <DownArrow />
            </a>
          </span>
        </h1>
        <div className="mt-6 lg:mt-0">
          <p className="motion-safe:animate-rise max-w-[34ch] text-lg leading-snug text-pretty text-neutral-600 [--rise-delay:120ms]">{hero.tagline}</p>
          <div className="motion-safe:animate-rise mt-8 [--rise-delay:240ms] lg:mt-6">
            <SlantPair
              large
              links={[
                { href: "#contact", label: "Get a Free Consultation", tone: "dark" },
                { href: "#work", label: "See our work", tone: "sand" },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const servicePanels = [
  { fill: "bg-sand", title: "text-ink", text: "text-body" },
  { fill: "bg-ink", title: "text-white", text: "text-white/85" },
  { fill: "bg-terracotta-600", title: "text-white selection:bg-white selection:text-terracotta-600", text: "text-white selection:bg-white selection:text-terracotta-600" },
];

/* Three panels split by slanted gaps on desktop, built like SlantPair: the outer two join a
   straight block to a skewed one, and the middle one is skewed on both sides. */
function Services() {
  const last = services.items.length - 1;
  return (
    <section id="services" data-panel className={panel}>
      <h2 className="sr-only">{services.label}</h2>
      <div className="grid gap-2.5 lg:grid-cols-3">
        {services.items.map((s, i) => {
          const tone = servicePanels[i];
          return (
            <div
              key={s.title}
              data-reveal
              className={`relative isolate flex flex-col justify-between gap-12 p-7 md:p-10 lg:min-h-[min(64vh,40rem)] lg:py-10 lg:pr-10 ${i === 0 ? "lg:pl-10" : "lg:pl-14 xl:pl-16"}`}
            >
              <span aria-hidden className={`absolute inset-0 -z-10 rounded-3xl lg:hidden ${tone.fill}`} />
              <span aria-hidden className="absolute inset-0 -z-10 hidden lg:block">
                {i === 0 && <span className={`absolute inset-y-0 left-0 w-1/2 rounded-l-3xl ${tone.fill}`} />}
                {i === last && <span className={`absolute inset-y-0 right-0 w-1/2 rounded-r-3xl ${tone.fill}`} />}
                <span
                  className={`absolute inset-y-0 -skew-x-6 rounded-3xl ${i === 0 ? "right-0 w-3/4" : i === last ? "left-0 w-3/4" : "inset-x-0"} ${tone.fill}`}
                />
              </span>
              <div>
                <h3 className={`text-5xl leading-none font-semibold tracking-[-0.045em] md:text-6xl lg:text-[3.9vw] ${tone.title}`}>
                  {s.title}.
                </h3>
                <p className={`mt-5 max-w-[32ch] leading-relaxed text-pretty ${tone.text}`}>{s.body}</p>
              </div>
              <ul className={`space-y-2 text-xl leading-snug font-medium tracking-[-0.015em] xl:text-2xl ${tone.title}`}>
                {s.includes.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div data-reveal className="mt-8 flex flex-col items-start gap-6 lg:mt-10">
        <p className="max-w-[54ch] text-lg leading-snug text-pretty text-ink">{services.note}</p>
        <SlantButton large href="#contact" label={services.cta} tone="dark" />
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" data-panel className="relative mt-12 pt-24 pin:mt-32 pin:mb-24 pin:pt-0">
      <WorkGallery>
        <div className="shrink-0 pin:whitespace-nowrap"><Heading muted="Real work for" strong="real businesses." /></div>
      </WorkGallery>
    </section>
  );
}

function Products() {
  return (
    <section id="products" data-panel className={`${panel} flex flex-col gap-14`}>
      <Heading muted="See it working" strong="before you commit." />
      <div className="grid gap-5 md:grid-cols-3">
        {products.items.map((p, i) => (
          <article key={p.name} data-reveal className="flex flex-col rounded-3xl bg-tile p-8">
            <Glyph i={i + 1} />
            <h3 className="mt-6 text-lg font-semibold text-ink">{p.name}</h3>
            <p className="mt-2 text-sm leading-relaxed">{p.body}</p>
            <a href="#contact" className="group mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium text-ink">
              Request a demo <Arrow />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

const portraits = { devansh, pratik, deepak, roopali };

// Lifts the lower pair by 40% of a photo's height. Margins are measured in widths, so 40% x 1191/1086.
const lowerRow = "md:row-start-2 md:-mt-[43.87%]";

/* From tablet up, the first two people take the left half of one row and the next two the right half of the row below. */
function Team() {
  return (
    <section id="team" data-panel className={`${panel} bg-cream flex flex-col gap-12 md:gap-16 lg:gap-24`}>
      <div data-reveal className="grid gap-x-4 gap-y-6 md:grid-cols-4 lg:gap-x-5">
        <h2 className="flex gap-[0.25em] text-5xl leading-none font-semibold tracking-[-0.035em] text-ink md:col-span-2 md:grid md:grid-cols-2 md:gap-x-4 lg:gap-x-5 lg:text-7xl">
          <span>Jaide</span> <span>Lineup</span>
        </h2>
        <p className="max-w-sm leading-snug text-ink md:col-span-2 md:max-w-52 md:justify-self-end lg:max-w-sm">{teamIntro}</p>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 lg:gap-x-5">
        {team.map((m, i) => (
          <li key={m.name} data-reveal className={["", "", `md:col-start-3 ${lowerRow}`, `md:col-start-4 ${lowerRow}`][i]}>
            <div className="relative aspect-[1086/1191] overflow-hidden bg-sand">
              <Image
                src={portraits[m.photo]}
                alt={`Portrait of ${m.name}`}
                fill
                sizes="(min-width: 768px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="leading-snug font-medium text-ink">{m.name}</h3>
                <p className="mt-0.5 text-sm leading-snug text-muted">{m.title}</p>
              </div>
              {m.linkedin && (
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.name} on LinkedIn`}
                  className="-mt-2.5 -mr-3.5 grid size-11 shrink-0 place-items-center text-ink transition-colors hover:text-terracotta-600 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                  </svg>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Blog() {
  return (
    <section id="blog" data-panel className={`${panel} flex flex-col gap-14`}>
      <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
        <Heading muted="Before you build," strong="read this." />
        <SlantButton href="/blog" label="Read all posts" tone="sand" />
      </div>
      <PostFeature posts={posts} />
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" data-panel className={`${panel} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
      <div className="max-w-sm lg:sticky lg:top-32 lg:self-start">
        <Heading muted="Straight answers on" strong="pricing, ownership and support." />
      </div>
      <div className="divide-y divide-line border-y border-line">
        {faq.items.map((f, i) => (
          <details key={f.q} data-reveal open={i === 0} className="faq-item group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
              <h3 className="text-2xl leading-tight font-bold tracking-[-0.02em] text-balance text-black md:text-3xl">{f.q}</h3>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="mt-0.5 size-7 shrink-0 text-black transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none md:mt-1"
                aria-hidden
              >
                <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </summary>
            <p className="max-w-prose pr-6 pb-8 text-base leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Manifesto() {
  const lines = about.title.split(/(?<=\.)\s+/);
  const steps = lines.length + 1;
  const reveal = (i: number) => ({ opacity: `clamp(0.22, calc(var(--p, 1) * ${steps} * 1.15 - ${i}), 1)` });
  return (
    <section
      id="about"
      data-panel
      className="relative bg-ink text-white hold:h-[340vh]"
    >
      <div className={`${gutter} relative flex min-h-svh flex-col justify-center py-32 hold:sticky hold:top-0 hold:h-lvh hold:py-0`}>
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(120%_95%_at_50%_118%,#fbe9dc_0%,#f0a26a_16%,#d2692f_32%,#b5532b_46%,#9a3a8c_62%,var(--color-purple-500)_82%)]"
          style={{ opacity: "var(--p, 1)" }}
        />
        <div className="relative">
          <h2 className="text-5xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-6xl lg:text-[4.4vw]">
            {lines.map((line, i) => (
              <span key={line} className="block transition-opacity duration-150" style={reveal(i)}>
                {line}
              </span>
            ))}
          </h2>
          <div className="mt-10 max-w-lg" style={reveal(lines.length)}>
            <p className="text-lg leading-relaxed text-white/85">{about.promise}</p>
            <div className="mt-8">
              <SlantPair
                links={[
                  { href: "#contact", label: "Get a Free Consultation", tone: "light" },
                  { href: "#work", label: "See our work", tone: "ghost" },
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* One length of pipe. The two ends are straight, every joint is slanted: sideways on desktop,
   downwards on phones, where the pipe runs along the left edge. */
function PipeSegment({ i, fill }: { i: number; fill: string }) {
  const first = i === 0;
  const last = i === process.steps.length - 1;
  return (
    <span aria-hidden className="absolute inset-0">
      {first && <span className={`absolute inset-x-0 top-0 h-3/4 rounded-t-xl lg:inset-y-0 lg:right-auto lg:h-auto lg:w-3/4 lg:rounded-l-xl lg:rounded-tr-none ${fill}`} />}
      {last && <span className={`absolute inset-x-0 bottom-0 h-3/4 rounded-b-xl lg:inset-y-0 lg:left-auto lg:h-auto lg:w-3/4 lg:rounded-r-xl lg:rounded-bl-none ${fill}`} />}
      <span
        className={`absolute inset-x-0 -skew-y-12 lg:inset-y-0 lg:skew-y-0 lg:-skew-x-12 ${
          first ? "top-1/2 bottom-0 rounded-b-xl lg:right-0 lg:left-1/2 lg:rounded-r-xl lg:rounded-bl-none" : last ? "top-0 bottom-1/2 rounded-t-xl lg:right-1/2 lg:left-0 lg:rounded-l-xl lg:rounded-tr-none" : "inset-y-0 rounded-xl lg:inset-x-0"
        } ${fill}`}
      />
    </span>
  );
}

/* A pipeline. On desktop each segment fills as the list's --p passes its --at, so a slightly deeper
   neutral runs left to right while scrolling. Elsewhere it is simply full. */
function Process() {
  return (
    <section id="process" data-panel className={`${panel} flex flex-col gap-14`}>
      <Heading muted="From first call" strong="to ongoing support." />
      <ol data-progress className="grid gap-1.5 lg:grid-cols-5">
        {process.steps.map((s, i) => (
          <li
            key={s.name}
            data-reveal
            style={{ "--at": 0.15 + i * 0.1 } as React.CSSProperties}
            className="grid grid-cols-[3rem_1fr] grid-rows-[auto_1fr] gap-x-5 [--on:1] lg:grid-cols-[auto_1fr] lg:grid-rows-[4rem_auto] lg:gap-x-3 pin:[--on:clamp(0,(var(--p,1)-var(--at))*1000,1)]"
          >
            <span className="relative col-start-1 col-end-2 row-start-1 row-end-3 lg:col-end-3 lg:row-end-2">
              <PipeSegment i={i} fill="bg-tile" />
              <span
                aria-hidden
                className="absolute inset-0 pin:transition-[clip-path] pin:duration-700 pin:ease-[cubic-bezier(0.3,0.2,0.1,1)] pin:[--x:calc(var(--on)*120%-10%)] pin:[clip-path:polygon(-10%_0,var(--x)_0,calc(var(--x)-0.85rem)_100%,-10%_100%)]"
              >
                <PipeSegment i={i} fill="bg-[#e7e5de]" />
              </span>
            </span>
            <span className="relative col-start-1 row-start-1 pt-5 text-center text-sm font-semibold tabular-nums lg:self-center lg:pt-0 lg:pl-6">
              0{i + 1}
            </span>
            <h3 className="relative col-start-2 row-start-1 pt-4 text-lg font-semibold text-ink lg:self-center lg:pt-0">
              {s.name}
            </h3>
            <p className="col-start-2 col-end-3 row-start-2 mt-1 pb-8 text-sm leading-relaxed lg:col-start-1 lg:mt-5 lg:pr-4 lg:pb-0 lg:pl-6">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const pricingFills = ["bg-[linear-gradient(to_bottom,#d2692f,#b5532b_65%,#94421f)]", ctaGradient];

// Starts 40% of its height higher, partly behind the card above, until the grid's --p passes 0.6. Then slides down into place.
const slideFromAbove =
  "pin:[--tuck:calc(1-clamp(0,(var(--p,1)-0.6)*1000,1))] pin:[transform:translateY(calc(var(--tuck)*-40%))_scale(calc(1-var(--tuck)*0.03))] pin:transition-transform pin:duration-1000 pin:ease-[cubic-bezier(0.3,0.2,0.1,1)]";

// Same order as global.points: laptop, clock, rupee and dollar signs.
const globalIcons = [
  <path key="remote" d="M6 5h12a1.5 1.5 0 0 1 1.5 1.5V16h-15V6.5A1.5 1.5 0 0 1 6 5ZM2 19h20" />,
  <path key="time" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2" />,
  <path key="currency" d="M2 5.5h8M2 9h8M2 5.5h2.5a3.5 3.5 0 0 1 0 7H2l6 6M21.5 8.2c-.5-1.4-1.8-2.2-3.5-2.2-2 0-3.5 1-3.5 2.8 0 4.2 7.3 2 7.3 6.2 0 1.9-1.6 3-3.8 3-1.9 0-3.3-.9-3.8-2.5M18 4v16" />,
];

// Shown only while the section's USD radio is checked, and the reverse.
const usdOnly = "hidden group-has-[[value=usd]:checked]/pricing:inline";
const inrOnly = "group-has-[[value=usd]:checked]/pricing:hidden";

/* Two radios drawn like SlantPair. The section reads the checked one in CSS, so this needs no script. */
function CurrencySwitch() {
  return (
    <fieldset>
      <legend className="sr-only">Show prices in</legend>
      <div className="flex gap-1.5">
        {[
          { value: "inr", label: "₹ INR", straight: "left-0 rounded-l-xl", slanted: "right-0 rounded-r-xl" },
          { value: "usd", label: "$ USD", straight: "right-0 rounded-r-xl", slanted: "left-0 rounded-l-xl" },
        ].map((c) => {
          const fill = "bg-tile transition-colors group-hover/currency:bg-sand group-has-checked/currency:bg-ink";
          return (
            <label
              key={c.value}
              className="group/currency relative isolate flex h-12 w-26 cursor-pointer items-center justify-center rounded-xl text-sm font-medium text-ink outline-offset-4 outline-ink transition-colors has-checked:text-white has-focus-visible:outline-2"
            >
              <input type="radio" name="currency" value={c.value} defaultChecked={c.value === "inr"} className="sr-only" />
              <span aria-hidden className={`absolute inset-y-0 -z-10 w-3/4 ${c.straight} ${fill}`} />
              <span aria-hidden className={`absolute inset-y-0 -z-10 w-1/2 -skew-x-12 ${c.slanted} ${fill}`} />
              {c.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/* Pricing cards pair up on desktop with the same slanted gap as SlantPair. The gradients are
   vertical so the two blocks of a card match where they overlap. */
function Pricing() {
  return (
    <section id="pricing" data-panel className={`group/pricing ${panel} flex flex-col gap-14`}>
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Heading muted="Clear ranges." strong="Clear boundaries." />
          <p data-reveal className="mt-5 text-sm leading-relaxed">{pricing.body}</p>
        </div>
        <CurrencySwitch />
      </div>
      <div data-progress className="isolate grid gap-4 lg:auto-rows-fr lg:grid-cols-2 lg:gap-3">
        {pricing.items.map((p, i) => {
          const featured = i < pricingFills.length;
          const left = i % 2 === 0;
          const fill = pricingFills[i] ?? "bg-tile";
          return (
            <article
              key={p.name}
              data-reveal="stacked"
              className={`relative isolate flex flex-col p-7 lg:min-h-72 lg:p-9 ${left ? "lg:pr-18" : "lg:pl-18"} ${featured ? "z-10 text-white" : slideFromAbove} ${i === 0 ? "selection:bg-white selection:text-terracotta-600" : ""}`}
            >
              <span aria-hidden className="absolute inset-0 -z-10">
                <span
                  className={`absolute inset-0 rounded-3xl ${left ? "lg:right-1/4 lg:rounded-r-none" : "lg:left-1/4 lg:rounded-l-none"} ${fill}`}
                />
                <span
                  className={`absolute inset-y-0 hidden w-1/2 -skew-x-12 lg:block ${left ? "right-0 rounded-r-3xl" : "left-0 rounded-l-3xl"} ${fill}`}
                />
              </span>
              <h3 className={`text-lg font-semibold ${featured ? "text-white" : "text-ink"}`}>{p.name}</h3>
              <p className={`mt-1 text-xs ${featured ? "text-white/75" : "text-muted"}`}>{p.unit}</p>
              <ul className="mt-6 space-y-2.5 text-sm">
                {p.notes.map((n) => (
                  <li key={n} className="flex gap-2.5">
                    <Dot className={featured ? "bg-white" : "bg-terracotta-600"} />
                    {n}
                  </li>
                ))}
              </ul>
              <p className={`mt-auto pt-8 text-lg font-semibold tracking-tight whitespace-nowrap ${featured ? "text-white" : "text-ink"}`}>
                <span className={inrOnly}>{p.price.inr}</span>
                <span className={usdOnly}>{p.price.usd}</span>
              </p>
            </article>
          );
        })}
      </div>
      <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <h3 data-reveal className="text-2xl leading-[1.1] font-semibold tracking-[-0.03em] md:text-3xl">
          <span className="block text-ghost">{global.title.muted}</span>
          <span className="block text-ink">{global.title.strong}</span>
        </h3>
        <ul className="grid gap-6 sm:grid-cols-3 sm:gap-8">
          {global.points.map((p, i) => (
            <li key={p.name} data-reveal>
              <svg
                viewBox="0 0 24 24"
                className="-ml-0.5 size-8 fill-none stroke-ink stroke-1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {globalIcons[i]}
              </svg>
              <p className="mt-4 font-semibold text-ink">{p.name}</p>
              <p className="mt-1.5 text-sm leading-relaxed">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

/* The motion blur, glow and toning are baked into the photo. Only the grain is separate,
   so it stays the same size on every screen. Everything sits along the bottom, below the faces. */
function Contact() {
  return (
    <section
      id="contact"
      data-panel
      className={`relative isolate ${gutter} flex min-h-svh flex-col justify-end gap-8 overflow-hidden pt-[44svh] pb-6 md:pb-10 lg:pt-28`}
    >
      <Image src={studio} alt="" fill sizes="(max-aspect-ratio: 4/3) 134vh, 100vw" className="-z-20 object-cover object-[17%_25%] lg:object-[50%_32%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(0_0_0/0.7),rgb(0_0_0/0.4)_40%,transparent_65%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[url(/contact/grain.webp)] bg-size-[170px]" />

      <div className="flex flex-col gap-8 text-white lg:flex-row lg:items-end lg:justify-between">
        <div data-reveal>
          <h2 className="text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance md:text-5xl lg:text-6xl">
            Tell us what you need. <br className="hidden sm:block" />
            We will take it from there.
          </h2>
          <p className="mt-4 text-lg leading-snug text-white/90">{getStarted.body}</p>
        </div>
        <div data-reveal className="shrink-0">
          <SlantPair
            links={[
              { href: contact.whatsapp, label: "WhatsApp", tone: "whatsapp", icon: <WhatsAppIcon /> },
              { href: contact.phoneHref, label: contact.phone, tone: "ghost" },
            ]}
          />
          <a href={`mailto:${contact.email}`} className="mt-3 inline-block py-1 font-medium underline-offset-4 hover:underline">
            {contact.email}
          </a>
        </div>
      </div>

      <div data-reveal>
        <ContactForm />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <SiteShell>
      <JsonLd data={faqPage} />
      <main>
        <Hero />
        <Work />
        <ClientLogos />
        <Services />
        <Manifesto />
        {showProducts && <Products />}
        <Pricing />
        <Process />
        <Team />
        <Blog />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
