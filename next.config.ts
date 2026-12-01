import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // Own the trailing-slash redirect so /summary/ reaches /pricing in one
  // hop. Other paths still drop a trailing slash.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      // Retired page. It duplicated /pricing. Trailing slash and any subpath included.
      { source: "/summary", destination: "/pricing", statusCode: 308 },
      { source: "/summary/", destination: "/pricing", statusCode: 308 },
      { source: "/summary/:path*", destination: "/pricing", statusCode: 308 },
      { source: "/:path+/", destination: "/:path+", statusCode: 308 },
      { source: "/swarm", destination: "/aiworkforce", permanent: true },
      { source: "/swarm/:path*", destination: "/aiworkforce", permanent: true },
      // Retired offer. Old links land on /pricing, the page that lists the
      // offers that remain. /consultation is a different product.
      { source: "/shadow-lab", destination: "/pricing", statusCode: 301 },
      { source: "/shadow-lab/:path*", destination: "/pricing", statusCode: 301 },
      { source: "/shadowlab", destination: "/pricing", statusCode: 301 },
      { source: "/shadowlab/:path*", destination: "/pricing", statusCode: 301 },
      { source: "/shadow_lab", destination: "/pricing", statusCode: 301 },
      { source: "/shadow_lab/:path*", destination: "/pricing", statusCode: 301 },
      { source: "/Shadow-Lab", destination: "/pricing", statusCode: 301 },
      { source: "/Shadow-Lab/:path*", destination: "/pricing", statusCode: 301 },
      { source: "/SHADOW-LAB", destination: "/pricing", statusCode: 301 },
      { source: "/SHADOW-LAB/:path*", destination: "/pricing", statusCode: 301 },
      { source: "/ShadowLab", destination: "/pricing", statusCode: 301 },
      { source: "/ShadowLab/:path*", destination: "/pricing", statusCode: 301 },
      // /book is not the paid scheduling page. Paid consultations land on /access/book.
      { source: "/book", destination: "/contact?interest=consultation#contact", permanent: false },
      // One consultation page. /consulting was a 404; it opens that page.
      { source: "/consulting", destination: "/consultation", permanent: false },
      // Retired or renamed à la carte slugs from the Nov 27 draft roster.
      { source: "/agents-a-la-carte/deep-dive-research", destination: "/agents-a-la-carte/research-desk", statusCode: 301 },
      { source: "/agents-a-la-carte/chief-operating-officer", destination: "/agents-a-la-carte/coo", statusCode: 301 },
      { source: "/agents-a-la-carte/strategy-advisor", destination: "/agents-a-la-carte/product-judge", statusCode: 301 },
      { source: "/agents-a-la-carte/task-manager", destination: "/agents-a-la-carte/taskmaster", statusCode: 301 },
      { source: "/agents-a-la-carte/filing-organizer", destination: "/agents-a-la-carte/filing-clerk", statusCode: 301 },
      { source: "/agents-a-la-carte/operations-mapper", destination: "/agents-a-la-carte/work-tracker", statusCode: 301 },
      { source: "/agents-a-la-carte/hack-bot", destination: "/agents-a-la-carte/vidbot", statusCode: 301 },
      { source: "/agents-a-la-carte/social-media-manager", destination: "/agents-a-la-carte/social-bot", statusCode: 301 },
      { source: "/agents-a-la-carte/subscription-auditor", destination: "/agents-a-la-carte/subscript", statusCode: 301 },
      { source: "/agents-a-la-carte/short-form-video-marketer", destination: "/agents-a-la-carte/tiktokbot", statusCode: 301 },
      { source: "/agents-a-la-carte/agent-architect", destination: "/agents-a-la-carte/bot-builder", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/access/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Draft à la carte pages. Remove when ALACARTE_INDEXABLE is flipped on.
        source: "/agents-a-la-carte",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/agents-a-la-carte/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
