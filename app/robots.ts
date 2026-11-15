import type { MetadataRoute } from "next";
import { localOrigin } from "@/lib/origin";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${localOrigin}/sitemap.xml`,
  };
}
