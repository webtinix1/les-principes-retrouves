import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // Les images du back-office (blog, emblème) sont servies sous /api/medias/file/ : elles restent explorables.
      allow: ["/", "/api/medias/file/"],
      disallow: ["/admin", "/api/"],
    },
    sitemap: new URL("/sitemap.xml", siteConfig.url).toString(),
  };
}
