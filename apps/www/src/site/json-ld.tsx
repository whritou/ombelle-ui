import { serializeJsonLd } from './seo'

/** Structured data for search engines, rendered with the page. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
}
