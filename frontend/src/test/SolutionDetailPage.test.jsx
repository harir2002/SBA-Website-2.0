import { describe, it, expect, beforeAll } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import SolutionDetailPage from '../pages/SolutionDetailPage'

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

describe('SolutionDetailPage', () => {
  it('renders the Solution Detail page without crashing', () => {
    const { container } = render(
      <MemoryRouter>
        <SolutionDetailPage />
      </MemoryRouter>
    )

    expect(container.firstChild).toBeInTheDocument()
  })
})