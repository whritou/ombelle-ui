import { supportedBlockIds } from '@ombelle/contracts'
import { blockDoc } from '../../../site/blocks/catalog'
import { shareImage, shareImageContentType, shareImageSize } from '../../../site/share-image'

export const alt = 'Ombelle UI block'
export const size = shareImageSize
export const contentType = shareImageContentType

export function generateStaticParams() {
  return supportedBlockIds.map(id => ({ id }))
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const doc = blockDoc((await params).id)
  return shareImage({ eyebrow: 'Block', title: doc?.title ?? 'Blocks', description: doc?.description })
}
