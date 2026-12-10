import { describe, it, expect, beforeAll } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import IndustryPage from '../pages/IndustryPage'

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

describe('IndustryPage', () => {
  it('renders the Industry page without crashing', () => {
    const { container } = render(
      <MemoryRouter>
        <IndustryPage />
      </MemoryRouter>
    )

    expect(container.firstChild).toBeInTheDocument()
  })
})