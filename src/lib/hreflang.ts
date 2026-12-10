import { getCollection } from 'astro:content';
import { enBlogPosts } from '@/data/en/blog';

export interface AlternateLink {
  hreflang: 'ar' | 'en' | 'x-default';
  href: string;
}

// Used only when a caller passes no origin, which is the case for the language
// switcher: it reads the pathname from the returned links, not the full URL.
// If the site base ever changes, this constant and Astro's `site` config have to
// move together, because the hreflang tags use the full URL from here.
const FALLBACK_ORIGIN = 'https://webinoo.online';

/**
 * Alternate language links for the current path.
 *
 * Blog posts resolve against the slugs that actually exist in both blog
 * sources: the Arabic collection in src/content/blog and the English posts in
 * src/data/en/blog.ts. A post whose counterpart does not exist emits no
 * alternate links at all, so the page never points a crawler at a URL that may
 * never be created. Every other page keeps the ar/en path pairing it already
 * had. The 404 page emits none.
 */
export async function getAlternateLinks(
  pathname: string,
  siteOrigin?: string
): Promise<AlternateLink[]> {
  const base = (siteOrigin || FALLBACK_ORIGIN).replace(/\/$/, '');
  const path =
    pathname.replace(/^\/en(?=\/|$)/, '').replace(/\/$/, '') || '/';

  if (path === '/404') return [];

  const blogMatch = path.match(/^\/blog\/(.+)$/);
  if (blogMatch) {
    const slug = decodeURIComponent(blogMatch[1]);
    const arSlugs = new Set((await getCollection('blog')).map((entry) => entry.id));
    const enSlugs = new Set(enBlogPosts.map((post) => post.slug));

    if (!arSlugs.has(slug) || !enSlugs.has(slug)) return [];

    const ar = `${base}/blog/${slug}/`;
    const en = `${base}/en/blog/${slug}/`;
    return [
      { hreflang: 'ar', href: ar },
      { hreflang: 'en', href: en },
      { hreflang: 'x-default', href: ar },
    ];
  }

  const arPath = path === '/' ? '/' : `${path}/`;
  const enPath = path === '/' ? '/en/' : `/en${path}/`;
  return [
    { hreflang: 'ar', href: `${base}${arPath}` },
    { hreflang: 'en', href: `${base}${enPath}` },
    { hreflang: 'x-default', href: `${base}${arPath}` },
  ];
}
