# Site SEO design

Date: 2026-11-28. Scope: `apps/www`. Size: a small change.

## Intent

Make the public site easier for search engines to crawl and index, and give its links a proper card when
shared. The site already has per-page titles and descriptions; it has no sitemap, robots file, canonical
URLs, social tags, share image or structured data.

## Goals

- One canonical origin for every absolute URL: `officialSnapshotOrigin` from `@ombelle/contracts`
  (`https://ombelle-ui.com`), the same constant `llms.txt` uses.
- One title pattern, `<page> · Ombelle UI`, from a root title template.
- `sitemap.xml` listing every indexable page: home, docs index and guides, components index and pages,
  blocks index and pages, the preset editor, the component editor's entry page, privacy and security.
  The per-component editors are the same tool with little text of their own, so they are indexable but
  not listed.
- `robots.txt` that allows the site, names the sitemap, and disallows the publication APIs
  (`/api/v1/presets`, `/api/v1/recipes`) and `/ombelle-preview/`. The catalog API and the markdown pages
  stay open, because coding agents read them. Pages with a `noindex` tag are not disallowed: a crawler
  must fetch a page to read the tag. Vercel preview deployments disallow everything.
- A canonical URL, Open Graph tags and Twitter card tags on every indexable page.
- A generated share image: the logo with the page title for component, block and guide pages, and the
  tagline elsewhere.
- Structured data: `WebSite` and `SoftwareSourceCode` on the home page, `BreadcrumbList` on component,
  block and guide pages.

## Non-goals

- New copy, new landing pages or keyword work.
- Changing how published preset and recipe pages are indexed. They stay `noindex, nofollow`.
- Analytics or search console setup.

## Anti-goals

- No new dependency.
- No canonical URL that points at a preview deployment.
- No change to the security headers or to the agent-facing files (`llms.txt`, `.md` pages).

## Approaches

1. **Next.js metadata files and the `metadata` export (chosen).** `sitemap.ts`, `robots.ts`,
   `opengraph-image.tsx` and typed metadata are built in, prerendered, and need no dependency.
2. **A third-party SEO package.** Adds a dependency and duplicates what the framework does.
3. **Hand-written static files in `public/`.** The sitemap would drift from the catalog; rejected.

## Design

- `src/site/seo.ts` holds the origin, the site name and `pageMetadata({ title, description, path })`,
  which returns the title, description, canonical, Open Graph and Twitter fields together. Next.js merges
  metadata shallowly, so each page gets its full Open Graph object from this one helper.
- `src/site/seo.ts` also holds `sitePaths()`, the list the sitemap is built from, and `breadcrumbs()`.
  It imports no types from `next`: tests reach it from the root TypeScript project, where Next's global
  declarations would change `process.env`.
- `src/site/json-ld.tsx` renders a `<script type="application/ld+json">` with `<` escaped.
- `src/site/share-image.tsx` renders the share image; route-level `opengraph-image.tsx` files call it.
- Unit tests cover `pageMetadata`, `sitePaths`, the robots rules and the JSON-LD escaping.

## Left to the builder

File conventions and option names follow the Next.js docs bundled with the installed version.

## Found while building

- A page that sets its own Open Graph object does not inherit the share image file of a parent segment,
  and naming an image in metadata replaces a segment's own image file. `pageMetadata` therefore names the
  site image by default, and component, block and guide pages pass `ownImage`.
- No file in `apps/www/src` imports types from `next`: the root TypeScript project includes those sources.
