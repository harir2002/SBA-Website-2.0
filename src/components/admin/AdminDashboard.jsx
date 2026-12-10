
import { useCallback, useEffect, useState } from 'react'
import AdminHeader from './AdminHeader'
import AdminAccountSettings from './AdminAccountSettings'
import {
  Mail,
  BriefcaseBusiness,
  CalendarDays,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react'

import {
  getAdminStats,
  getContactEnquiries,
  getJobApplications,
} from '../../services/adminApi'

const SOURCE_LABELS = {
  contact: 'Contact Page',
  home: 'Home Page',
  footer: 'Footer',
}

function formatDate(value) {
  if (!value) return '-'

  const date = new Date(value.replace(' ', 'T') + 'Z')

  if (Number.isNaN(date.getTime())) return value

  return date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function StatCard({ label, value, icon }) {
  return (
    <div className="rounded-xl border border-white/15 bg-[#111111] p-6 transition-colors duration-200 [@media(hover:hover)]:hover:border-primary-red">
      <div className="mb-3 flex items-center gap-3 text-white/70">
        <span className="text-primary-red">{icon}</span>
        <p className="text-sm">{label}</p>
      </div>
      <p className="font-heading text-3xl font-bold text-white">
        {value}
      </p>
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div className="min-w-0">
      <dt className="mb-1 text-xs font-semibold uppercase tracking-wide text-white/60">
        {label}
      </dt>
      <dd className="whitespace-pre-wrap break-words text-sm text-white">
        {value || '-'}
      </dd>
    </div>
  )
}

function ContactRecord({ record }) {
  return (
    <details className="rounded-xl border border-white/15 bg-[#111111] p-5 transition-colors duration-200 [@media(hover:hover)]:hover:border-primary-red active:border-primary-red open:border-primary-red">
      <summary className="min-h-[44px] cursor-pointer break-words py-2 outline-none focus-visible:text-primary-red">
        <span className="font-heading font-semibold">
          {record.full_name}
        </span>
        <span className="ml-3 text-sm text-white/60">
          {SOURCE_LABELS[record.source] || record.source}
        </span>
      </summary>

      <dl className="mt-5 grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
        <Detail label="Record ID" value={record.id} />
        <Detail label="Email" value={record.email} />
        <Detail
          label="Phone"
          value={`${record.phone_code} ${record.phone}`}
        />
        <Detail label="Company" value={record.company} />
        <Detail label="Source" value={SOURCE_LABELS[record.source]} />
        <Detail label="Submitted (IST)" value={formatDate(record.created_at)} />
        <Detail label="Expires (IST)" value={formatDate(record.expires_at)} />

        <div className="sm:col-span-2">
          <Detail label="Message" value={record.message} />
        </div>
      </dl>
    </details>
  )
}

function ApplicationRecord({ record }) {
  return (
    <details className="rounded-xl border border-white/15 bg-[#111111] p-5 transition-colors duration-200 [@media(hover:hover)]:hover:border-primary-red active:border-primary-red open:border-primary-red">
      <summary className="min-h-[44px] cursor-pointer break-words py-2 outline-none focus-visible:text-primary-red">
        <span className="font-heading font-semibold">
          {record.full_name}
        </span>
        <span className="ml-3 text-sm text-white/60">
          {record.job_title}
        </span>
      </summary>

      <dl className="mt-5 grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
        <Detail label="Application ID" value={record.id} />
        <Detail label="Job Title" value={record.job_title} />
        <Detail label="Job ID" value={record.job_id} />
        <Detail label="Email" value={record.email} />
        <Detail label="Mobile" value={record.mobile} />
        <Detail label="Location" value={record.current_location} />
        <Detail label="Experience" value={record.years_of_experience} />
        <Detail label="LinkedIn Profile" value={record.linkedin_url} />
        <Detail
          label="Consent"
          value={record.consent === 1 ? 'Accepted' : 'Not accepted'}
        />
        <Detail label="Submitted (IST)" value={formatDate(record.created_at)} />
        <Detail label="Expires (IST)" value={formatDate(record.expires_at)} />

        <div className="sm:col-span-2">
          <Detail label="Cover Note" value={record.cover_note} />
        </div>
      </dl>
    </details>
  )
}

export default function AdminDashboard({
  admin,
  onLogout,
  onSessionExpired,
  isLoggingOut,
  logoutError,
}) {
  const [stats, setStats] = useState(null)
  const [contacts, setContacts] = useState([])
  const [applications, setApplications] = useState([])
  const [retentionDays, setRetentionDays] = useState(null)
  const [activeTab, setActiveTab] = useState('contacts')
  const [activeNav, setActiveNav] = useState('overview')
  const [source, setSource] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadData = useCallback(async (isCurrent = () => true) => {
    setLoading(true)
    setError('')
    setStats(null)
    setContacts([])
    setApplications([])

    try {
      const [statsData, contactsData, applicationsData] =
        await Promise.all([
          getAdminStats(),
          getContactEnquiries(),
          getJobApplications(),
        ])

      if (!isCurrent()) return

      setStats(statsData.stats)
      setRetentionDays(statsData.retentionDays)
      setContacts(contactsData.contacts)
      setApplications(applicationsData.applications)
    } catch (err) {
      if (!isCurrent()) return

      if (err.status === 401) {
        onSessionExpired()
        return
      }

      setError(err.message || 'Unable to load dashboard data.')
    } finally {
      if (isCurrent()) setLoading(false)
    }
  }, [onSessionExpired])

  useEffect(() => {
    let active = true

    loadData(() => active)

    return () => {
      active = false
    }
  }, [loadData])

  const filteredContacts = contacts.filter(
    (record) => source === 'all' || record.source === source
  )

  const tabClass = (tab) =>
    `min-h-[44px] rounded-md px-4 py-3 text-sm font-semibold transition-colors ${
      activeTab === tab
        ? 'bg-primary-red text-white'
        : 'border border-white/20 text-white/70 [@media(hover:hover)]:hover:border-primary-red [@media(hover:hover)]:hover:text-white active:border-primary-red active:bg-primary-red active:text-white'
    }`

  return (
    <main className="min-h-screen bg-black text-white">
      <AdminHeader
        admin={admin}
        activeTab={activeNav}
        onNavigate={(tab) => {
          setActiveNav(tab)
          if (tab === 'settings') {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          } else if (tab === 'overview') {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          } else {
            setActiveTab(tab)
            document.getElementById('admin-records')?.scrollIntoView({
              behavior: 'smooth',
            })
          }
        }}
        onLogout={onLogout}
        isLoggingOut={isLoggingOut}
      />

      <div className="page-hero mx-auto max-w-[1440px] space-y-8 px-4 pb-12 sm:px-6 lg:px-10">
        {logoutError && (
          <p role="alert" className="rounded-md border border-red-500/30 p-4 text-red-400">
            {logoutError}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-3 font-heading text-xs font-bold uppercase tracking-widest text-primary-red">
              SBA Admin Portal
            </p>
            <h1 className="font-heading text-3xl font-bold sm:text-4xl">
              Dashboard Overview
            </h1>
            <p className="mt-2 text-sm text-white/70">
              Manage website enquiries and job applications.
            </p>
            <p className="mt-2 break-all font-body text-sm text-white/70">Signed in as <span className="font-semibold text-white">{admin.username}</span></p>
          </div>

          <button
            type="button"
            onClick={() => loadData()}
            disabled={loading || isLoggingOut}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/20 px-4 py-2 font-heading text-sm font-semibold transition-colors [@media(hover:hover)]:hover:border-primary-red active:border-primary-red active:bg-primary-red focus-visible:outline focus-visible:outline-primary-red disabled:opacity-50"
          >
            <RefreshCw size={16} aria-hidden="true" />
            Refresh
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Contact Enquiries"
            value={stats?.total_contacts ?? '-'}
            icon={<Mail size={22} />}
          />
          <StatCard
            label="Job Applications"
            value={stats?.total_applications ?? '-'}
            icon={<BriefcaseBusiness size={22} />}
          />
          <StatCard
            label="Retention Period"
            value={retentionDays ? `${retentionDays} days` : '-'}
            icon={<CalendarDays size={22} />}
          />
          <StatCard
            label="Admin Access"
            value="Protected"
            icon={<ShieldCheck size={22} />}
          />
        </div>

        {activeNav === 'settings' ? (
          <AdminAccountSettings
            admin={admin}
            onSessionExpired={onSessionExpired}
          />
        ) : loading ? (
          <p role="status" className="py-10 text-center text-white/70">
            Loading dashboard data...
          </p>
        ) : error ? (
          <p role="alert" className="rounded-lg border border-red-500/30 p-5 text-red-400">
            {error}
          </p>
        ) : (
          <section id="admin-records" className="scroll-mt-[calc(var(--header-height)+24px)] space-y-5">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                aria-pressed={activeTab === 'contacts'}
                onClick={() => { setActiveTab('contacts'); setActiveNav('contacts') }}
                className={tabClass('contacts')}
              >
                Contact Enquiries
              </button>

              <button
                type="button"
                aria-pressed={activeTab === 'applications'}
                onClick={() => { setActiveTab('applications'); setActiveNav('applications') }}
                className={tabClass('applications')}
              >
                Job Applications
              </button>
            </div>

            {activeTab === 'contacts' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="font-heading text-lg font-bold">
                    Contact Enquiries ({filteredContacts.length})
                  </h2>

                  <div className="flex items-center gap-3">
                    <label htmlFor="contact-source" className="text-sm">
                      Source
                    </label>
                    <select
                      id="contact-source"
                      value={source}
                      onChange={(event) => setSource(event.target.value)}
                      className="min-h-[44px] rounded-md border border-white/20 bg-[#111111] px-3 text-sm outline-none focus:border-primary-red"
                    >
                      <option value="all">All Sources</option>
                      <option value="contact">Contact Page</option>
                      <option value="home">Home Page</option>
                      <option value="footer">Footer</option>
                    </select>
                  </div>
                </div>

                {filteredContacts.length === 0 ? (
                  <p className="rounded-lg border border-white/15 p-6 text-center text-white/60">
                    No contact enquiries found.
                  </p>
                ) : (
                  filteredContacts.map((record) => (
                    <ContactRecord key={record.id} record={record} />
                  ))
                )}
              </>
            ) : (
              <>
                <h2 className="font-heading text-lg font-bold">
                  Job Applications ({applications.length})
                </h2>

                {applications.length === 0 ? (
                  <p className="rounded-lg border border-white/15 p-6 text-center text-white/60">
                    No job applications found.
                  </p>
                ) : (
                  applications.map((record) => (
                    <ApplicationRecord key={record.id} record={record} />
                  ))
                )}
              </>
            )}
          </section>
        )}

        <footer className="border-t border-white/15 pt-5 text-sm text-white/60">
          <p>
            Confidential information. Authorized personnel only.
            Website enquiry and application records are retained for 90 days.
          </p>
        </footer>
      </div>
    </main>
  )
}
