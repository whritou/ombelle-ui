import { officialSnapshotOrigin, supportedBlockIds } from '@ombelle/contracts'
import { componentDocs } from './components/catalog'
import { documentationGuides } from './docs/navigation'
import { repository } from './links'

// Nothing in this app imports types from 'next': the repository's root TypeScript project includes these
// sources, and Next's global declarations would change `process.env` for the integration tests. Next.js
// checks the shapes of metadata, robots and sitemap exports when it builds the app.

/** The one origin canonical URLs, the sitemap and structured data use: the same constant as llms.txt. */
export const siteOrigin = officialSnapshotOrigin
export const siteName = 'Ombelle UI'
export const siteTagline = 'Your components. Your style.'

/** An absolute URL on the canonical origin. The home page has no trailing slash. */
export function absoluteUrl(path: string): string {
  return path === '/' ? siteOrigin : siteOrigin + path
}

/**
 * The search and sharing metadata of one indexable page. Next.js merges metadata shallowly, so a page
 * that set only an Open Graph title would drop the rest of the object; this returns all of it together.
 * `title` is the page's own name: the root layout's template appends the site name, unless `absoluteTitle`.
 */
export function pageMetadata({ title, description, path, absoluteTitle = false, ownImage = false }: {
  title: string
  description: string
  path: string
  absoluteTitle?: boolean
  /** The page's segment has its own opengraph-image file, which Next.js adds to both objects. */
  ownImage?: boolean
}) {
  // A page that sets its own Open Graph object no longer inherits the image file of a parent segment, so the
  // site's image is named here; naming it would also replace a segment's own image file, hence ownImage.
  const images = ownImage ? undefined : [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${siteName}: ${siteTagline}` }]
  const fullTitle = absoluteTitle ? title : `${title} · ${siteName}`
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website' as const, siteName, locale: 'en_US', title: fullTitle, description, url: path, ...(images && { images }) },
    twitter: { card: 'summary_large_image' as const, title: fullTitle, description, ...(images && { images }) },
  }
}

type SitePath = { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }

/**
 * Every page the sitemap lists. Published preset and recipe pages are left out (they are noindex), and
 * the component editor is listed once, at its entry page, because the per-component editors are the
 * same tool with little text of their own.
 */
export function sitePaths(): SitePath[] {
  return [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/docs', priority: 0.9, changeFrequency: 'weekly' },
    ...documentationGuides.map(({ slug }): SitePath => ({ path: `/docs/${slug}`, priority: 0.8, changeFrequency: 'monthly' })),
    { path: '/components', priority: 0.9, changeFrequency: 'weekly' },
    ...componentDocs.map(({ id }): SitePath => ({ path: `/components/${id}`, priority: 0.7, changeFrequency: 'monthly' })),
    { path: '/blocks', priority: 0.8, changeFrequency: 'monthly' },
    ...supportedBlockIds.map((id): SitePath => ({ path: `/blocks/${id}`, priority: 0.7, changeFrequency: 'monthly' })),
    { path: '/editor/preset', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/editor/component/button', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/security', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  ]
}

/**
 * robots.txt. Only a production deployment is crawlable: a Vercel preview serves the same pages on
 * another host. Pages that carry a noindex tag (published presets and recipes, the demo) are not
 * disallowed, because a crawler must fetch a page to read that tag. The catalog API and the markdown
 * pages stay open for coding agents.
 */
export function robotsRules(env: Record<string, string | undefined>): {
  rules: { userAgent: string; allow?: string; disallow: string | string[] }
  sitemap?: string
} {
  if (env.VERCEL === '1' && env.VERCEL_ENV !== 'production') return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/v1/presets', '/api/v1/recipes', '/ombelle-preview/'] },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}

/** schema.org BreadcrumbList for a page below the home page. `trail` runs from the section to the page itself. */
export function breadcrumbs(trail: readonly { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

/** schema.org description of the site and of the open-source project behind it, for the home page. */
export function siteStructuredData(description: string) {
  return [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: siteName, alternateName: 'Ombelle', url: siteOrigin, description },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: siteName,
      description,
      url: siteOrigin,
      codeRepository: repository,
      programmingLanguage: 'TypeScript',
      runtimePlatform: 'React',
    },
  ]
}

/** JSON for a script tag: `<` is escaped so no value can close the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
