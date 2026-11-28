import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { siteOrigin } from './seo'

export const shareImageSize = { width: 1200, height: 630 }
export const shareImageContentType = 'image/png'

/**
 * The card shown when a page is shared: the logo, the section, the page's title and its description.
 * Every element with more than one child sets `display: flex`, which the image renderer requires.
 */
export async function shareImage({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  const logo = await readFile(join(process.cwd(), 'public/ombelle-logo-white.png'))
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: 72, background: '#0b0b0f', color: '#f5f5f4',
          backgroundImage: 'radial-gradient(circle at 85% 0%, #2a2440 0%, #0b0b0f 55%)',
        }}
      >
        {/* The logo file is 701 x 112. */}
        <img src={`data:image/png;base64,${logo.toString('base64')}`} width={300} height={48} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {eyebrow && <div style={{ fontSize: 26, letterSpacing: 6, textTransform: 'uppercase', color: '#a5a1b8' }}>{eyebrow}</div>}
          <div style={{ marginTop: 16, fontSize: title.length > 28 ? 72 : 96, fontWeight: 700, lineHeight: 1.05 }}>{title}</div>
          {description && (
            <div style={{ marginTop: 28, fontSize: 32, lineHeight: 1.35, color: '#c9c6d6', maxWidth: 960 }}>
              {description.length > 150 ? `${description.slice(0, 147).trimEnd()}…` : description}
            </div>
          )}
        </div>
        <div style={{ fontSize: 26, color: '#a5a1b8' }}>{new URL(siteOrigin).host}</div>
      </div>
    ),
    shareImageSize,
  )
}
