/**
 * SearchPage — local content search via ?q=
 */

import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import usePageMeta from '../hooks/usePageMeta'
import { searchSite } from '../utils/siteSearch'
import { getPublicJobs } from '../services/api'

export default function SearchPage() {
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  const [jobResult, setJobResult] = useState(null)
  const [retry, setRetry] = useState(0)

  const current = jobResult?.query === q && jobResult?.retry === retry
    ? jobResult
    : null

  const loading = Boolean(q.trim()) && !current
  const jobError = current?.error || ''

  const results = useMemo(
    () => searchSite(q, current?.jobs || []),
    [q, current],
  )

  useEffect(() => {
    if (!q.trim()) return

    let active = true
    const controller = new AbortController()

    getPublicJobs({ signal: controller.signal })
      .then((data) => {
        if (active) {
          setJobResult({ query: q, retry, jobs: data.jobs })
        }
      })
      .catch((err) => {
        if (active) {
          setJobResult({
            query: q,
            retry,
            jobs: [],
            error: err.message,
          })
        }
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [q, retry])

usePageMeta({
  title: q ? `Search: ${q} | SBA Info Solutions` : 'Search | SBA Info Solutions',
  description: 'Search SBA Info Solutions solutions, industries, careers, and insights.',
  path: q ? `/search?q=${encodeURIComponent(q)}` : '/search',
  robots: 'noindex, follow',
})

  return (
    <div className="relative min-h-screen bg-black text-white">
      <Header />
      <main className="page-hero mx-auto max-w-[800px] px-5 pb-20 sm:px-6 lg:px-10">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white">
          Search
        </h1>
        {q ? (
          <p className="mt-3 font-body text-sm text-white/55">
            Results for “{q}”
          </p>
        ) : (
          <p className="mt-3 font-body text-sm text-white/55">
            Enter a search term in the header to find solutions, industries, careers, and insights.
          </p>
        )}

        {loading ? (
          <p className="mt-6 text-white/70" role="status">
            Checking current vacancies...
          </p>
        ) : null}

        {jobError ? (
          <div className="mt-6 border border-primary-red/40 p-4">
            <p role="alert">
              Career search is temporarily unavailable.
              Other website results remain available.
            </p>
            <button
              type="button"
              onClick={() => setRetry((value) => value + 1)}
              className="mt-3 min-h-11 rounded-md bg-primary-red px-5 py-2 font-bold text-white"
            >
              Try Again
            </button>
          </div>
        ) : null}

        {q && !loading && !jobError && results.length === 0 ? (
          <p className="mt-10 font-body text-base text-white/55" role="status">
            No results found for “{q}”.
          </p>
        ) : null}

        {results.length > 0 ? (
          <ul className="mt-10 space-y-6">
            {results.map((item) => (
              <li key={item.href} className="border-b border-white/15 pb-6">
                <p className="font-heading text-[10px] font-bold tracking-[0.2em] text-primary-red uppercase">
                  {item.type}
                </p>
                <h2 className="mt-2 font-heading text-xl font-bold text-white">
                  <Link
                    to={item.href}
                    className="hover:text-primary-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red"
                  >
                    {item.title}
                  </Link>
                </h2>
                {item.dek ? (
                  <p className="mt-2 font-body text-sm leading-relaxed text-white/55">{item.dek}</p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </main>
      <Footer />
    </div>
  )
}
