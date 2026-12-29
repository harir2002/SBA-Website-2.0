
import { useState } from 'react'
import { Menu, X, LogOut } from 'lucide-react'
import sbaLogo from '../../assets/sba-logo.webp'

const navClass =
  'min-h-[44px] whitespace-nowrap font-heading text-sm font-semibold cursor-pointer transition-colors duration-200 [@media(hover:hover)]:hover:text-primary-red active:text-primary-red focus-visible:text-primary-red focus-visible:outline focus-visible:outline-primary-red'

const buttonClass =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-primary-red px-4 py-2 font-heading text-sm font-bold uppercase text-white cursor-pointer transition-all duration-200 [@media(hover:hover)]:hover:brightness-110 [@media(hover:hover)]:hover:scale-[1.02] active:brightness-75 disabled:opacity-50'

export default function AdminHeader({
  admin,
  activeTab,
  onNavigate,
  onLogout,
  isLoggingOut = false,
}) {
  const [open, setOpen] = useState(false)

  const navigation = [
    { id: 'overview', label: 'Overview' },
    { id: 'contacts', label: 'Contact Enquiries' },
    { id: 'applications', label: 'Job Applications' },
    { id: 'hr-posts', label: 'HR Posts' },

  ]

  function handleNavigate(id) {
    setOpen(false)
    onNavigate?.(id)
  }

  function handleLogout() {
    setOpen(false)
    onLogout?.()
  }

  return (
    <header
      className="site-header is-scrolled bg-black! text-white!"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
    >
      <div className="site-header__inner mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <a
          href={admin ? '/admin' : '/'}
          className="flex shrink-0 items-center gap-3"
          aria-label="SBA Info Solutions"
        >
          <img
            src={sbaLogo}
            alt="SBA Info Solutions"
            className="h-14 w-auto sm:h-16 lg:h-[4.5rem]"
          />

          <span className="border-l border-white/20 pl-3 font-heading text-sm font-semibold text-white">
            Admin Portal
          </span>
        </a>

        {admin ? (
          <>
            <nav
              className="hidden items-center gap-4 xl:flex"
              aria-label="Admin navigation"
            >
              {navigation.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  aria-pressed={activeTab === item.id}
                  className={`${navClass} ${
                    activeTab === item.id
                      ? 'text-primary-red'
                      : 'text-white/80'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className={buttonClass}
              >
                <LogOut size={16} aria-hidden="true" />
                {isLoggingOut ? 'Signing out...' : 'Logout'}
              </button>
            </nav>

            <button
              type="button"
              onClick={() => setOpen((previous) => !previous)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="admin-mobile-navigation"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-white transition-colors [@media(hover:hover)]:hover:text-primary-red active:text-primary-red xl:hidden"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </>
        ) : (
          <a href="/" className={navClass + ' flex items-center text-white/80'}>
            Back to Website
          </a>
        )}
      </div>

      {admin && open && (
        <nav
          id="admin-mobile-navigation"
          className="site-header__mobile bg-black! text-white! max-h-[calc(100dvh-72px)] overflow-y-auto px-4 pb-6 pt-4 xl:hidden"
          aria-label="Mobile admin navigation"
        >
          <div className="flex flex-col gap-2">
            {navigation.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-pressed={activeTab === item.id}
                className={`${navClass} text-left ${
                  activeTab === item.id
                    ? 'text-primary-red'
                    : 'text-white/80'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className={buttonClass}
            >
              <LogOut size={16} aria-hidden="true" />
              {isLoggingOut ? 'Signing out...' : 'Logout'}
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}
