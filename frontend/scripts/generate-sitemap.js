import { writeFileSync } from 'node:fs'

const domain = process.argv[2]

if (!domain) {
  console.error('Please provide the production website domain.')
  process.exit(1)
}

let baseUrl

try {
  const parsed = new URL(domain)

  if (
    parsed.protocol !== 'https:' ||
    parsed.pathname !== '/' ||
    parsed.search ||
    parsed.hash ||
    parsed.username ||
    parsed.password
  ) {
    throw new Error('Invalid production domain')
  }

  baseUrl = parsed.origin
} catch {
  console.error('Please provide a valid HTTPS website domain.')
  process.exit(1)
}

// Main website pages
const mainPages = [
  '/',
  '/about',
  '/contact',
  '/careers',
  '/insights',
  '/case-studies',
  '/industries',
  '/solutions',
]

// Individual solution pages
const solutionPages = [
  '/solutions/modernize-the-core',
  '/solutions/protect-and-recover',
  '/solutions/make-data-actionable',
  '/solutions/build-and-connect',
  '/solutions/operate-with-assurance',
  '/solutions/accelerate-business-ai',
]

// Individual industry pages
const industryPages = [
  '/industries/bfsi',
  '/industries/it-ites',
  '/industries/manufacturing',
  '/industries/diversified-enterprises',
]

// Job detail pages
const jobsApi = process.env.SBA_JOBS_API_URL ||
  'http://127.0.0.1:5000/api/jobs'

let careerPages

try {
  const response = await fetch(jobsApi, {
    signal: AbortSignal.timeout(10000),
  })

  const data = await response.json()

  if (!response.ok || data.success !== true || !Array.isArray(data.jobs)) {
    throw new Error('Invalid jobs API response')
  }

  careerPages = data.jobs.map((job) => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(job.slug)) {
      throw new Error('Invalid vacancy slug')
    }

    return `/careers/${job.slug}`
  })
} catch (error) {
  console.error('Sitemap generation stopped:', error.message)
  console.error('Existing sitemap has not been overwritten.')
  process.exit(1)
}

// Insight and case study detail pages
const insightPages = [
  '/insights/air-gapped-openshift-for-ai',
  '/insights/one-pane-of-glass-unified-observability',
  '/insights/detect-early-recover-clean',
  '/insights/one-platform-three-workloads',
  '/insights/two-employee-types-one-login',
  '/insights/why-every-enterprise-deploying-ai-needs-a-red-team',
  '/insights/shadow-ai-invisible-risk',
]

// Combine all indexable website pages
const pages = [
  ...mainPages,
  ...solutionPages,
  ...industryPages,
  ...careerPages,
  ...insightPages,
]

const uniquePages = [...new Set(pages)]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniquePages
  .map(
    (path) => `  <url>
    <loc>${baseUrl}${path}</loc>
  </url>`,
  )
  .join('\n')}
</urlset>
`

writeFileSync(
  new URL('../public/sitemap.xml', import.meta.url),
  sitemap,
  'utf8',
)

console.log('Sitemap generated successfully.')
console.log(`Website domain: ${baseUrl}`)
console.log(`Total URLs: ${uniquePages.length}`)
console.log('File: public/sitemap.xml')