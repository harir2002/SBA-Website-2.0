
import { useCallback, useEffect, useState } from 'react'

import AdminLogin from '../components/admin/AdminLogin'
import AdminDashboard from '../components/admin/AdminDashboard'
import AdminAccountSettings from '../components/admin/AdminAccountSettings'
import AdminHeader from '../components/admin/AdminHeader'

import {
  getAdminSession,
  adminLogout,
} from '../services/adminApi'

export default function AdminPage() {
  const [session, setSession] = useState(null)
  const [accountMode, setAccountMode] = useState(false)
  const [checkingSession, setCheckingSession] = useState(true)
  const [sessionError, setSessionError] = useState('')
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  // Prevent search engine indexing of the admin page.
  useEffect(() => {
    const previousTitle = document.title

    document.title = 'Admin Portal | SBA Info Solutions'

    let robots = document.querySelector('meta[name="robots"]')
    const existingRobots = Boolean(robots)
    const previousContent = robots?.getAttribute('content')

    if (!robots) {
      robots = document.createElement('meta')
      robots.setAttribute('name', 'robots')
      document.head.appendChild(robots)
    }

    robots.setAttribute('content', 'noindex, nofollow, noarchive')

    return () => {
      document.title = previousTitle

      if (!existingRobots) {
        robots.remove()
      } else if (previousContent !== null) {
        robots.setAttribute('content', previousContent)
      } else {
        robots.removeAttribute('content')
      }
    }
  }, [])

  // Verify the administrator's existing session.
  useEffect(() => {
    let active = true

    async function checkSession() {
      setCheckingSession(true)
      setSessionError('')

      try {
        const data = await getAdminSession()

        if (active) {
          setSession({
            admin: data.admin,
            csrfToken: data.csrfToken,
          })
        }
      } catch (error) {
        if (!active) return

        setSession(null)

        if (error.status !== 401) {
          setSessionError(
            error.message || 'Unable to verify administrator session.'
          )
        }
      } finally {
        if (active) setCheckingSession(false)
      }
    }

    checkSession()

    return () => {
      active = false
    }
  }, [retryCount])

  const handleLogin = useCallback((data, mode = 'dashboard') => {
    setAccountMode(mode === 'settings')
    setSession({
      admin: data.admin,
      csrfToken: data.csrfToken,
    })

    setSessionError('')
    setLogoutError('')
  }, [])

  const handleSessionExpired = useCallback(() => {
    setAccountMode(false)
    setSession(null)
    setLogoutError('')
  }, [])

  async function handleLogout() {
    if (!session || isLoggingOut) return

    setIsLoggingOut(true)
    setLogoutError('')

    try {
      await adminLogout(session.csrfToken)
      setAccountMode(false)
      setSession(null)
    } catch (error) {
      if (error.status === 401) {
        setSession(null)
      } else {
        setLogoutError(
          error.message || 'Unable to sign out. Please try again.'
        )
      }
    } finally {
      setIsLoggingOut(false)
    }
  }

  if (checkingSession) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-5 text-white">
        <p role="status" className="text-sm text-white/70">
          Verifying administrator session...
        </p>
      </main>
    )
  }

  if (sessionError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-5 text-white">
        <section className="w-full max-w-md space-y-5 rounded-xl border border-white/15 bg-[#111111] p-6 text-center">
          <h1 className="font-heading text-xl font-bold">
            Admin Portal
          </h1>

          <p role="alert" className="text-sm text-red-400">
            {sessionError}
          </p>

          <button
            type="button"
            onClick={() => setRetryCount((previous) => previous + 1)}
            className="min-h-[44px] rounded-md bg-primary-red px-6 py-3 text-sm font-bold text-white"
          >
            Try Again
          </button>
        </section>
      </main>
    )
  }

  if (session && accountMode) {
    return (
      <main className="page-hero min-h-screen bg-black px-4 pb-12 text-white">
        <AdminHeader />

        <div className="mx-auto max-w-3xl space-y-5">
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="min-h-[44px] text-sm font-semibold text-white/70 underline hover:text-primary-red active:text-primary-red"
          >
            {isLoggingOut ? 'Signing out...' : 'Back to Login'}
          </button>

          {logoutError && (
            <p role="alert" className="text-sm text-red-400">
              {logoutError}
            </p>
          )}

          <AdminAccountSettings
            admin={session.admin}
            onSessionExpired={handleSessionExpired}
          />
        </div>
      </main>
    )
  }

  if (!session) {
    return <AdminLogin onLogin={handleLogin} />
  }

  return (
    <AdminDashboard
      csrfToken={session.csrfToken}
      admin={session.admin}
      onLogout={handleLogout}
      onSessionExpired={handleSessionExpired}
      isLoggingOut={isLoggingOut}
      logoutError={logoutError}
    />
  )
}
