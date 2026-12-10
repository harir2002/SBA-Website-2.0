import { describe, it, expect, beforeAll, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import JobDetailPage from '../pages/JobDetailPage'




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

describe('JobDetailPage', () => {
  it('renders a valid job details page', async () => {
    render(
      <MemoryRouter initialEntries={['/careers/software-engineer-intern']}>
        <Routes>
          <Route path="/careers/:slug" element={<JobDetailPage />} />
        </Routes>
      </MemoryRouter>
    )

    expect(
      await screen.findByRole('heading', { name: 'Software Engineer Intern' })
    ).toBeInTheDocument()
  })
})