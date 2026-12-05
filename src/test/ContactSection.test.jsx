import { describe, it, expect, vi, beforeAll, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactSection from '../components/home/ContactSection'

afterEach(() => {
  cleanup()
})

beforeAll(() => {
  globalThis.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

vi.mock('framer-motion', async () => {
  const React = await import('react')

  return {
    motion: {
      section: React.forwardRef((props, ref) => {
        const {
          initial,
          whileInView,
          viewport,
          transition,
          ...rest
        } = props

        return React.createElement('section', { ...rest, ref })
      }),

      div: React.forwardRef((props, ref) => {
        const {
          initial,
          whileInView,
          viewport,
          transition,
          animate,
          ...rest
        } = props

        return React.createElement('div', { ...rest, ref })
      }),

      form: React.forwardRef((props, ref) => {
        const {
          initial,
          whileInView,
          viewport,
          transition,
          ...rest
        } = props

        return React.createElement('form', { ...rest, ref })
      }),
    },

    useReducedMotion: () => true,
  }
})

describe('ContactSection Component', () => {
  it('renders the contact form fields', () => {
    render(<ContactSection />)

    expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/work email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/company/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument()

    expect(
      screen.getAllByRole('button', { name: /submit/i })[0]
    ).toBeInTheDocument()
  })

  it('shows validation errors when submitted empty', async () => {
    const user = userEvent.setup()
    render(<ContactSection />)

    await user.click(
      screen.getAllByRole('button', { name: /submit/i })[0]
    )

    expect(screen.getByText('Name is required.')).toBeInTheDocument()
    expect(screen.getByText('Work email is required.')).toBeInTheDocument()
    expect(screen.getByText('Company is required.')).toBeInTheDocument()
    expect(screen.getByText('Phone number is required.')).toBeInTheDocument()
    expect(screen.getByText('Message is required.')).toBeInTheDocument()
  })

  it('shows an error for an invalid email', async () => {
    const user = userEvent.setup()
    render(<ContactSection />)

    await user.type(screen.getByLabelText(/name/i), 'Test User')
    await user.type(
      screen.getByLabelText(/work email/i),
      'wrong-email'
    )
    await user.type(
      screen.getByLabelText(/phone number/i),
      '9876543210'
    )
    await user.type(
      screen.getByLabelText(/company/i),
      'Test Company'
    )
    await user.type(
      screen.getByLabelText(/message/i),
      'Testing the contact form'
    )

    await user.click(
      screen.getAllByRole('button', { name: /submit/i })[0]
    )

    expect(
      screen.getByText('Enter a valid email address.')
    ).toBeInTheDocument()
  })

  it('shows a thank-you message after valid submission', async () => {
    const user = userEvent.setup()
    render(<ContactSection />)

    await user.type(screen.getByLabelText(/name/i), 'Test User')
    await user.type(
      screen.getByLabelText(/work email/i),
      'test@example.com'
    )
    await user.type(
      screen.getByLabelText(/phone number/i),
      '9876543210'
    )
    await user.type(
      screen.getByLabelText(/company/i),
      'Test Company'
    )
    await user.type(
      screen.getByLabelText(/message/i),
      'Testing successful submission'
    )

    await user.click(
      screen.getAllByRole('button', { name: /submit/i })[0]
    )

    expect(
      screen.getByText(
        'Thank you — we have received your enquiry.'
      )
    ).toBeInTheDocument()
  })
})
