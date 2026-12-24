/**
 * JobDetailPage - /careers/:slug
 */

import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import JobApplicationForm from '../components/careers/JobApplicationForm'
import usePageMeta from '../hooks/usePageMeta'
import { formatOpenings } from '../data/careers/jobs'
import { getPublicJob } from '../services/api'

export default function JobDetailPage() {
  const { slug } = useParams()
  const location = useLocation()
  const [result, setResult] = useState(null)
  const [retry, setRetry] = useState(0)

  const current = result?.slug === slug && result?.retry === retry
    ? result
    : null

  const job = current?.job || null
  const loading = !current
  const error = current?.error || ''
  const notFound = current?.notFound === true

  useEffect(() => {
    let active = true
    const controller = new AbortController()

    getPublicJob(slug, { signal: controller.signal })
      .then((data) => {
        if (active) {
          setResult({ slug, retry, job: data.job })
        }
      })
      .catch((err) => {
        if (active) {
          setResult({
            slug,
            retry,
            job: null,
            notFound: err.status === 404,
            error: err.message,
          })
        }
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [slug, retry])

  usePageMeta({
    title: job
      ? `${job.title} | Careers | SBA Info Solutions`
      : 'Role | Careers | SBA Info Solutions',
    description: job?.summary || '',
    path: job ? `/careers/${job.slug}` : '/careers',
    robots: job ? 'index, follow' : 'noindex, follow',
  })

  useEffect(() => {
    if (!job) return

    if (location.hash === '#apply') {
      requestAnimationFrame(() => {
        document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })
      })
      return
    }
    window.scrollTo(0, 0)
  }, [slug, location.hash, job])

  if (notFound) {
    return <Navigate to="/careers#open-roles" replace />
  }

  if (loading || error || !job) {
    return (
      <div className="relative min-h-screen bg-white text-black">
        <Header />
        <main className="page-hero mx-auto max-w-[800px] px-5 pb-16">
          {loading ? (
            <p role="status">Loading vacancy details...</p>
          ) : (
            <>
              <p role="alert">
                Unable to load vacancy details. {error}
              </p>
              <button
                type="button"
                onClick={() => setRetry((value) => value + 1)}
                className="mt-5 min-h-11 rounded-md bg-primary-red px-5 py-2 font-bold text-white"
              >
                Try Again
              </button>
            </>
          )}
          <Link
            to="/careers#open-roles"
            className="mt-6 block text-primary-red hover:underline"
          >
            Back to open roles
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const metaItems = [
    { label: 'Department', value: job.department },
    { label: 'Openings', value: formatOpenings(job.openings) },
    { label: 'Experience', value: job.experience },
    { label: 'Location', value: job.location },
    { label: 'Work mode', value: job.workMode },
    { label: 'Employment', value: job.employmentType },
  ]

  return (
    <div className="relative min-h-screen bg-white text-black">
      <Header />
      <main>
        <article className="page-hero bg-white pb-12 sm:pb-16">
          <div className="mx-auto max-w-[800px] px-5 sm:px-6 lg:px-10">
            <p className="font-heading text-xs font-bold tracking-[0.22em] text-primary-red uppercase">
              {job.department}
            </p>
            <h1 className="mt-4 font-heading text-[1.85rem] font-extrabold leading-[1.15] tracking-tight text-black sm:text-4xl">
              {job.title}
            </h1>
            <p className="mt-4 font-body text-base leading-[1.6] text-black/70">{job.summary}</p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {metaItems.map((item) => (
                <div key={item.label} className="border border-black/15 px-4 py-3">
                  <dt className="font-heading text-[11px] font-bold tracking-wide text-black/60 uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 font-body text-sm text-black">
                    {item.label === 'Location' ? (
                      <MapPin className="h-3.5 w-3.5 text-primary-red" aria-hidden="true" />
                    ) : null}
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#apply"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary-red px-6 py-3 font-heading text-sm font-bold tracking-wide text-white uppercase transition-all duration-200 hover:bg-[#ff1a24] hover:shadow-[0_0_24px_rgba(231,0,11,0.3)] active:scale-[0.98] active:bg-[#b90009] active:shadow-[0_0_18px_rgba(231,0,11,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red"
              >
                Apply for this Role
              </a>
              <Link
                to="/careers#open-roles"
                className="relative inline-flex max-lg:min-h-[44px] items-center font-heading text-sm font-semibold text-black transition-colors duration-200 hover:text-primary-red active:text-primary-red focus-visible:text-primary-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red after:absolute after:bottom-[-3px] after:left-0 after:h-[2px] after:w-0 after:bg-primary-red after:transition-all after:duration-200 hover:after:w-full active:after:w-full focus-visible:after:w-full"
              >
                  ← Back to open roles
              </Link>
            </div>
          </div>
        </article>

        <div className="mx-auto max-w-[800px] space-y-12 px-5 pb-16 sm:px-6 lg:px-10">
          <section aria-labelledby="responsibilities-heading">
            <h2
              id="responsibilities-heading"
              className="font-heading text-xl font-extrabold tracking-tight text-black"
            >
              Key responsibilities
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 font-body text-base leading-[1.6] text-black/80">
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="skills-heading">
            <h2
              id="skills-heading"
              className="font-heading text-xl font-extrabold tracking-tight text-black"
            >
              Preferred skills
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 font-body text-base leading-[1.6] text-black/80">
              {job.preferredSkills.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="education-heading">
            <h2
              id="education-heading"
              className="font-heading text-xl font-extrabold tracking-tight text-black"
            >
              Education / certification
            </h2>
            <p className="mt-4 font-body text-base leading-[1.6] text-black/80">{job.education}</p>
          </section>

          <section aria-labelledby="benefits-heading">
            <h2
              id="benefits-heading"
              className="font-heading text-xl font-extrabold tracking-tight text-black"
            >
              Benefits
            </h2>
            <p className="mt-4 font-body text-base leading-[1.6] text-black/80">{job.benefits}</p>
          </section>

          <section
            id="apply"
            className="scroll-mt-28 border border-black/15 p-5 sm:p-8"
            aria-label="Application form"
          >
            <JobApplicationForm key={job.id} job={job} />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
