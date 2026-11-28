import { shareImage, shareImageContentType, shareImageSize } from '../site/share-image'
import { siteName, siteTagline } from '../site/seo'

export const alt = `${siteName}: ${siteTagline}`
export const size = shareImageSize
export const contentType = shareImageContentType

export default function Image() {
  return shareImage({ title: siteTagline, description: 'Editable React components on shadcn, Radix UI or Base UI, in the style family you choose.' })
}
