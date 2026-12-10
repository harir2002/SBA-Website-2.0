import { describe, it, expect, beforeAll } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CaseStudiesPage from '../pages/CaseStudiesPage'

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

describe('CaseStudiesPage', () => {
  it('renders the Case Studies page without crashing', () => {
    const { container } = render(
      <MemoryRouter>
        <CaseStudiesPage />
      </MemoryRouter>
    )

    expect(container.firstChild).toBeInTheDocument()
  })
})
