
import { useState } from 'react'
import AdminHeader from './AdminHeader'
import { ShieldCheck, Eye, EyeOff } from 'lucide-react'
import { adminLogin } from '../../services/adminApi'

export default function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [mode, setMode] = useState('dashboard')
  const [showRecovery, setShowRecovery] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) return

    setError('')

    if (!username.trim() || !password) {
      setError('Please enter your username and password.')
      return
    }

    setIsSubmitting(true)

    try {
      const data = await adminLogin(username.trim(), password)
      setPassword('')
      onLogin(data, mode)
    } catch (err) {
      setError(err.message || 'Unable to complete login.')
      setPassword('')
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'mt-2 w-full min-h-[44px] rounded-md border border-white/20 bg-black px-4 py-3 text-sm text-white outline-none focus:border-primary-red focus:ring-2 focus:ring-primary-red/30'

  return (
    <main className="page-hero flex min-h-screen items-center justify-center bg-black px-4 pb-12 text-white">
      <AdminHeader />
      <section
        className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#111111] p-6 transition-colors duration-200 [@media(hover:hover)]:hover:border-primary-red sm:p-10"
        aria-labelledby="admin-login-heading"
      >
        <div className="mb-8 text-center">
          <ShieldCheck
            className="mx-auto mb-4 h-12 w-12 text-primary-red"
            aria-hidden="true"
          />

          <p className="mb-2 font-heading text-sm font-bold tracking-widest text-primary-red">
            SECURE ADMIN ACCESS
          </p>

          <h1
            id="admin-login-heading"
            className="font-heading text-3xl font-bold sm:text-4xl"
          >
            {mode === 'settings' ? 'Account Settings' : 'Admin Portal'}
          </h1>

          <p className="mt-2 font-body text-sm text-white/70">
            {mode === 'settings'
              ? 'Verify your existing credentials to update your account.'
              : 'Sign in to manage website enquiries and job applications.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="admin-username"
              className="font-heading text-sm font-semibold"
            >
              Username
            </label>

            <input data-admin-input="true"
              id="admin-username"
              name="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              maxLength={50}
              required
              disabled={isSubmitting}
              className={inputClass}
              placeholder="Enter username"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="font-heading text-sm font-semibold"
            >
              Password
            </label>

            <div className="relative">
              <input data-admin-input="true"
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                maxLength={128}
                required
                disabled={isSubmitting}
                className={`${inputClass} pr-14`}
                placeholder="Enter password"
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-1 top-2 flex h-11 w-11 items-center justify-center text-white/70 transition-colors [@media(hover:hover)]:hover:text-primary-red active:text-primary-red"
              >
                {showPassword ? (
                  <EyeOff size={19} aria-hidden="true" />
                ) : (
                  <Eye size={19} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="min-h-[44px] w-full rounded-md bg-primary-red px-5 py-3 font-heading text-sm font-bold uppercase text-white cursor-pointer transition-all duration-200 [@media(hover:hover)]:hover:brightness-110 active:brightness-75 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? 'Verifying...'
              : mode === 'settings'
                ? 'Verify Credentials'
                : 'Sign In'}
          </button>
        </form>

        <div className="mt-5 flex flex-wrap justify-between gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => {
              setMode(mode === 'settings' ? 'dashboard' : 'settings')
              setPassword('')
              setError('')
              setShowRecovery(false)
            }}
            className="min-h-[44px] text-sm font-semibold text-white/80 hover:text-primary-red active:text-primary-red"
          >
            {mode === 'settings' ? 'Back to Sign In' : 'Account Settings'}
          </button>

          <button
            type="button"
            disabled={isSubmitting}
            aria-expanded={showRecovery}
            onClick={() => setShowRecovery((value) => !value)}
            className="min-h-[44px] text-sm font-semibold text-white/80 hover:text-primary-red active:text-primary-red"
          >
            Forgot Password?
          </button>
        </div>

        {showRecovery && (
          <div className="mt-3 rounded-lg border border-white/20 bg-black p-4">
            <h2 className="font-heading font-semibold text-primary-red">
              Password Recovery
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Contact your authorized SBA IT or server administrator
              to verify your identity and request a secure password reset.
              Never share your existing password.
            </p>
          </div>
        )}

        <div className="mt-6 border-t border-white/10 pt-5 text-center">
          <p className="font-body text-xs text-white/60">
            Authorized personnel only.
          </p>

          <a
            href="/"
            className="mt-3 inline-block text-sm text-white/70 underline hover:text-white"
          >
            Back to SBA Website
          </a>
        </div>
      </section>
    </main>
  )
}
