import { describe, it, expect, beforeAll } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CareersPage from '../pages/CareersPage'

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
  it('renders the Careers page without crashing', () => {
    const { container } = render(
      <MemoryRouter>
        <CareersPage />
      </MemoryRouter>
    )

    expect(container.firstChild).toBeInTheDocument()
  })
})