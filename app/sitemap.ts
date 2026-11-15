import type { MetadataRoute } from "next";
import { capabilities } from "@/data/capabilities";
import { engagementModels } from "@/data/engagement";
import { industries } from "@/data/industries";
import { posts } from "@/data/insights";
import { localOrigin } from "@/lib/origin";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/what-we-do/",
    "/how-we-do-it/",
    "/industries/",
    "/partners/",
    "/partners/channel-partners/",
    "/insights/",
    "/about/",
    "/careers/",
    "/contact/",
    "/locations/",
  ];

  const capabilityRoutes = capabilities.map((capability) => `/what-we-do/${capability.slug}/`);
  const solutionRoutes = capabilities.flatMap((capability) =>
    capability.solutions.map((solution) => `/what-we-do/${capability.slug}/${solution.slug}/`),
  );
  const engagementRoutes = engagementModels.map((model) => `/how-we-do-it/${model.slug}/`);
  const industryRoutes = industries.map((industry) => `/industries/${industry.slug}/`);
  const postRoutes = posts.map((post) => `/insights/${post.slug}/`);

  return [...staticRoutes, ...capabilityRoutes, ...solutionRoutes, ...engagementRoutes, ...industryRoutes, ...postRoutes].map(
    (path) => ({
      url: `${localOrigin}${path}`,
      lastModified: new Date(),
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : 0.7,
    }),
  );
}
