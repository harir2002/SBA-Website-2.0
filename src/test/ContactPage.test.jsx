import { describe, it, expect, beforeAll } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ContactPage from '../pages/ContactPage'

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

describe('ContactPage', () => {
  it('renders the Contact page without crashing', () => {
    const { container } = render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>
    )

    expect(container.firstChild).toBeInTheDocument()
  })
})