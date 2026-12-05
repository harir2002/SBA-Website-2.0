import { describe, it, expect, vi, beforeAll } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Footer from '../components/layout/Footer'

beforeAll(() => {
  globalThis.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

vi.mock('../components/home/ContactSection', () => ({
  default: () => <div>Contact form</div>,
}))

describe('Footer Component', () => {
  it('renders the footer correctly', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    )

    expect(screen.getAllByText(/SBA Info Solutions/i).length).toBe(2)
    expect(screen.getByText(/all rights reserved/i)).toBeInTheDocument()
  })
    it('renders the footer navigation links', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    )

    expect(
      screen.getAllByRole('link', { name: 'Modernize the Core' })[0]
    ).toHaveAttribute('href', '/solutions/modernize-the-core')

    expect(
      screen.getAllByRole('link', { name: 'Overview' })[0]
    ).toHaveAttribute('href', '/industries')

    expect(
      screen.getAllByRole('link', { name: 'Careers' })[0]
    ).toHaveAttribute('href', '/careers')
  })
})