import type { NextConfig } from "next";

// The on-site blog was removed in favour of Medium. These permanent redirects
// keep old links (search results, shared URLs, RSS readers) working.
const medium = "https://medium.com/@dhrumilbhut";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/blog/why-your-rag-system-gives-wrong-answers",
        destination:
          "https://dhrumilbhut.medium.com/why-your-rag-system-gives-wrong-answers-and-why-you-cant-tell-which-part-broke-4603bb4c79e5",
        permanent: true,
      },
      { source: "/blog", destination: medium, permanent: true },
      // Any other old post address goes to the Medium profile.
      { source: "/blog/:slug*", destination: medium, permanent: true },
      { source: "/feed.xml", destination: "https://medium.com/feed/@dhrumilbhut", permanent: true },
    ];
  },
};

export default nextConfig;
