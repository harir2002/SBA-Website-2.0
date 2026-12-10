
import { useCallback, useEffect, useState } from 'react'
import { Plus, Pencil, RefreshCw, X } from 'lucide-react'

import {
  getAdminJobs,
  createAdminJob,
  updateAdminJob,
} from '../../services/adminApi'

const EMPTY_FORM = {
  title: '',
  department: '',
  openings: '1',
  experience: '',
  location: 'Chennai',
  workMode: '',
  employmentType: '',
  summary: '',
  responsibilities: '',
  preferredSkills: '',
  education: '',
  benefits: '',
  recruiterEmail: 'hr@sbainfo.in',
  status: 'Open',
}

const FIELDS = [
  ['title', 'Job Title', 200],
  ['department', 'Department', 100],
  ['experience', 'Experience', 150],
  ['location', 'Location', 150],
  ['workMode', 'Work Mode', 100],
  ['employmentType', 'Employment Type', 100],
  ['recruiterEmail', 'Recruiter Email', 254],
]

const LONG_FIELDS = [
  ['summary', 'Job Summary', 5000],
  ['responsibilities', 'Responsibilities (one per line)', 12000],
  ['preferredSkills', 'Preferred Skills (one per line)', 12000],
  ['education', 'Education', 2000],
  ['benefits', 'Benefits', 2000],
]

const inputClass =
  'w-full min-h-[44px] rounded-md border border-white/20 bg-black px-3 py-3 text-sm text-white outline-none focus:border-primary-red'

const buttonClass =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/20 px-4 py-2 text-sm font-semibold transition-colors hover:border-primary-red active:bg-primary-red focus-visible:outline focus-visible:outline-primary-red disabled:opacity-50'

const primaryClass =
  buttonClass + ' border-primary-red bg-primary-red text-white'

function toForm(job) {
  return {
    ...EMPTY_FORM,
    ...Object.fromEntries(
      Object.keys(EMPTY_FORM).map(key => [
        key,
        Array.isArray(job[key])
          ? job[key].join('\n')
          : String(job[key] ?? ''),
      ])
    ),
  }
}

function toPayload(form) {
  return {
    ...form,
    openings: Number(form.openings),
    responsibilities: form.responsibilities
      .split('\n')
      .map(value => value.trim())
      .filter(Boolean),
    preferredSkills: form.preferredSkills
      .split('\n')
      .map(value => value.trim())
      .filter(Boolean),
  }
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-white/15 bg-[#111111] p-5 transition-colors hover:border-primary-red">
      <p className="text-sm text-white/70">{label}</p>
      <p className="mt-2 font-heading text-3xl font-bold">
        {value}
      </p>
    </div>
  )
}

function JobDetails({ job }) {
  const details = [
    ['Department', job.department],
    ['Location', job.location],
    ['Experience', job.experience],
    ['Work Mode', job.workMode],
    ['Employment Type', job.employmentType],
    ['Recruiter Email', job.recruiterEmail],
    ['Education', job.education],
    ['Benefits', job.benefits],
    ['Job Summary', job.summary],
    ['Responsibilities', job.responsibilities],
    ['Preferred Skills', job.preferredSkills],
    ['Job URL', `/careers/${job.slug}`],
    ['Record Version', job.version],
  ]

  return (
    <dl className="mt-5 grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
      {details.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="mb-1 text-xs font-semibold uppercase text-white/60">
            {label}
          </dt>
          <dd className="whitespace-pre-wrap break-words text-sm">
            {Array.isArray(value) ? (
              <ul className="list-disc space-y-1 pl-5">
                {value.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            ) : (
              value ?? '-'
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export default function AdminHRPosts({
  csrfToken,
  onSessionExpired,
  isLoggingOut,
}) {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [editor, setEditor] = useState(null)
  const [form, setForm] = useState({ ...EMPTY_FORM })

  const loadJobs = useCallback(async (
    isCurrent = () => true
  ) => {
    setLoading(true)
    setError('')

    try {
      const result = await getAdminJobs()

      if (isCurrent()) {
        setJobs(result.jobs)
      }

      return true

    } catch (err) {
      if (!isCurrent()) return false

      if (err.status === 401) {
        onSessionExpired()
        return false
      }

      setError(err.message || 'Unable to load vacancies.')
      return false

    } finally {
      if (isCurrent()) setLoading(false)
    }
  }, [onSessionExpired])

  useEffect(() => {
    let active = true

    loadJobs(() => active)

    return () => {
      active = false
    }
  }, [loadJobs])

  function handleError(err) {
    if (err.status === 401) {
      onSessionExpired()
      return
    }

    if (err.status === 409) {
      setError(
        `${err.message || 'Vacancy conflict.'} ` +
        'Refresh the catalogue and review the latest details before retrying.'
      )
      return
    }

    setError(err.message || 'Unable to save vacancy.')
  }

  function openEditor(job = null) {
    setError('')
    setSuccess('')
    setEditor(job || { isNew: true })
    setForm(job ? toForm(job) : { ...EMPTY_FORM })
  }

  function closeEditor() {
    if (saving) return

    setEditor(null)
    setError('')
  }

  function changeField(key, value) {
    setForm(previous => ({
      ...previous,
      [key]: value,
    }))
  }

  async function handleSave(event) {
    event.preventDefault()

    if (saving || loading || isLoggingOut) return

    setError('')
    setSuccess('')

    const payload = toPayload(form)

    if (
      !Number.isSafeInteger(payload.openings) ||
      payload.openings < 0 ||
      payload.openings > 10000
    ) {
      setError('Enter a valid number of openings.')
      return
    }

    if (payload.status === 'Open' && payload.openings === 0) {
      setError('An open vacancy must have at least one opening.')
      return
    }

    if (
      !payload.responsibilities.length ||
      !payload.preferredSkills.length
    ) {
      setError('Enter responsibilities and preferred skills.')
      return
    }

    setSaving(true)

    try {
      if (editor.isNew) {
        await createAdminJob(payload, csrfToken)
      } else {
        await updateAdminJob(
          editor.id,
          {
            ...payload,
            version: editor.version,
          },
          csrfToken
        )
      }

      setSuccess(
        editor.isNew
          ? 'Vacancy created successfully.'
          : 'Vacancy updated successfully.'
      )

      setEditor(null)
      await loadJobs()

    } catch (err) {
      handleError(err)
    } finally {
      setSaving(false)
    }
  }

  async function changeStatus(job) {
    if (saving || loading || editor || isLoggingOut) return

    const status = job.status === 'Open'
      ? 'Closed'
      : 'Open'

    if (status === 'Open' && job.openings === 0) {
      setError('Edit the vacancy and add openings before reopening.')
      return
    }

    const confirmed = window.confirm(
      status === 'Closed'
        ? `Close "${job.title}"?\n\nExisting applications will be preserved.`
        : `Reopen "${job.title}"?`
    )

    if (!confirmed) return

    setSaving(true)
    setError('')
    setSuccess('')

    try {
      await updateAdminJob(
        job.id,
        {
          status,
          version: job.version,
        },
        csrfToken
      )

      setSuccess(
        status === 'Closed'
          ? 'Vacancy closed successfully.'
          : 'Vacancy reopened successfully.'
      )

      await loadJobs()

    } catch (err) {
      handleError(err)
    } finally {
      setSaving(false)
    }
  }

  const activeJobs = jobs.filter(
    job => job.status === 'Open' && job.openings > 0
  )

  const totalOpenings = activeJobs.reduce(
    (total, job) => total + job.openings,
    0
  )

  const visibleJobs = jobs.filter(job => {
    const matchesStatus =
      filter === 'All' || job.status === filter

    const query = search.trim().toLowerCase()

    const matchesSearch = [
      job.title,
      job.department,
      job.location,
    ].some(value => value.toLowerCase().includes(query))

    return matchesStatus && matchesSearch
  })

  const disabled = saving || loading || isLoggingOut

  return (
    <section
      id="admin-hr-posts"
      className="space-y-6 scroll-mt-[calc(var(--header-height)+24px)]"
      aria-busy={loading || saving}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold">
            HR Posts
          </h2>
          <p className="mt-2 text-sm text-white/70">
            Manage Careers vacancies and available openings.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className={buttonClass}
            disabled={disabled || Boolean(editor)}
            onClick={() => loadJobs()}
          >
            <RefreshCw size={16} aria-hidden="true" />
            Refresh
          </button>

          <button
            type="button"
            className={primaryClass}
            disabled={disabled || Boolean(editor)}
            onClick={() => openEditor()}
          >
            <Plus size={18} aria-hidden="true" />
            Add Vacancy
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Total Job Roles" value={jobs.length} />
        <Stat label="Active Jobs" value={activeJobs.length} />
        <Stat
          label="Closed Jobs"
          value={jobs.filter(job => job.status === 'Closed').length}
        />
        <Stat label="Available Openings" value={totalOpenings} />
      </div>

      <p className="rounded-lg border border-white/15 p-4 text-sm text-white/70">
        Source-managed vacancies synchronize with Careers source data.
        HR-created vacancies are managed through this portal.
        Closing a vacancy does not delete existing applications.
      </p>

      {success && (
        <p role="status" className="rounded-lg border border-green-500/30 p-4 text-green-400">
          {success}
        </p>
      )}

      {error && (
        <p role="alert" className="rounded-lg border border-red-500/30 p-4 text-red-400">
          {error}
        </p>
      )}

      {editor && (
        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-xl border border-primary-red bg-[#111111] p-5 sm:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-heading text-xl font-bold">
              {editor.isNew ? 'Add Vacancy' : 'Edit Vacancy'}
            </h3>

            <button
              type="button"
              className={buttonClass}
              onClick={closeEditor}
              disabled={saving}
              aria-label="Close vacancy editor"
            >
              <X size={18} />
            </button>
          </div>

          <fieldset disabled={disabled} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {FIELDS.map(([key, label, maxLength]) => (
                <label key={key} className="space-y-2 text-sm">
                  <span>{label}</span>
                  <input
                    required
                    type={key === 'recruiterEmail' ? 'email' : 'text'}
                    maxLength={maxLength}
                    className={inputClass}
                    value={form[key]}
                    onChange={event => changeField(key, event.target.value)}
                  />
                </label>
              ))}

              <label className="space-y-2 text-sm">
                <span>Available Openings</span>
                <input
                  required
                  type="number"
                  min="0"
                  max="10000"
                  step="1"
                  className={inputClass}
                  value={form.openings}
                  onChange={event => changeField('openings', event.target.value)}
                />
              </label>

              <label className="space-y-2 text-sm">
                <span>Vacancy Status</span>
                <select
                  className={inputClass}
                  value={form.status}
                  onChange={event => changeField('status', event.target.value)}
                >
                  <option value="Open">Open</option>
                  <option value="Closed">Closed</option>
                </select>
              </label>
            </div>

            {LONG_FIELDS.map(([key, label, maxLength]) => (
              <label key={key} className="block space-y-2 text-sm">
                <span>{label}</span>
                <textarea
                  required
                  rows={4}
                  maxLength={maxLength}
                  className={inputClass}
                  value={form[key]}
                  onChange={event => changeField(key, event.target.value)}
                />
              </label>
            ))}

            <div className="flex flex-wrap justify-end gap-3">
              <button
                type="button"
                className={buttonClass}
                onClick={closeEditor}
              >
                Cancel
              </button>

              <button type="submit" className={primaryClass}>
                {saving ? 'Saving...' : 'Save Vacancy'}
              </button>
            </div>
          </fieldset>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span>Search Vacancies</span>
          <input
            type="search"
            placeholder="Search title, department or location"
            value={search}
            className={inputClass}
            onChange={event => setSearch(event.target.value)}
          />
        </label>

        <label className="space-y-2 text-sm">
          <span>Filter by Status</span>
          <select
            value={filter}
            className={inputClass}
            onChange={event => setFilter(event.target.value)}
          >
            <option value="All">All Vacancies</option>
            <option value="Open">Open</option>
            <option value="Closed">Closed</option>
          </select>
        </label>
      </div>

      {loading ? (
        <p role="status" className="py-8 text-center text-white/70">
          Loading vacancies...
        </p>
      ) : visibleJobs.length === 0 ? (
        <p className="rounded-lg border border-white/15 p-6 text-center text-white/60">
          No matching vacancies found.
        </p>
      ) : (
        <div className="space-y-4">
          {visibleJobs.map(job => (
            <article
              key={job.id}
              className="rounded-xl border border-white/15 bg-[#111111] p-5 transition-colors hover:border-primary-red"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="break-words font-heading font-semibold">
                    {job.title}
                  </h3>

                  <p className="mt-2 text-sm text-white/70">
                    {job.openings} {job.openings === 1 ? 'opening' : 'openings'}
                    {' | '}{job.location}
                  </p>

                  <p className="mt-2 text-xs text-white/60">
                    {job.sourceManaged
                      ? 'Source-managed vacancy'
                      : 'HR-created vacancy'}
                  </p>
                </div>

                <span className={
                  job.status === 'Open'
                    ? 'text-sm font-semibold text-green-400'
                    : 'text-sm font-semibold text-red-400'
                }>
                  {job.status}
                </span>
              </div>

              <details className="mt-4">
                <summary className="min-h-[44px] cursor-pointer py-3 text-sm text-white/80 hover:text-primary-red">
                  View Complete Job Details
                </summary>

                <JobDetails job={job} />
              </details>

              <div className="mt-4 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  className={buttonClass}
                  disabled={disabled || Boolean(editor)}
                  onClick={() => openEditor(job)}
                >
                  <Pencil size={16} aria-hidden="true" />
                  Edit
                </button>

                <button
                  type="button"
                  className={buttonClass + ' border-red-500 text-red-400'}
                  disabled={disabled || Boolean(editor)}
                  onClick={() => changeStatus(job)}
                >
                  {job.status === 'Open'
                    ? 'Close Vacancy'
                    : 'Reopen Vacancy'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
