import { describe, it, expect, vi, beforeAll, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactSection from '../components/home/ContactSection'
import { submitContactEnquiry } from '../services/api'

vi.mock('../services/api', () => ({
  submitContactEnquiry: vi.fn(),
}))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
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

  const createMotionMock = (tag) =>
    React.forwardRef((props, ref) => {
      const rest = { ...props }

      delete rest.initial
      delete rest.whileInView
      delete rest.viewport
      delete rest.transition
      delete rest.animate

      return React.createElement(tag, { ...rest, ref })
    })

  return {
    motion: {
      section: createMotionMock('section'),
      div: createMotionMock('div'),
      form: createMotionMock('form'),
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
    submitContactEnquiry.mockResolvedValueOnce({
      success: true,
      message: 'Enquiry submitted successfully.',
    })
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
      await screen.findByText(
        'Thank you - we have received your enquiry.'
      )
    ).toBeInTheDocument()
  })

  it('preserves form data and rejects false success when API fails', async () => {
    submitContactEnquiry.mockRejectedValueOnce(
      new Error('Unable to connect to the server.')
    )

    const user = userEvent.setup()
    render(<ContactSection variant="footer" />)

    await user.type(
      screen.getByLabelText(/name/i),
      'Test User'
    )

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
      'Testing backend failure handling'
    )

    await user.click(
      screen.getAllByRole('button', { name: /submit/i })[0]
    )

    expect(
      await screen.findByText('Unable to connect to the server.')
    ).toBeInTheDocument()

    expect(
      screen.queryByText(/Thank you.*received your enquiry/i)
    ).not.toBeInTheDocument()

    expect(
      screen.getByLabelText(/name/i)
    ).toHaveValue('Test User')

    expect(
      screen.getByLabelText(/work email/i)
    ).toHaveValue('test@example.com')

    expect(
      screen.getAllByRole('button', { name: /submit/i })[0]
    ).toBeEnabled()

    expect(submitContactEnquiry).toHaveBeenCalledTimes(1)

    expect(submitContactEnquiry).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Test User',
        email: 'test@example.com',
        source: 'footer',
      })
    )
  })
})
