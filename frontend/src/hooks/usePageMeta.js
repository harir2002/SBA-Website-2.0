/**
 * Lightweight SEO helper — title, description, canonical, OG, JSON-LD.
 * Canonical uses current origin (no hardcoded production domain).
 */

import { useEffect } from 'react'

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)

  if (!content) {
    el?.remove()
    return
  }

  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }

  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  if (!href) return
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function upsertJsonLd(id, data) {
  let el = document.getElementById(id)
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

export default function usePageMeta({
  title,
  description,
  path,
  breadcrumbs,
  ogType = 'website',
  ogImage,
  robots = 'index, follow',
  jsonLd,
    jsonLdId = 'page-content-ld',
}) {
  const jsonLdString = JSON.stringify(jsonLd)

  useEffect(() => {
    const pageJsonLd = jsonLdString
      ? JSON.parse(jsonLdString)
      : undefined
    const origin = typeof window !== 'undefined' ? window.location.origin : ''
    const url = path ? `${origin}${path}` : origin

    const prevTitle = document.title
    if (title) document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', robots)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:type', ogType)
    upsertMeta(
      'property',
      'og:image',
      ogImage || `${origin}/images/sba-logo.png`,
    )
    upsertMeta('name', 'twitter:card', 'summary')
      upsertMeta('name', 'twitter:title', title)
      upsertMeta('name', 'twitter:description', description)
      upsertMeta(
        'name',
        'twitter:image',
        ogImage || `${origin}/images/sba-logo.png`,
      )

    upsertLink('canonical', url)

    if (breadcrumbs?.length) {
      upsertJsonLd('industry-breadcrumb-ld', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          item: `${origin}${item.path}`,
        })),
      })
    }

    upsertJsonLd('industry-org-ld', {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'SBA Info Solutions',
      url: origin,
      logo: `${origin}/images/sba-logo.png`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'SBA House #19, (Old No. 17), 46th Street, Manthope Colony, Ashok Nagar',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600083',
        addressCountry: 'IN',
      },
      sameAs: [
        'https://in.linkedin.com/company/sba-info-solutions',
      ],
    })
    upsertJsonLd('website-ld', {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: 'SBA Info Solutions',
      url: origin,
      inLanguage: 'en',
      publisher: {
      '@id': `${origin}/#organization`,
    },
  })
    if (pageJsonLd) {
      upsertJsonLd(jsonLdId, {
        ...pageJsonLd,
        mainEntityOfPage: url,
        url,
      })
    }
    return () => {
      document.title = prevTitle || 'SBA Info Solutions'

      document.getElementById('industry-breadcrumb-ld')?.remove()

      if (pageJsonLd) {
        document.getElementById(jsonLdId)?.remove()
      }
    }
  }, [
    title,
    description,
    path,
    breadcrumbs,
    ogType,
    ogImage,
    robots,
    jsonLdId,
    // Serialize so inline jsonLd objects don't retrigger every render
    jsonLdString,
  ])
}
