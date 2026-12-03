import { describe, it, expect, beforeAll } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import InsightsPage from '../pages/InsightsPage'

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

describe('InsightsPage', () => {
  it('renders the Insights page without crashing', () => {
    const { container } = render(
      <MemoryRouter>
        <InsightsPage />
      </MemoryRouter>
    )

    expect(container.firstChild).toBeInTheDocument()
  })
})