import { describe, it, expect, vi, beforeAll } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import HomeV2 from '../pages/HomeV2'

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
    },
  })
})
describe('HomeV2 Component', () => {
  it('renders the Home page', () => {
    render(
      <MemoryRouter>
        <HomeV2 />
      </MemoryRouter>
    )

    expect(
      screen.getAllByText(/SBA INFO SOLUTIONS/i)[0]
    ).toBeInTheDocument()
  })
})