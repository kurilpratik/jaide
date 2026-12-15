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
} from "./content";
import { ClientLogos } from "./client-logos";
import { ContactForm } from "./contact-form";
import { SiteFooter } from "./site-footer";
import { SiteShell } from "./site-shell";
import { Wordmark } from "./wordmark";
import { WorkGallery } from "./work-gallery";

const gutter = "px-6 md:px-12 lg:px-[6vw]";
const panel = `relative ${gutter} py-24 lg:py-32`;

function Heading({ muted, strong, as: Tag = "h2" }: { muted: string; strong: string; as?: "h1" | "h2" }) {
  return (
    <Tag className="text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance md:text-5xl">
      <span className="block text-ghost">{muted}</span>
      <span className="block text-ink">{strong}</span>
    </Tag>
  );
}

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

// Button hovers. Vertical on purpose: a horizontal skew leaves it unchanged, so the two
// blocks of a button still match where they overlap.
const ctaGradient =
  "bg-[linear-gradient(to_bottom,var(--color-indigo-700),var(--color-purple-500))]";
const sandGradient = "bg-[linear-gradient(to_bottom,var(--color-sand),var(--color-peach))]";

const slantTones = {
  dark: { text: "text-white", fill: "bg-ink", layer: "", hoverFill: ctaGradient },
  sand: { text: "text-terracotta-700", fill: "bg-sand", layer: "", hoverFill: sandGradient },
  light: { text: "text-ink", fill: "bg-white group-hover:bg-sand", layer: "", hoverFill: "" },
  ghost: { text: "text-white", fill: "bg-white", layer: "opacity-20 transition-opacity group-hover:opacity-30", hoverFill: "" },
};

type SlantLink = { href: string; label: string; tone: keyof typeof slantTones };

/* Two buttons split by a slanted gap, the same construction as the footer cards: each is a
   straight block joined to a skewed one. The fade sits on the layer, so the overlap never shows. */
function SlantPair({ links, large = false }: { links: [SlantLink, SlantLink]; large?: boolean }) {
  const size = large ? "h-13 px-4 text-sm sm:h-15 sm:px-7 sm:text-lg lg:h-13 lg:px-6 lg:text-base" : "h-12 px-4 text-sm sm:px-5";
  return (
    <div className="flex gap-1.5">
      {links.map(({ href, label, tone }, i) => {
        const t = slantTones[tone];
        const [straight, slanted] = i === 0 ? ["left-0 rounded-l-xl", "right-0 rounded-r-xl"] : ["right-0 rounded-r-xl", "left-0 rounded-l-xl"];
        return (
          <a
            key={href}
            href={href}
            className={`group relative isolate inline-flex items-center rounded-xl font-medium whitespace-nowrap outline-offset-4 ${size} ${t.text}`}
          >
            <span aria-hidden className={`absolute inset-0 -z-10 ${t.layer}`}>
              <span className={`absolute inset-y-0 w-3/4 transition-colors ${straight} ${t.fill}`} />
              <span className={`absolute inset-y-0 w-1/2 -skew-x-12 transition-colors ${slanted} ${t.fill}`} />
            </span>
            {t.hoverFill && (
              <span
                aria-hidden
                className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <span className={`absolute inset-y-0 w-3/4 ${straight} ${t.hoverFill}`} />
                <span className={`absolute inset-y-0 w-1/2 -skew-x-12 ${slanted} ${t.hoverFill}`} />
              </span>
            )}
            {label}
          </a>
        );
      })}
    </div>
  );
}

function Hero() {
  return (
    <section
      id="top"
      data-panel
      className={`relative ${gutter} flex min-h-svh flex-col justify-between gap-12 pt-28 pb-12 lg:gap-10 lg:pb-[7vh]`}
    >
      <Wordmark />
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
        <h1 className="-ml-[0.04em] text-[13vw] leading-[0.98] font-semibold tracking-[-0.05em] text-balance text-neutral-900 sm:text-[10vw] lg:text-[min(4.5vw,10.125vh)] lg:whitespace-nowrap">
          {hero.lines[0]} <br className="hidden lg:block" />
          {hero.lines[1]}
        </h1>
        <div className="mt-6 lg:mt-0">
          <p className="max-w-[34ch] text-lg leading-snug text-pretty text-neutral-600">{hero.tagline}</p>
          <div className="mt-8 lg:mt-6">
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

function Services() {
  return (
    <section id="services" data-panel className={`${panel} flex flex-col gap-16 lg:gap-20`}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Heading muted="Three outcomes." strong={"One in\u2011house team."} />
        <div className="max-w-xl space-y-4 text-sm leading-relaxed">
          <p className="font-semibold text-ink">{about.kicker}</p>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <dl className="flex gap-8 pt-2">
            {about.stats.map((s) => (
              <div key={s.value}>
                <dt className="text-2xl font-semibold tracking-tight text-ink">{s.value}</dt>
                <dd className="mt-1 max-w-[9rem] text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-4">
        {services.items.map((s, i) => (
          <div key={s.title}>
            <Glyph i={i} />
            <h3 className="mt-5 font-semibold text-ink">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {s.points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <Dot />
                  {p}
                </li>
              ))}
            </ul>
            <a href="#contact" className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
              {s.cta} <Arrow />
            </a>
          </div>
        ))}
        <div>
          <Glyph i={3} />
          <h3 className="mt-5 font-semibold text-ink">{services.supportingTitle}</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {services.supporting.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" data-panel className="relative mt-12 py-24 pin:mt-32 pin:mb-24 pin:py-0">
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
          <article key={p.name} className="flex flex-col rounded-3xl bg-tile p-8">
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

function Faq() {
  return (
    <section id="faq" data-panel className={`${panel} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
      <div className="max-w-sm lg:sticky lg:top-32 lg:self-start">
        <Heading muted="Straight answers on" strong="pricing, ownership and support." />
      </div>
      <div className="divide-y divide-line border-y border-line">
        {faq.items.map((f, i) => (
          <details key={f.q} open={i === 0} className="faq-item group">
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
      className="relative bg-ink text-white pin:h-[220vh]"
    >
      <div className={`${gutter} relative flex min-h-svh flex-col justify-center py-32 pin:sticky pin:top-0 pin:h-screen pin:py-0`}>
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

function Process() {
  return (
    <section id="process" data-panel className={`${panel} flex flex-col gap-14`}>
      <Heading muted="From first call" strong="to ongoing support." />
      <ol className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-6">
        {process.steps.map((s, i) => (
          <li key={s.name} className="border-t border-line pt-6">
            <span className="text-sm font-semibold text-terracotta-600 tabular-nums">0{i + 1}</span>
            <h3 className="mt-3 text-lg font-semibold text-ink">{s.name}</h3>
            <p className="mt-2 text-sm leading-relaxed">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* Pricing cards pair up on desktop with the same slanted gap as SlantPair. The featured gradient
   is vertical so the two blocks match where they overlap. */
function Pricing() {
  return (
    <section id="pricing" data-panel className={`${panel} flex flex-col gap-14`}>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
        <div className="max-w-md">
          <Heading muted="Clear ranges." strong="Clear boundaries." />
          <p className="mt-5 text-sm leading-relaxed">{pricing.body}</p>
        </div>
        <aside className="rounded-2xl bg-tile p-6 lg:w-[24rem]">
          <p className="text-sm font-semibold text-ink">{global.title}</p>
          <p className="mt-2 text-sm leading-relaxed">{global.body}</p>
          <p className="mt-4 text-xs text-muted">{global.points.join(" · ")}</p>
        </aside>
      </div>
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-3">
        {pricing.items.map((p, i) => {
          const featured = i === 0;
          const left = i % 2 === 0;
          const fill = featured ? "bg-[linear-gradient(to_bottom,#d2692f,#b5532b_65%,#94421f)]" : "bg-tile";
          return (
            <article
              key={p.name}
              className={`relative isolate flex flex-col p-7 lg:min-h-72 lg:p-9 ${left ? "lg:pr-18" : "lg:pl-18"} ${featured ? "text-white" : ""}`}
            >
              <span aria-hidden className="absolute inset-0 -z-10">
                <span
                  className={`absolute inset-0 rounded-3xl ${left ? "lg:right-1/4 lg:rounded-r-none" : "lg:left-1/4 lg:rounded-l-none"} ${fill}`}
                />
                <span
                  className={`absolute inset-y-0 hidden w-1/2 -skew-x-12 lg:block ${left ? "right-0 rounded-r-3xl" : "left-0 rounded-l-3xl"} ${fill}`}
                />
              </span>
              <div className="flex items-start justify-between gap-4">
                <h3 className={`text-lg font-semibold ${featured ? "text-white" : "text-ink"}`}>{p.name}</h3>
                <span className="font-display text-lg font-bold opacity-30" aria-hidden>
                  J
                </span>
              </div>
              <p className={`mt-1 text-xs ${featured ? "text-white/75" : "text-muted"}`}>{p.unit}</p>
              <ul className="mt-6 space-y-2.5 text-sm">
                {p.notes.map((n) => (
                  <li key={n} className="flex gap-2.5">
                    <Dot className={featured ? "bg-white" : "bg-terracotta-600"} />
                    {n}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-end justify-between gap-3 pt-8">
                <p className={`text-lg font-semibold tracking-tight whitespace-nowrap ${featured ? "text-white" : "text-ink"}`}>
                  {p.price}
                </p>
                <a
                  href="#contact"
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition ${
                    featured ? "bg-white text-ink hover:bg-khaki-100" : "bg-ink text-white hover:bg-purple-700"
                  }`}
                >
                  Enquire
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      data-panel
      className={`${panel} grid gap-12 pb-32 lg:grid-cols-2 lg:items-center lg:gap-[5vw]`}
    >
      <div className="flex h-full flex-col justify-center gap-10">
        <div>
          <h2 className="text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance md:text-5xl">
            <span className="block text-ghost">Tell us what you need.</span>
            <span className="block text-ink">We will take it</span>
            <span className="block text-terracotta-600">from there.</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{getStarted.body}</p>
        </div>
        <div className="max-w-md rounded-2xl bg-tile p-6 text-sm">
          <p className="font-semibold text-ink">Prefer to talk now?</p>
          <p className="mt-1">Message us on WhatsApp for a quick answer, or walk us through your project on a call.</p>
          <div className="mt-5">
            <SlantPair
              links={[
                { href: contact.whatsapp, label: "WhatsApp", tone: "dark" },
                { href: contact.phoneHref, label: contact.phone, tone: "light" },
              ]}
            />
          </div>
          <a href={`mailto:${contact.email}`} className="mt-4 inline-block text-muted underline-offset-4 hover:underline">
            {contact.email}
          </a>
        </div>
      </div>
      <div className="rounded-3xl bg-ink p-7 shadow-2xl shadow-ink/20 md:p-9 lg:w-full lg:max-w-[30rem] lg:justify-self-end">
        <p className="text-xs font-medium tracking-[0.2em] text-khaki-400 uppercase">{getStarted.eyebrow}</p>
        <p className="mt-2 mb-6 text-xl font-semibold tracking-tight text-white">Get a Free Consultation</p>
        <ContactForm />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <SiteShell>
      <main>
        <Hero />
        <ClientLogos />
        <Work />
        <Services />
        <Manifesto />
        <Process />
        <Products />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
