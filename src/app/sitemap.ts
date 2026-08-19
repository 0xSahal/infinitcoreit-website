import type { MetadataRoute } from 'next';
import { buildServices, talentServices, footerNav } from '@/config/navigation';
import { siteConfig } from '@/config/site';

/**
 * Route map per build prompt v2 §4.2.
 *
 * The blog is deliberately absent. v2 §8 keeps it as "structure ready, not
 * launching", so the code stays on disk but the route is neither linked nor
 * indexed. Add "/blog" and the Sanity post fetch back here on the day it
 * launches.
 *
 * /talent-network is also absent on purpose: it exists to capture supply, not
 * to rank (v2 §4.3).
 */
function collectStaticPaths(): string[] {
  const paths = new Set<string>([
    '/',
    '/services',
    '/talent',
    '/work',
    '/about',
    '/contact',
  ]);

  for (const link of buildServices) paths.add(link.href);
  for (const link of talentServices) paths.add(link.href);
  for (const link of footerNav.legal) paths.add(link.href);

  return [...paths];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  return collectStaticPaths().map((path) => ({
    url: new URL(path, baseUrl).toString(),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : path === '/services' || path === '/talent' ? 0.8 : 0.6,
  }));
}
