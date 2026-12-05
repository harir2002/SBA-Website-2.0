import { describe, it, expect, beforeAll } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import JobDetailPage from '../pages/JobDetailPage'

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
  it('renders a valid job details page', () => {
    render(
      <MemoryRouter initialEntries={['/careers/software-engineer-intern']}>
        <Routes>
          <Route path="/careers/:slug" element={<JobDetailPage />} />
        </Routes>
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: 'Software Engineer Intern' })
    ).toBeInTheDocument()
  })
})