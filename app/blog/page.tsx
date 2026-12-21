import type { Metadata } from "next";
import { site } from "../content";
import { Heading } from "../heading";
import { SiteFooter } from "../site-footer";
import { SiteShell } from "../site-shell";
import { businessId, JsonLd } from "../structured-data";
import { PostPanels, PostRows } from "./post-links";
import { posts } from "./posts";

const gutter = "px-6 md:px-12 lg:px-[6vw]";

const title = "Blog";
const description =
  "Practical notes from Jaide Ecotech on planning websites, branding, business software and WhatsApp automation.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", locale: "en_IN", url: "/blog", siteName: site.name, title, description, images: "/opengraph-image.jpg" },
  twitter: { card: "summary_large_image", title, description, images: "/opengraph-image.jpg" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${site.url}/blog#blog`,
  url: `${site.url}/blog`,
  name: `${site.name} blog`,
  description,
  publisher: { "@id": businessId },
  blogPost: posts.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    url: `${site.url}/blog/${p.slug}`,
    datePublished: p.date,
  })),
};

export default function BlogPage() {
  return (
    <SiteShell barAlwaysShown page="blog">
      <JsonLd data={structuredData} />
      <main className={`${gutter} pt-32 pb-24 lg:pt-40 lg:pb-32`}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="shrink-0">
            <Heading as="h1" muted="Before you build," strong="read this." />
          </div>
          <p className="max-w-[42ch] text-lg leading-snug text-pretty">
            What we tell clients about websites, brands, software and automation, written down.
          </p>
        </div>
        <div className="mt-12 lg:mt-16">
          <PostPanels posts={posts} as="h2" />
        </div>
        <div className="mt-16 lg:mt-24">
          <PostRows posts={posts.slice(2)} as="h2" />
        </div>
      </main>
      <SiteFooter />
    </SiteShell>
  );
}
