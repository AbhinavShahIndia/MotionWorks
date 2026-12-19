import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site, faqs, services } from './src/config/site.ts'

/** Injects SEO values + JSON-LD built from the central config into index.html. */
function seoFromConfig(): Plugin {
  const business: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'Physiotherapy'],
    '@id': `${site.url}/#clinic`,
    name: site.fullName,
    url: `${site.url}/`,
    image: site.images.og,
    logo: `${site.url}/favicon.svg`,
    telephone: site.contact.phoneHref,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: site.hours.sessions.map((s) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: s.opens,
      closes: s.closes,
    })),
    areaServed: { '@type': 'City', name: 'Dehradun' },
    medicalSpecialty: 'Physiotherapy',
    availableService: services.map((s) => ({ '@type': 'MedicalTherapy', name: s.title })),
    employee: { '@type': 'Person', name: site.doctor.name, jobTitle: site.doctor.role },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: site.reviews.rating.toFixed(1),
      reviewCount: site.reviews.count,
      bestRating: '5',
    },
  }
  if (site.address.geo.lat && site.address.geo.lng) {
    business.geo = { '@type': 'GeoCoordinates', latitude: site.address.geo.lat, longitude: site.address.geo.lng }
  }
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const jsonLd = [business, faq]
    .map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`)
    .join('\n    ')

  return {
    name: 'seo-from-config',
    transformIndexHtml: (html) =>
      html
        .replaceAll('%SITE_URL%', site.url)
        .replaceAll('%OG_IMAGE%', site.images.og)
        .replaceAll('%HERO_IMAGE%', site.images.hero)
        .replace('%JSON_LD%', jsonLd),
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFromConfig()],
  server: { port: 5173 },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion')) return 'motion'
          if (id.includes('node_modules/react')) return 'react'
        },
      },
    },
  },
})
