import { documentationGuides } from '../../../site/docs/navigation'
import { shareImage, shareImageContentType, shareImageSize } from '../../../site/share-image'

export const alt = 'Ombelle UI guide'
export const size = shareImageSize
export const contentType = shareImageContentType

export function generateStaticParams() {
  return documentationGuides.map(({ slug }) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = documentationGuides.find(entry => entry.slug === slug)
  return shareImage({ eyebrow: 'Guide', title: guide?.title ?? 'Documentation', description: guide?.description })
}
