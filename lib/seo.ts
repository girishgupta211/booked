import type { Metadata } from 'next'

export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://booked-agent.vercel.app'
export const SITE_NAME = 'Booked'
export const DEFAULT_OG_IMAGE = '/screenshots/01-booked-command-center.png'

export const DEFAULT_GEO_AEO_META: Record<string, string> = {
  'geo.region': 'IN',
  'geo.placename': 'Bengaluru, India',
  distribution: 'global',
  coverage: 'Worldwide',
}

function normalizePath(path: string): string {
  if (!path || path === '/') return '/'
  return path.startsWith('/') ? path : `/${path}`
}

export function absoluteUrl(path: string): string {
  const normalized = normalizePath(path)
  return normalized === '/' ? SITE_URL : `${SITE_URL}${normalized}`
}

export type OgType = 'website' | 'article' | 'profile'

export interface PageMetadataInput {
  title: string
  description: string
  path: string
  keywords?: string[]
  ogType?: OgType
  ogImage?: string
  noIndex?: boolean
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const canonicalPath = normalizePath(path)
  const pageUrl = absoluteUrl(canonicalPath)
  const imageUrl = ogImage.startsWith('http') ? ogImage : absoluteUrl(ogImage)

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: ogType,
      locale: 'en_US',
      url: pageUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    ...(noIndex
      ? { robots: { index: false, follow: false } }
      : {
          robots: {
            index: true,
            follow: true,
          },
        }),
    other: {
      ...DEFAULT_GEO_AEO_META,
    },
  }
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
