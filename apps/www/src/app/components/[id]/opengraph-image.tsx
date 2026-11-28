import { componentDoc, componentDocs } from '../../../site/components/catalog'
import { shareImage, shareImageContentType, shareImageSize } from '../../../site/share-image'

export const alt = 'Ombelle UI component'
export const size = shareImageSize
export const contentType = shareImageContentType

export function generateStaticParams() {
  return componentDocs.map(doc => ({ id: doc.id }))
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const doc = componentDoc((await params).id)
  return shareImage({ eyebrow: 'Component', title: doc?.name ?? 'Components', description: doc?.description })
}
