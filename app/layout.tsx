import React from "react"
import type { Metadata } from "next"
import Script from "next/script"
import { Inter, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"
import { LanguageProvider } from "@/lib/i18n/language-context"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },

  description: SITE_DESCRIPTION,

  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: "Nobu Fintech S.A.S.",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: [
      { url: "/nobuBlue.png", type: "image/png", sizes: "1080x1080" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    shortcut: "/nobuBlue.png",
    apple: "/nobuBlue.png",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organizacion`,
  name: SITE_NAME,
  legalName: "Nobu Fintech S.A.S.",
  url: SITE_URL,
  logo: `${SITE_URL}/nobuBlue.png`,
  description: SITE_DESCRIPTION,
  email: "info@nobu.com.ar",
  sameAs: [
    "https://www.instagram.com/nobuempresarial/",
    "https://www.linkedin.com/company/nobuar/",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "AR",
    addressRegion: "Tucumán",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-EHBYL5T5T5"
          strategy="lazyOnload"
        />

        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag("js", new Date());
            gtag("config", "G-EHBYL5T5T5");
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        <LanguageProvider>{children}</LanguageProvider>

        <Analytics />
      </body>
    </html>
  )
}
