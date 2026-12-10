import { describe, it, expect, beforeAll } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import SolutionsOverviewPage from '../pages/SolutionsOverviewPage'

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

describe('SolutionsOverviewPage', () => {
  it('renders the Solutions Overview page without crashing', () => {
    const { container } = render(
      <MemoryRouter>
        <SolutionsOverviewPage />
      </MemoryRouter>
    )

    expect(container.firstChild).toBeInTheDocument()
  })
})