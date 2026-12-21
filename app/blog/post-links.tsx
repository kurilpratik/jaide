import Image from "next/image";
import Link from "next/link";
import { formatDate, type Post, readingTime, tones } from "./posts";

type Level = "h2" | "h3";

function Meta({ post, className }: { post: Post; className: string }) {
  return (
    <p className={`flex flex-wrap gap-x-5 gap-y-1 text-sm ${className}`}>
      <span className="font-medium">{post.topic}</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span>{readingTime(post)}</span>
    </p>
  );
}

/* A post as a coloured panel, built like the Services panels: on desktop a straight block joined to a
   skewed one. The lead leans on its right edge and is set larger, the other leans on its left. */
function PostPanel({ post, lead = false, feature = false, as: Title = "h3" }: { post: Post; lead?: boolean; feature?: boolean; as?: Level }) {
  const tone = tones[post.tone];
  const image = feature && post.image;
  const picture = (className: string) =>
    image && <Image src={image} alt="" sizes="(min-width: 1024px) 60vw, 180vw" className={`absolute max-w-none object-cover ${className}`} />;
  return (
    <Link
      href={`/blog/${post.slug}`}
      data-reveal
      className={`group relative isolate flex flex-col justify-between gap-16 rounded-3xl p-7 outline-offset-4 outline-ink transition-transform motion-safe:active:scale-[0.99] md:p-10 lg:min-h-[min(60vh,32rem)] ${image ? "min-h-[30rem]" : ""} ${lead ? "lg:pr-16" : "lg:pl-16"}`}
    >
      <span aria-hidden className={`absolute inset-0 -z-10 overflow-hidden rounded-3xl lg:hidden ${tone.fill}`}>
        {picture("inset-0 size-full object-[66%_50%]")}
      </span>
      {image ? (
        /* One slanted sheet, so the photo runs across the whole panel. The outer span squares off its left side. */
        <span aria-hidden className="absolute inset-y-0 -right-16 left-0 -z-10 hidden overflow-hidden rounded-l-3xl lg:block">
          <span className={`absolute inset-y-0 right-16 -left-16 -skew-x-6 overflow-hidden rounded-3xl ${tone.fill}`}>
            {/* Skewed back upright, and wide enough to reach the slanted corner. */}
            {picture("inset-y-0 left-0 h-full w-[calc(100%+3rem)] skew-x-6")}
          </span>
        </span>
      ) : (
        <span aria-hidden className="absolute inset-0 -z-10 hidden lg:block">
          <span className={`absolute inset-y-0 w-1/2 ${lead ? "left-0 rounded-l-3xl" : "right-0 rounded-r-3xl"} ${tone.fill}`} />
          <span className={`absolute inset-y-0 w-3/4 -skew-x-6 rounded-3xl ${lead ? "right-0" : "left-0"} ${tone.fill}`} />
        </span>
      )}
      {!feature && <Meta post={post} className={tone.text} />}
      <div className="mt-auto">
        <Title
          className={`leading-none font-semibold tracking-[-0.045em] text-balance decoration-2 underline-offset-[0.14em] group-hover:underline ${lead ? "text-5xl md:text-6xl lg:text-[4.6vw]" : "text-4xl md:text-5xl lg:text-[2.9vw]"} ${tone.title}`}
        >
          {post.title}
        </Title>
        <p className={`mt-5 max-w-[42ch] leading-relaxed text-pretty ${tone.text}`}>{post.summary}</p>
      </div>
    </Link>
  );
}

/* The two newest posts as panels split by a slanted gap. */
export function PostPanels({ posts, as }: { posts: Post[]; as?: Level }) {
  return (
    <div className="grid gap-2.5 lg:grid-cols-[3fr_2fr]">
      {posts.slice(0, 2).map((post, i) => (
        <PostPanel key={post.slug} post={post} lead={i === 0} as={as} />
      ))}
    </div>
  );
}

/* The newest post as a panel, with the next three listed beside it. The rows share the panel's height. */
export function PostFeature({ posts }: { posts: Post[] }) {
  const [lead, ...rest] = posts;
  return (
    <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-16">
      <PostPanel post={lead} lead feature />
      <ul className="flex flex-col divide-y divide-line border-y border-line">
        {rest.slice(0, 3).map((post) => (
          <li key={post.slug} data-reveal className="flex grow">
            <Link
              href={`/blog/${post.slug}`}
              className="group flex grow flex-col justify-center gap-3 py-6 outline-offset-4 outline-ink"
            >
              <h3 className="text-2xl leading-tight font-bold tracking-[-0.02em] text-balance text-ink decoration-2 underline-offset-4 transition-colors group-hover:text-terracotta-600 group-hover:underline">
                {post.title}
              </h3>
              <Meta post={post} className="text-muted" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Posts as ruled rows, in the style of the FAQ. */
export function PostRows({ posts, as: Title = "h3" }: { posts: Post[]; as?: Level }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map((post) => (
        <li key={post.slug} data-reveal>
          <Link href={`/blog/${post.slug}`} className="group grid gap-x-16 gap-y-3 py-8 outline-offset-4 outline-ink lg:grid-cols-2 lg:py-10">
            <Title className="text-2xl leading-tight font-bold tracking-[-0.02em] text-balance text-ink decoration-2 underline-offset-4 transition-colors group-hover:text-terracotta-600 group-hover:underline md:text-3xl">
              {post.title}
            </Title>
            <div>
              <p className="max-w-prose leading-relaxed text-pretty">{post.summary}</p>
              <Meta post={post} className="mt-4 text-muted" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
