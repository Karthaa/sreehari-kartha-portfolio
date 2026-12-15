import type { MetadataRoute } from "next";
import { site } from "@/content/profile";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

/** Every page, built from the project list. A new project is added by itself. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map((p) => `/work/${p.slug}/`)].map((path) => ({ url: site.url + path }));
}
