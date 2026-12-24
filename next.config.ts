import type { NextConfig } from "next";

// Proxy to the region in NEXT_PUBLIC_POSTHOG_HOST: us.i.posthog.com or eu.i.posthog.com
const apiHost = new URL(
  process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
).hostname;
const assetHost = apiHost.replace(".i.posthog.com", "-assets.i.posthog.com");

// This subdomain shows the brand kit at its root. Everything else lives on the main site.
const brandHost = "brand.jaideecotech.com";
const onBrandHost = [{ type: "host" as const, value: brandHost }];

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      { source: "/brand-kit", has: onBrandHost, destination: "/", permanent: false },
      {
        source: "/brand-kit",
        has: [{ type: "host", value: "www.jaideecotech.com" }],
        destination: `https://${brandHost}`,
        permanent: false,
      },
      {
        source: "/:section(blog|work)/:path*",
        has: onBrandHost,
        destination: "https://www.jaideecotech.com/:section/:path*",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return {
      // Before the filesystem, or the homepage would answer first.
      beforeFiles: [
        { source: "/", has: onBrandHost, destination: "/brand-kit" },
      ],
      afterFiles: [
        {
          source: "/ingest/static/:path*",
          destination: `https://${assetHost}/static/:path*`,
        },
        {
          source: "/ingest/array/:path*",
          destination: `https://${assetHost}/array/:path*`,
        },
        {
          source: "/ingest/:path*",
          destination: `https://${apiHost}/:path*`,
        },
      ],
      fallback: [],
    };
  },
  // This is required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
