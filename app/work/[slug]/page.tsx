import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../site-footer";
import { SiteShell } from "../../site-shell";
import { SlantPair } from "../../slant-pair";
import { site } from "../../content";
import { businessId, JsonLd } from "../../structured-data";
import { projects } from "../projects";

const gutter = "px-6 md:px-12 lg:px-[6vw]";

// Everything on the page depends on the slug, so there is no shared shell to prefetch. Every project is prerendered at build.
export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.name}: ${project.service}`;
  const url = `/work/${project.slug}`;
  return {
    title,
    description: project.body,
    alternates: { canonical: url },
    openGraph: { type: "article", locale: "en_IN", url, siteName: site.name, title, description: project.body },
    twitter: { card: "summary_large_image", title, description: project.body },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const medium = project.medium ?? "website";
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { label: "Client", value: [project.client] },
    { label: "Type of work", value: project.tags },
    { label: "Location", value: [project.location] },
  ];

  const url = `${site.url}/work/${project.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: `${project.name} ${medium}`,
        description: project.body,
        url,
        image: `${url}/opengraph-image`,
        keywords: project.tags.join(", "),
        creator: { "@id": businessId },
        sourceOrganization: { "@id": businessId },
        about: { "@type": "Organization", name: project.client, url: project.href },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/#work` },
          { "@type": "ListItem", position: 3, name: project.name, item: url },
        ],
      },
    ],
  };

  return (
    <SiteShell barAlwaysShown>
      <JsonLd data={structuredData} />
      <main>
        <section className={`${gutter} pt-32 pb-14 lg:pt-40 lg:pb-20`}>
          <h1 className="motion-safe:animate-slant-wipe -ml-[0.04em] w-fit text-[clamp(2.75rem,5.6vw,6.5rem)] leading-none font-semibold tracking-[-0.05em] text-balance text-ink">
            {project.name}
          </h1>
          <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-2 lg:gap-[6vw]">
            <div>
              <p className="motion-safe:animate-settle max-w-[46ch] [--rise-delay:250ms] text-lg leading-relaxed text-pretty md:text-xl">{project.body}</p>
              <div className="motion-safe:animate-settle mt-8 [--rise-delay:340ms]">
                <SlantPair
                  links={
                    project.href
                      ? [
                          { href: project.href, label: project.linkLabel ?? "Open the website", tone: "dark" },
                          { href: "/#contact", label: "Start a project", tone: "sand" },
                        ]
                      : [
                          { href: "/#contact", label: "Start a project", tone: "dark" },
                          { href: "/#work", label: "See more work", tone: "sand" },
                        ]
                  }
                />
              </div>
            </div>
            <dl className="grid content-start gap-x-8 gap-y-6 sm:grid-cols-3">
              {facts.map((f, i) => (
                <div
                  key={f.label}
                  style={{ "--rise-delay": `${300 + i * 90}ms` } as React.CSSProperties}
                  className="motion-safe:animate-settle"
                >
                  <dt className="text-sm text-muted">{f.label}</dt>
                  {f.value.map((v) => (
                    <dd key={v} className="mt-1 font-medium text-ink">
                      {v}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          style={{ backgroundColor: project.color }}
          className={`${gutter} py-16 md:py-24 ${project.dark ? "text-white" : "text-ink"}`}
        >
          <h2 data-reveal className="max-w-[24ch] text-3xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance md:text-5xl lg:text-[3.4vw]">
            {project.statement}
          </h2>
          <div className={`relative mt-12 md:mt-20 ${project.mobile ? "pb-[12%] md:pb-[6%]" : ""}`}>
            <Image
              src={project.desktop}
              alt={project.desktopAlt ?? `${project.name} website homepage`}
              preload
              data-reveal="grow"
              sizes={project.mobile ? "(min-width: 768px) 76vw, 90vw" : "90vw"}
              className={`h-auto w-full rounded-xl shadow-2xl ring-1 shadow-black/25 ring-white/15 md:rounded-2xl ${project.mobile ? "md:w-[86%]" : ""}`}
            />
            {project.mobile && (
              <Image
                src={project.mobile}
                alt={project.mobileAlt ?? `${project.name} website on a phone`}
                sizes="(min-width: 768px) 20vw, 27vw"
                className="phone-drift absolute right-0 bottom-0 h-auto w-[28%] rounded-xl shadow-2xl ring-4 shadow-black/40 ring-neutral-800 md:w-[22%] md:rounded-3xl md:ring-6"
              />
            )}
          </div>
        </section>

        <section aria-label={`Selected sections of the ${medium}`} className={`${gutter} py-20 lg:py-32`}>
          <div className="grid gap-x-5 gap-y-14 md:grid-cols-2 lg:gap-y-20">
            {project.shots.map((shot) => (
              <figure key={shot.title} data-reveal className={shot.wide ? "md:col-span-2" : ""}>
                <Image
                  src={shot.image}
                  alt={`${shot.title} on the ${project.name} ${medium}`}
                  sizes={shot.wide ? "90vw" : "(min-width: 768px) 45vw, 90vw"}
                  className="aspect-[1.4] h-auto w-full rounded-xl object-cover object-top ring-1 ring-ink/10 md:rounded-2xl"
                />
                <figcaption className={`mt-5 ${shot.wide ? "md:grid md:grid-cols-2 md:gap-5" : ""}`}>
                  <h3 className="text-xl font-semibold tracking-tight text-ink md:text-2xl">{shot.title}</h3>
                  <p className={`max-w-[48ch] leading-relaxed text-pretty ${shot.wide ? "mt-2 md:mt-0.5" : "mt-2"}`}>{shot.body}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <nav aria-label="Next project" className={`${gutter} pb-24 lg:pb-32`}>
          <Link
            href={`/work/${next.slug}`}
            data-reveal
            className="group grid items-center gap-8 border-t border-line pt-10 outline-offset-8 md:grid-cols-2 lg:pt-14"
          >
            <span>
              <span className="block text-muted">Next project</span>
              <span className="mt-2 block text-3xl leading-none font-semibold tracking-[-0.035em] text-balance text-ink transition-colors group-hover:text-terracotta-600 md:text-5xl lg:text-[3.4vw]">
                {next.name}
              </span>
            </span>
            <Image
              src={next.desktop}
              alt=""
              sizes="(min-width: 768px) 45vw, 90vw"
              className="aspect-[1.6] h-auto w-full rounded-xl object-cover object-top ring-1 ring-ink/10 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.015] md:rounded-2xl"
            />
          </Link>
        </nav>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
