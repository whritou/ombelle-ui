import type { ReactNode } from 'react'
import { siteName, siteOrigin } from '../site/seo'
import { Archivo, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google'
import { SiteFooter } from '../site/footer'
import { SiteHeader } from '../site/header'
import { themeInitScript } from '../site/theme'
import { familyList } from '../site/families'
import './globals.css'

// next/font downloads these at build time and serves them from this origin,
// so pages make no requests to Google.
const archivo = Archivo({ subsets: ['latin'], weight: ['500', '700', '800', '900'], variable: '--font-archivo' })
const hanken = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains' })

const description =
  `Editable React components on shadcn, Radix UI or Base UI, in ${familyList()} styles. WAI-ARIA patterns from the primitives, checked by automated axe and keyboard tests.`

// Pages name themselves; the template adds the site name. Indexable pages replace the canonical, Open
// Graph and Twitter fields through pageMetadata, so what is set here is the fallback for the others.
export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: siteName, template: `%s · ${siteName}` },
  description,
  applicationName: siteName,
  openGraph: { type: 'website' as const, siteName, locale: 'en_US', title: siteName, description },
  twitter: { card: 'summary_large_image' as const, title: siteName, description },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${hanken.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SiteHeader />
        {/* Each page renders its own main landmark inside, with id="main" as the skip-link target. */}
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  )
}
