import type { Metadata } from "next"

export const SITE_URL = "https://nobu.com.ar"

export const SITE_NAME = "NOBU"

export const SITE_DESCRIPTION =
  "NOBU acerca la tecnología a pymes y empresas en crecimiento. Analizamos procesos, desarrollamos software a medida y ayudamos a modernizar sistemas."

const brandImage = {
  url: "/nobuBlue.png",
  width: 1080,
  height: 1080,
  alt: "Logo de NOBU",
}

type PageSeo = {
  path: string
  title: string
  titleEn: string
  description: string
  keywords: string[]
  image?: typeof brandImage
}

export function pageMetadata({ path, title, titleEn, description, keywords, image = brandImage }: PageSeo): Metadata {
  const pageTitle = `${title} | ${SITE_NAME}`
  const url = new URL(path, SITE_URL).href
  return {
    title: { absolute: pageTitle },
    other: { "nobu-title-en": `${titleEn} | ${SITE_NAME}` },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "es_AR",
      siteName: SITE_NAME,
      url,
      title: pageTitle,
      description,
      images: [image],
    },
    twitter: {
      card: image.width > image.height ? "summary_large_image" : "summary",
      title: pageTitle,
      description,
      images: [image],
    },
  }
}
