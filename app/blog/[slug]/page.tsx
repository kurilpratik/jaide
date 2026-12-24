import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "../../content";
import { SiteFooter } from "../../site-footer";
import { SiteShell } from "../../site-shell";
import { SlantPair } from "../../slant-pair";
import { businessId, JsonLd } from "../../structured-data";
import { PostRows } from "../post-links";
import { author, formatDate, posts, readingTime, sectionId, tones } from "../posts";

const gutter = "px-6 md:px-12 lg:px-[6vw]";

// As on project pages: everything depends on the slug, and every post is prerendered at build.
export const instant = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  const { title, summary: description } = post;
  const url = `/blog/${slug}`;
  return {
    title,
    description,
    authors: [{ name: author.name, url: author.linkedin }],
    alternates: { canonical: url },
    openGraph: { type: "article", locale: "en_IN", url, siteName: site.name, title, description, publishedTime: post.date, authors: [author.linkedin], section: post.topic },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const post = posts[index];
  const tone = tones[post.tone];
  const more = [...posts.slice(index + 1), ...posts.slice(0, index)].slice(0, 2);

  const facts = [
    { label: "Author", value: author.name },
    { label: "Topic", value: post.topic },
    { label: "Published", value: <time dateTime={post.date}>{formatDate(post.date)}</time> },
    { label: "Length", value: readingTime(post) },
  ];

  const url = `${site.url}/blog/${post.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: post.title,
        description: post.summary,
        url,
        mainEntityOfPage: url,
        image: `${url}/opengraph-image`,
        datePublished: post.date,
        articleSection: post.topic,
        inLanguage: "en-IN",
        author: {
          "@type": "Person",
          name: author.name,
          jobTitle: author.role,
          description: author.bio,
          url: author.linkedin,
          sameAs: author.linkedin,
          worksFor: { "@id": businessId },
        },
        publisher: { "@id": businessId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <SiteShell barAlwaysShown page="blog">
      <JsonLd data={structuredData} />
      <main>
        <article>
          <header className={`${gutter} pt-32 pb-12 lg:pt-44 lg:pb-16 ${tone.fill}`}>
            <h1
              className={`motion-safe:animate-slant-wipe -ml-[0.04em] max-w-[16ch] text-[clamp(2.75rem,6.4vw,7rem)] leading-none font-semibold tracking-[-0.05em] text-balance ${tone.title}`}
            >
              {post.title}
            </h1>
            <div className={`mt-10 grid gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-[6vw] ${tone.text}`}>
              <p className="motion-safe:animate-settle max-w-[46ch] text-lg leading-relaxed text-pretty [--rise-delay:250ms] md:text-xl">
                {post.summary}
              </p>
              <dl className="motion-safe:animate-settle flex flex-wrap content-end gap-x-10 gap-y-5 [--rise-delay:340ms] lg:justify-end">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-sm">{f.label}</dt>
                    <dd className={`mt-1 font-medium ${tone.title}`}>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </header>

          <div className={`${gutter} grid gap-12 py-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-28`}>
            <nav aria-label="In this post" className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-sm text-muted">In this post</p>
              <ul className="mt-2">
                {post.sections.map((s) => (
                  <li key={s.heading}>
                    <a
                      href={`#${sectionId(s.heading)}`}
                      className="inline-block py-2.5 leading-snug font-medium text-ink underline-offset-4 hover:text-terracotta-600 hover:underline lg:py-1.5"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="max-w-[62ch] text-lg leading-relaxed text-pretty">
              <p className="text-xl leading-relaxed text-ink md:text-2xl md:leading-normal">{post.intro}</p>
              {post.sections.map((s) => (
                <section key={s.heading} className="mt-14">
                  <h2
                    id={sectionId(s.heading)}
                    className="scroll-mt-28 text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink md:text-4xl"
                  >
                    {s.heading}
                  </h2>
                  {s.body.map((block, i) =>
                    typeof block === "string" ? (
                      <p key={i} className="mt-5">
                        {block}
                      </p>
                    ) : (
                      <ul key={i} className="mt-5 list-disc space-y-2.5 pl-5 marker:text-terracotta-600">
                        {block.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ),
                  )}
                </section>
              ))}
              <div className="mt-16 border-t border-line pt-10">
                <p className="text-sm text-muted">Written by</p>
                <p className="mt-1 font-medium text-ink">{author.name}</p>
                <p className="mt-1 text-base">{author.bio}</p>
                <a
                  href={author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2.5 text-base font-medium text-ink underline underline-offset-4 hover:text-terracotta-600"
                >
                  {author.name} on LinkedIn
                </a>
              </div>
              <div className="mt-10 border-t border-line pt-10">
                <p className="text-2xl leading-tight font-semibold tracking-[-0.03em] text-balance text-ink">
                  Planning something like this? Tell us what you need.
                </p>
                <div className="mt-6">
                  <SlantPair
                    links={[
                      { href: "/#contact", label: "Get a Free Consultation", tone: "dark" },
                      { href: "/#pricing", label: "See pricing", tone: "sand" },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        </article>

        <section aria-labelledby="more-posts" className={`${gutter} pb-24 lg:pb-32`}>
          <div className="mb-8 flex items-baseline justify-between gap-6">
            <h2 id="more-posts" className="text-3xl leading-none font-semibold tracking-[-0.035em] text-ink md:text-4xl">
              Read next
            </h2>
            <Link href="/blog" className="py-2.5 font-medium text-ink underline underline-offset-4 hover:text-terracotta-600">
              All posts
            </Link>
          </div>
          <PostRows posts={more} />
        </section>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
