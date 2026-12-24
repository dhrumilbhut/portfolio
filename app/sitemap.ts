import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// One page: the home page. Writing lives on Medium, which has its own sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
    },
  ];
}
