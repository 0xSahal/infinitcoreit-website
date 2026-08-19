import type { MetadataRoute } from "next";
import {
  footerNav,
  insightGroups,
  serviceGroups,
  trainingGroups,
} from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { client } from "@/sanity/lib/client";
import { SITEMAP_POSTS_QUERY } from "@/sanity/lib/queries";
import type { SitemapPost } from "@/sanity/types";

function collectStaticPaths(): string[] {
  const paths = new Set<string>([
    "/",
    "/about",
    "/contact",
    "/blog",
    "/services",
    "/online-training",
    "/webinar",
    "/faq",
    "/career",
    "/testimonials",
  ]);

  for (const group of serviceGroups) {
    for (const link of group.links) paths.add(link.href);
  }
  for (const group of trainingGroups) {
    for (const link of group.links) paths.add(link.href);
  }
  for (const group of insightGroups) {
    for (const link of group.links) paths.add(link.href);
  }
  for (const link of footerNav.company) paths.add(link.href);
  for (const link of footerNav.services) paths.add(link.href);
  for (const link of footerNav.policy) paths.add(link.href);

  return [...paths];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;
  const staticEntries: MetadataRoute.Sitemap = collectStaticPaths().map(
    (path) => ({
      url: new URL(path, baseUrl).toString(),
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path.startsWith("/blog") ? 0.8 : 0.6,
    }),
  );

  let postEntries: MetadataRoute.Sitemap = [];
  try {
    const posts = (await client
      .withConfig({ useCdn: false, stega: false })
      .fetch(SITEMAP_POSTS_QUERY)) as SitemapPost[] | null;
    postEntries = (posts || [])
      .filter((post): post is SitemapPost & { href: string } =>
        Boolean(post.href),
      )
      .map((post) => ({
        url: new URL(post.href, baseUrl).toString(),
        lastModified: post._updatedAt ? new Date(post._updatedAt) : undefined,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }));
  } catch (error) {
    console.error("Sitemap post fetch failed:", error);
  }

  return [...staticEntries, ...postEntries];
}
