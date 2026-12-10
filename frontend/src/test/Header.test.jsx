
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Header from '../components/layout/Header'

describe('Header Component', () => {
  it('renders the header correctly', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    )

    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('shows the main navigation buttons', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    )

    const navigation = screen.getAllByRole('navigation', {
      name: /main navigation/i,
    })[0]

    expect(
      within(navigation).getByRole('button', {
        name: /about sba/i,
      })
    ).toBeInTheDocument()

    expect(
      within(navigation).getByRole('button', {
        name: /^solutions$/i,
      })
    ).toBeInTheDocument()

    expect(
      within(navigation).getByRole('button', {
        name: /^industries$/i,
      })
    ).toBeInTheDocument()
  })

  it('opens the Solutions dropdown on hover', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    )

    const navigation = screen.getAllByRole('navigation', {
      name: /main navigation/i,
    })[0]

    const solutionsButton = within(navigation).getByRole('button', {
      name: /^solutions$/i,
    })

    await user.hover(solutionsButton)

    expect(solutionsButton).toHaveAttribute('aria-expanded', 'true')
  })

  it('opens the mobile navigation when the menu button is clicked', async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>
  )

  const menuButton = screen.getAllByRole('button', {
  name: 'Open menu',
})[0]

  await user.click(menuButton)

  expect(
    screen.getByRole('navigation', {
      name: /mobile navigation/i,
    })
  ).toBeInTheDocument()
})
it('opens the Solutions submenu in the mobile navigation', async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>
  )

  const menuButton = screen.getAllByRole('button', {
    name: 'Open menu',
  })[0]

  await user.click(menuButton)

  const mobileNavigation = screen.getAllByRole('navigation', {
    name: /mobile navigation/i,
  })[0]

  const solutionsButton = within(mobileNavigation).getByRole('button', {
    name: /^solutions$/i,
  })

  await user.click(solutionsButton)

  expect(solutionsButton).toHaveAttribute('aria-expanded', 'true')
})
})
