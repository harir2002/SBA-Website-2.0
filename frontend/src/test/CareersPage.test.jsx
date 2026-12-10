import { describe, it, expect, beforeAll, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CareersPage from '../pages/CareersPage'




vi.mock('../services/api', async (importOriginal) => {
  const actual = await importOriginal()
  const { JOBS } = await import('../data/careers/jobs')

  return {
    ...actual,
    getPublicJobs: vi.fn(async () => ({
      success: true,
      jobs: JOBS.filter(job => job.status === 'Open')
    })),
    getPublicJob: vi.fn(async (slug) => ({
      success: true,
      job: JOBS.find(job => job.slug === slug)
    }))
  }
})

beforeAll(() => {
  globalThis.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  window.matchMedia = () => ({
    matches: false,
    media: '',
    onchange: null,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return false
    }
  })
})

describe('CareersPage', () => {
  it('renders the Careers page and API vacancies', async () => {
    const { container } = render(
      <MemoryRouter>
        <CareersPage />
      </MemoryRouter>
    )

    expect(container.firstChild).toBeInTheDocument()
    expect(await screen.findByText('Software Engineer Intern')).toBeInTheDocument()
  })
})