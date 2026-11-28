import { describe, expect, it } from 'vitest'
import { supportedBlockIds } from '@ombelle/contracts'
import { componentDocs } from './components/catalog'
import { documentationGuides } from './docs/navigation'
import { absoluteUrl, breadcrumbs, pageMetadata, robotsRules, serializeJsonLd, siteOrigin, sitePaths } from './seo'

describe('pageMetadata', () => {
  it('gives a page its canonical, Open Graph and Twitter fields together', () => {
    const metadata = pageMetadata({ title: 'Button', description: 'Triggers an action.', path: '/components/button' })
    expect(metadata.title).toBe('Button')
    expect(metadata.alternates).toEqual({ canonical: '/components/button' })
    expect(metadata.openGraph).toMatchObject({ title: 'Button · Ombelle UI', description: 'Triggers an action.', url: '/components/button', siteName: 'Ombelle UI' })
    expect(metadata.twitter).toMatchObject({ card: 'summary_large_image', title: 'Button · Ombelle UI' })
  })

  it('keeps an absolute title out of the site template', () => {
    const metadata = pageMetadata({ title: 'Ombelle UI — Home', description: 'x', path: '/', absoluteTitle: true })
    expect(metadata.title).toEqual({ absolute: 'Ombelle UI — Home' })
    expect(metadata.openGraph).toMatchObject({ title: 'Ombelle UI — Home' })
  })
})

describe('sitePaths', () => {
  const paths = sitePaths().map(entry => entry.path)

  it('lists every guide, component and block page once', () => {
    for (const { slug } of documentationGuides) expect(paths).toContain(`/docs/${slug}`)
    for (const { id } of componentDocs) expect(paths).toContain(`/components/${id}`)
    for (const id of supportedBlockIds) expect(paths).toContain(`/blocks/${id}`)
    expect(new Set(paths).size).toBe(paths.length)
  })

  it('leaves out pages that are not indexed', () => {
    expect(paths.filter(path => /^\/(presets|recipes|demo|api|md)\b/.test(path))).toEqual([])
  })

  it('resolves on the canonical origin, with no trailing slash for the home page', () => {
    expect(absoluteUrl('/')).toBe(siteOrigin)
    expect(absoluteUrl('/docs')).toBe(`${siteOrigin}/docs`)
  })
})

describe('robotsRules', () => {
  it('opens production and local builds, and names the sitemap', () => {
    for (const env of [{}, { VERCEL: '1', VERCEL_ENV: 'production' }]) {
      const robots = robotsRules(env)
      expect(robots.rules).toMatchObject({ userAgent: '*', allow: '/' })
      expect(robots.sitemap).toBe(`${siteOrigin}/sitemap.xml`)
    }
  })

  it('keeps the agent-facing catalog API crawlable', () => {
    const { disallow } = robotsRules({}).rules as { disallow: string[] }
    expect(disallow.some(rule => '/api/v1/catalog'.startsWith(rule))).toBe(false)
  })

  it('closes a preview deployment', () => {
    expect(robotsRules({ VERCEL: '1', VERCEL_ENV: 'preview' })).toEqual({ rules: { userAgent: '*', disallow: '/' } })
  })
})

describe('structured data', () => {
  it('numbers a breadcrumb trail from the home page', () => {
    const { itemListElement } = breadcrumbs([{ name: 'Components', path: '/components' }, { name: 'Button', path: '/components/button' }])
    expect(itemListElement.map(item => [item.position, item.name, item.item])).toEqual([
      [1, 'Home', siteOrigin],
      [2, 'Components', `${siteOrigin}/components`],
      [3, 'Button', `${siteOrigin}/components/button`],
    ])
  })

  it('cannot close its script tag', () => {
    expect(serializeJsonLd({ name: '</script><script>alert(1)' })).not.toContain('<')
  })
})

describe('share image', () => {
  it('names the site image, except where the page has its own image file', () => {
    const shared = pageMetadata({ title: 'Blocks', description: 'x', path: '/blocks' })
    expect(shared.openGraph.images?.[0].url).toBe('/opengraph-image')
    expect(shared.twitter.images?.[0].url).toBe('/opengraph-image')
    const own = pageMetadata({ title: 'Button', description: 'x', path: '/components/button', ownImage: true })
    expect(own.openGraph).not.toHaveProperty('images')
    expect(own.twitter).not.toHaveProperty('images')
  })
})
