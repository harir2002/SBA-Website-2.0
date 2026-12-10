import { useState } from 'react'
import { ShieldCheck, Eye, EyeOff } from 'lucide-react'
import {
  getAdminSession,
  updateAdminAccount,
} from '../../services/adminApi'

export default function AdminAccountSettings({
  admin,
  onSessionExpired,
}) {
  const [username, setUsername] = useState(admin.username)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPasswords, setShowPasswords] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    if (saving) return

    setError('')

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.')
      return
    }

    setSaving(true)

    try {
      const session = await getAdminSession()

      await updateAdminAccount({
        username: username.trim(),
        currentPassword,
        newPassword,
        confirmPassword,
      }, session.csrfToken)

      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')

      window.alert(
        'Account updated successfully. Please sign in again.'
      )

      onSessionExpired()
    } catch (err) {
      if (err.status === 401) {
        onSessionExpired()
        return
      }

      setError(err.message || 'Unable to update account.')
    } finally {
      setSaving(false)
    }
  }

  const inputClass =
    'mt-2 min-h-[44px] w-full rounded-md border border-white/20 bg-black px-4 py-3 font-body text-sm text-white outline-none focus:border-primary-red focus:ring-2 focus:ring-primary-red/30'

  return (
    <section
      id="admin-account-settings"
      className="scroll-mt-[calc(var(--header-height)+24px)] rounded-2xl border border-white/15 bg-[#111111] p-6 sm:p-8"
    >
      <div className="mb-6 flex items-center gap-3">
        <ShieldCheck className="text-primary-red" size={28} />
        <h2 className="font-heading text-2xl font-bold">
          Account Settings
        </h2>
      </div>

      <p className="mb-6 text-sm text-white/70">
        Update your administrator username or password.
        Your current password is required for security.
      </p>

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl space-y-5"
      >
        <div>
          <label
            htmlFor="settings-username"
            className="font-heading text-sm font-semibold"
          >
            Username
          </label>

          <input data-admin-input="true"
            id="settings-username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            minLength={4}
            maxLength={50}
            required
            disabled={saving}
            className={inputClass}
          />
        </div>

        {[
          {
            id: 'current-password',
            label: 'Current Password',
            value: currentPassword,
            setter: setCurrentPassword,
            required: true,
            autocomplete: 'current-password',
          },
          {
            id: 'new-password',
            label: 'New Password (Optional)',
            value: newPassword,
            setter: setNewPassword,
            required: false,
            autocomplete: 'new-password',
          },
          {
            id: 'confirm-password',
            label: 'Confirm New Password',
            value: confirmPassword,
            setter: setConfirmPassword,
            required: Boolean(newPassword),
            autocomplete: 'new-password',
          },
        ].map((field) => (
          <div key={field.id}>
            <label
              htmlFor={field.id}
              className="font-heading text-sm font-semibold"
            >
              {field.label}
            </label>

            <input data-admin-input="true"
              id={field.id}
              type={showPasswords ? 'text' : 'password'}
              autoComplete={field.autocomplete}
              value={field.value}
              onChange={(e) => field.setter(e.target.value)}
              required={field.required}
              minLength={12}
              maxLength={128}
              disabled={saving}
              className={inputClass}
            />
          </div>
        ))}

        <button
          type="button"
          onClick={() => setShowPasswords((value) => !value)}
          aria-pressed={showPasswords}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm text-white/70 hover:text-primary-red active:text-primary-red"
        >
          {showPasswords ? <EyeOff size={18} /> : <Eye size={18} />}
          {showPasswords ? 'Hide passwords' : 'Show passwords'}
        </button>

        <p className="text-sm text-white/60">
          Use a password of 12-128 characters.
          Leave both new password fields empty to change only
          your username.
        </p>

        {error && (
          <p
            role="alert"
            className="rounded-md border border-red-500/30 p-3 text-sm text-red-400"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          aria-busy={saving}
          className="min-h-[44px] rounded-md bg-primary-red px-6 py-3 font-heading text-sm font-bold uppercase text-white transition-all hover:brightness-110 active:brightness-75 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>

        <p className="text-xs text-white/60">
          You will need to sign in again after changing your
          credentials. Website records will not be affected.
        </p>
      </form>
    </section>
  )
}