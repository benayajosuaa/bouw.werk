import type { MetadataRoute } from "next";
import { indexable, site } from "@/config/site";
export default function robots(): MetadataRoute.Robots {
  return indexable
    ? {
        rules: { userAgent: "*", allow: "/" },
        sitemap: site.domain + "/sitemap.xml",
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
