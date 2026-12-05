import { describe, it, expect, beforeAll } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import IndustriesOverviewPage from '../pages/IndustriesOverviewPage'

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

describe('IndustriesOverviewPage', () => {
  it('renders the Industries Overview page without crashing', () => {
    const { container } = render(
      <MemoryRouter>
        <IndustriesOverviewPage />
      </MemoryRouter>
    )

    expect(container.firstChild).toBeInTheDocument()
  })
})