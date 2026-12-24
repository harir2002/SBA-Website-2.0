/**
 * Job application form connected to the SQLite3 backend.
 * Applicant information is retained for 90 days.
 * Resumes are submitted separately by email.
 */

import { useEffect, useId, useRef, useState } from 'react'
import { submitJobApplication } from '../../services/submitJobApplication'

const SUCCESS_MESSAGE =
  'Thank you. Your application details have been received. Please email your resume separately to complete your application.'

const EXPERIENCE_OPTIONS = [
  'Fresher / Final-Year Student',
  '0–1 year',
  '2–3 years',
  '2–4 years',
  '3–5 years',
  '5+ years',
]

const fieldClass =
  'mt-1.5 w-full max-lg:min-h-[44px] rounded-md border border-black/20 bg-white px-3 py-2.5 font-body text-sm text-black outline-none placeholder:text-black/55 focus:border-primary-red focus:ring-2 focus:ring-primary-red/30'

const labelClass = 'font-heading text-xs font-bold tracking-wide text-black uppercase'

export default function JobApplicationForm({ job }) {
  const formId = useId()
  const ids = {
    name: `${formId}-name`,
    email: `${formId}-email`,
    mobile: `${formId}-mobile`,
    location: `${formId}-location`,
    experience: `${formId}-experience`,
    linkedin: `${formId}-linkedin`,
    cover: `${formId}-cover`,
    consent: `${formId}-consent`,
  }

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const mobileRef = useRef(null)
  const locationRef = useRef(null)
  const experienceRef = useRef(null)
  const linkedinRef = useRef(null)
  const consentRef = useRef(null)
  const successRef = useRef(null)

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    currentLocation: '',
    yearsOfExperience: '',
    linkedinUrl: '',
    coverNote: '',
    consent: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({})
  const [submittedNotice, setSubmittedNotice] = useState(false)

  useEffect(() => {
    if (submittedNotice) {
      successRef.current?.focus()
    }
  }, [submittedNotice])

  const onChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Full name is required'
    if (!form.email.trim()) {
      next.email = 'Email address is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address'
    }
    if (!form.mobile.trim()) {
      next.mobile = 'Mobile number is required'
    } else if (!/^\d+$/.test(form.mobile.trim())) {
      next.mobile = 'Enter a valid mobile number'
    } else if (!/^\d{10}$/.test(form.mobile.trim())) {
      next.mobile = 'Enter a valid 10-digit mobile number'
    }
    if (!form.currentLocation.trim()) next.currentLocation = 'Current location is required'
    if (!form.yearsOfExperience) next.yearsOfExperience = 'Years of experience is required'
    if (!form.linkedinUrl.trim()) {
      next.linkedinUrl = 'LinkedIn profile URL is required'
    } else if (!/^https:\/\/(?:[a-z]{2,3}\.)?linkedin\.com\/in\/[a-z0-9_-]+\/?(?:\?[^\s]*)?$/i.test(form.linkedinUrl.trim())) {
      next.linkedinUrl = 'Enter a valid LinkedIn profile URL'
    }
    if (!form.consent) {
      next.consent = 'Consent is required to submit your application'
    }
    return next
  }

  const focusFirstError = (next) => {
    const order = [
      ['fullName', nameRef],
      ['email', emailRef],
      ['mobile', mobileRef],
      ['currentLocation', locationRef],
      ['yearsOfExperience', experienceRef],
      ['linkedinUrl', linkedinRef],
      ['consent', consentRef],
    ]
    for (const [key, ref] of order) {
      if (next[key]) {
        ref.current?.focus()
        break
      }
    }
  }

  const onSubmit = async (e) => {
    e.preventDefault()

    if (isSubmitting) return

    const next = validate()
    setErrors(next)

    if (Object.keys(next).length) {
      focusFirstError(next)
      return
    }

    setIsSubmitting(true)

    try {
      await submitJobApplication({
        jobId: job.id,
        jobSlug: job.slug,
        jobTitle: job.title,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        mobile: form.mobile.trim(),
        currentLocation: form.currentLocation.trim(),
        yearsOfExperience: form.yearsOfExperience,
        linkedinUrl: form.linkedinUrl.trim(),
        coverNote: form.coverNote.trim(),
        consent: form.consent,
      })

      setSubmittedNotice(true)
    } catch (error) {
      const nextErrors = {
        ...error.errors,
        form: error.message || 'Unable to submit your application. Please try again.',
      }

      setErrors(nextErrors)
      focusFirstError(nextErrors)
    } finally {
      setIsSubmitting(false)
    }
  }

  const mailtoHref = `mailto:hr@sbainfo.in?subject=${encodeURIComponent(
    `Application - ${job.title}`,
  )}`

  if (submittedNotice) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-md border border-black/15 bg-white p-6 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red sm:p-8"
      >
        <p className="font-body text-base leading-[1.6] text-black">{SUCCESS_MESSAGE}</p>
        <p className="mt-4 font-body text-sm text-black/70">
          Applying for:{' '}
          <span className="font-semibold text-black">{job.title}</span>
        </p>
        <p className="mt-4 font-body text-sm text-black/70">
          Email{' '}
          <a
            href={mailtoHref}
            className="font-semibold text-primary-red underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red"
          >
            hr@sbainfo.in
          </a>
          . Attach your resume in your email client; this link does not attach files automatically.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-labelledby={`${formId}-heading`}>
      <div>
        <h2 id={`${formId}-heading`} className="font-heading text-2xl font-extrabold tracking-tight text-black">
          Apply for this Role
        </h2>
        <p className="mt-2 font-body text-sm text-black/70">
          Applying for:{' '}
          <span className="font-semibold text-black">{job.title}</span>
        </p>
        <input type="hidden" name="jobTitle" value={job.title} readOnly />
      </div>

      <div>
        <label htmlFor={ids.name} className={labelClass}>
          Full Name <span className="text-primary-red">*</span>
        </label>
        <input
          ref={nameRef}
          id={ids.name}
          name="fullName"
          type="text"
          autoComplete="name"
          value={form.fullName}
          onChange={onChange('fullName')}
          className={fieldClass}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? `${ids.name}-error` : undefined}
        />
        {errors.fullName ? (
          <p id={`${ids.name}-error`} className="mt-1 text-xs text-primary-red" role="alert">
            {errors.fullName}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={ids.email} className={labelClass}>
          Email Address <span className="text-primary-red">*</span>
        </label>
        <input
          ref={emailRef}
          id={ids.email}
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={onChange('email')}
          className={fieldClass}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${ids.email}-error` : undefined}
        />
        {errors.email ? (
          <p id={`${ids.email}-error`} className="mt-1 text-xs text-primary-red" role="alert">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={ids.mobile} className={labelClass}>
          Mobile Number <span className="text-primary-red">*</span>
        </label>
        <input
          ref={mobileRef}
          id={ids.mobile}
          name="mobile"
          type="tel"
          autoComplete="tel"
          value={form.mobile}
          onChange={onChange('mobile')}
          className={fieldClass}
          aria-invalid={Boolean(errors.mobile)}
          aria-describedby={errors.mobile ? `${ids.mobile}-error` : undefined}
        />
        {errors.mobile ? (
          <p id={`${ids.mobile}-error`} className="mt-1 text-xs text-primary-red" role="alert">
            {errors.mobile}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={ids.location} className={labelClass}>
          Current Location <span className="text-primary-red">*</span>
        </label>
        <input
          ref={locationRef}
          id={ids.location}
          name="currentLocation"
          type="text"
          value={form.currentLocation}
          onChange={onChange('currentLocation')}
          className={fieldClass}
          aria-invalid={Boolean(errors.currentLocation)}
          aria-describedby={errors.currentLocation ? `${ids.location}-error` : undefined}
        />
        {errors.currentLocation ? (
          <p id={`${ids.location}-error`} className="mt-1 text-xs text-primary-red" role="alert">
            {errors.currentLocation}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={ids.experience} className={labelClass}>
          Years of Experience <span className="text-primary-red">*</span>
        </label>
        <select
          ref={experienceRef}
          id={ids.experience}
          name="yearsOfExperience"
          value={form.yearsOfExperience}
          onChange={onChange('yearsOfExperience')}
          className={fieldClass}
          aria-invalid={Boolean(errors.yearsOfExperience)}
          aria-describedby={errors.yearsOfExperience ? `${ids.experience}-error` : undefined}
        >
          <option value="">Select…</option>
          {EXPERIENCE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.yearsOfExperience ? (
          <p id={`${ids.experience}-error`} className="mt-1 text-xs text-primary-red" role="alert">
            {errors.yearsOfExperience}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={ids.linkedin} className={labelClass}>
          LinkedIn Profile URL <span className="text-primary-red">*</span>
        </label>
        <input
          ref={linkedinRef}
          id={ids.linkedin}
          name="linkedinUrl"
          type="url"
          required
          value={form.linkedinUrl}
          onChange={onChange('linkedinUrl')}
          className={fieldClass}
          placeholder="https://"
          aria-invalid={Boolean(errors.linkedinUrl)}
          aria-describedby={errors.linkedinUrl ? `${ids.linkedin}-error` : undefined}
        />
        {errors.linkedinUrl ? (
          <p id={`${ids.linkedin}-error`} className="mt-1 text-xs text-primary-red" role="alert">
            {errors.linkedinUrl}
          </p>
        ) : null}
      </div>

      <div className="rounded-md border border-black/20 bg-white p-4">
        <p className={labelClass}>Resume Submission</p>
        <p className="mt-2 font-body text-sm leading-relaxed text-black/70">
          After submitting this form, please email your resume to{' '}
          <a
            href={mailtoHref}
            className="font-semibold text-primary-red underline"
          >
            hr@sbainfo.in
          </a>
          {' '}with the job title in the subject line.
          Resume files are not uploaded through this website.
        </p>
      </div>

      <div>
        <label htmlFor={ids.cover} className={labelClass}>
          Cover Note{' '}
          <span className="font-body font-normal normal-case text-black/60">(optional)</span>
        </label>
        <textarea
          id={ids.cover}
          name="coverNote"
          rows={4}
          maxLength={1000}
          value={form.coverNote}
          onChange={onChange('coverNote')}
          className={fieldClass}
          aria-invalid={Boolean(errors.coverNote)}
          aria-describedby={errors.coverNote ? ids.cover + '-error' : undefined}
        />
        {errors.coverNote ? (
          <p id={ids.cover + '-error'} className="mt-1 text-xs text-primary-red" role="alert">
            {errors.coverNote}
          </p>
        ) : null}
        <p className="mt-1 text-right font-body text-xs text-black/60">
          {form.coverNote.length}/1000
        </p>
      </div>

      <div>
        <label className="flex items-start gap-3 font-body text-sm leading-[1.55] text-black/80">
          <input
            ref={consentRef}
            id={ids.consent}
            name="consent"
            type="checkbox"
            checked={form.consent}
            onChange={onChange('consent')}
            className="mt-1 h-4 w-4 shrink-0 accent-[#E7000B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${ids.consent}-error` : undefined}
          />
          <span>
            I agree that SBA Info Solutions may use my information to evaluate my application and
            contact me regarding this role. My submitted information will be
            retained in the website database for 90 days and is scheduled
            for automatic deletion after that period.{' '}
            <span className="text-primary-red">*</span>
          </span>
        </label>
        {errors.consent ? (
          <p id={`${ids.consent}-error`} className="mt-1 text-xs text-primary-red" role="alert">
            {errors.consent}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="font-body text-sm text-primary-red" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary-red px-6 py-3 font-heading text-sm font-bold tracking-wide text-white uppercase transition-all duration-200 hover:brightness-110 active:scale-[0.98] active:brightness-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 	focus-visible:outline-primary-red"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Application'}
        </button>
        <p className="font-body text-sm text-black/70">
          Email your resume to{' '}
          <a
            href={mailtoHref}
            className="relative inline-block max-lg:inline-flex max-lg:min-h-[44px] max-lg:items-center font-semibold text-primary-red transition-colors duration-200 hover:text-primary-red active:text-primary-red after:absolute after:bottom-[-3px] after:left-0 after:h-[2px] after:w-0 after:bg-primary-red after:transition-all after:duration-200 hover:after:w-full active:after:w-full focus-visible:after:w-full"
          >
            hr@sbainfo.in
          </a>
        </p>
      </div>
    </form>
  )
}
