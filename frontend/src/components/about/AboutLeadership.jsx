import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Linkedin } from 'lucide-react'
import { ABOUT_LEADERSHIP } from '../../data/aboutContent'

const EASE = [0.16, 1, 0.3, 1]

function initialsFor(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

function Portrait({ name, photo, isPressed }) {
  const [failed, setFailed] = useState(false)
  const src = photo ? encodeURI(photo) : null

  return (
    <div
      className="relative w-full shrink-0 grow-0 overflow-hidden bg-[#1a1c22]"
      style={{ aspectRatio: '4 / 5', height: 'auto' }}
    >
      {src && !failed ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-[filter] duration-150 ${
          isPressed
            ? 'grayscale-0'
            : 'grayscale [@media(hover:hover)]:group-hover:grayscale-0'
        }`}
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 60% at 50% 35%, rgba(180,180,190,0.35) 0%, transparent 60%), linear-gradient(180deg, #2a2d36 0%, #12141a 100%)',
            }}
            aria-hidden="true"
          />
          <span className="absolute inset-0 flex items-center justify-center font-heading text-4xl font-extrabold tracking-widest text-white/25">
            {initialsFor(name)}
          </span>
        </>
      )}
      <span
        className={`pointer-events-none absolute inset-0 border border-primary-red transition-opacity duration-150 ${
        isPressed
          ? 'opacity-100'
          : 'opacity-0 [@media(hover:hover)]:group-hover:opacity-100'
      }`}
        aria-hidden="true"
      />
    </div>
  )
}

function LinkedInLink({ href, name, className = '', onPressStart, onPressEnd }) {
  if (!href) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onPointerDown={(e) => {
        e.stopPropagation()
        onPressStart?.()
      }}
      onPointerUp={(e) => {
        e.stopPropagation()
      }}
      onPointerCancel={(e) => {
        e.stopPropagation()
        onPressEnd?.()
      }}
      onClick={(e) => {
        e.stopPropagation()
        onPressStart?.()

        window.setTimeout(() => {
          onPressEnd?.()
        }, 800)
      }}
      className={`inline-flex h-9 w-9 max-lg:h-11 max-lg:w-11 items-center justify-center rounded-full border border-white/20 text-white/55 transition-colors hover:border-primary-red/60 hover:text-primary-red active:border-primary-red active:text-primary-red active:bg-primary-red/10 ${className}`}
      aria-label={`Open ${name}'s LinkedIn profile`}
    >
      <Linkedin className="h-4 w-4 transition-colors group-active:text-primary-red" aria-hidden="true" />
    </a>
  )
}

function LeaderModal({ leader, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!leader) return

    const previousFocus = document.activeElement
    const dialog = dialogRef.current

    if (!dialog) return

    const getFocusable = () =>
      Array.from(
        dialog.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex="0"]'
        )
      )

    getFocusable()[0]?.focus()

    const handleTab = (e) => {
      if (e.key !== 'Tab') return

      const elements = getFocusable()
      const first = elements[0]
      const last = elements[elements.length - 1]

      if (!first) {
        e.preventDefault()
        return
      }

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    dialog.addEventListener('keydown', handleTab)

    return () => {
      dialog.removeEventListener('keydown', handleTab)
      previousFocus?.focus()
    }
  }, [leader])

  if (!leader) return null
  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="leader-modal-title"
      onClick={onClose}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <motion.div
        className="relative w-full max-w-md max-h-[calc(100dvh-40px)] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#12141a] p-7 shadow-2xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.3, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 max-lg:top-2 max-lg:right-2 max-lg:min-h-[44px] max-lg:min-w-[44px] max-lg:inline-flex max-lg:items-center max-lg:justify-center font-heading text-xs tracking-wide text-white/50 uppercase hover:text-white"
          aria-label="Close leadership profile"
        >
          Close
        </button>
        <p className="font-heading text-xs font-bold tracking-[0.2em] text-primary-red uppercase">
          Leadership
        </p>
        <h3 id="leader-modal-title" className="mt-2 font-heading text-2xl font-bold text-white">
          {leader.name}
        </h3>
        <p className="mt-1 font-body text-sm text-white/55">{leader.role}</p>
        <span className="mt-4 block h-px w-12 bg-primary-red" aria-hidden="true" />
        <p className="mt-4 font-body text-sm leading-relaxed text-white/70">{leader.profile}</p>
        {leader.linkedin ? (
          <a
            href={leader.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md border border-white/20 px-4 py-2.5 font-heading text-xs font-bold tracking-[0.14em] text-white uppercase no-underline transition-colors hover:border-primary-red hover:text-primary-red"
            aria-label={`Open ${leader.name}'s LinkedIn profile`}
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            View on LinkedIn
          </a>
        ) : null}
      </motion.div>
    </div>
  )
}

export default function AboutLeadership() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(null)
  const [pressedLeaderId, setPressedLeaderId] = useState(null)


  useEffect(() => {
    if (!active) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [active])

  return (
    <section
      id="leadership"
      className="relative scroll-mt-[88px] bg-black"
      aria-labelledby="about-leadership-heading"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <motion.div
          className="max-w-3xl"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <p className="font-heading text-xs font-bold tracking-[0.24em] text-primary-red uppercase">
            Leadership
          </p>
          <h2
            id="about-leadership-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl"
          >
            Experience that stays accountable.
          </h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-white/55 sm:text-base">
            SBA is led by technology, delivery, and commercial leaders who
            understand that enterprise transformation is not complete at go-live.
            It requires deep context, practical execution, and accountability that
            lasts beyond the project.
          </p>
          <p className="mt-4 font-body text-sm leading-relaxed text-white/55 sm:text-base">
            Our leadership team brings together strategic direction, engineering
            depth, global growth, and delivery discipline-working alongside clients
            from ambition to outcome.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_LEADERSHIP.map((leader, i) => (
            <motion.button
              key={leader.id}
              type="button"
              className="group flex w-full cursor-pointer flex-col border-0 bg-transparent p-0 text-left"
              onPointerDown={() => setPressedLeaderId(leader.id)}
              onPointerUp={() => setPressedLeaderId(null)}
              onPointerLeave={() => setPressedLeaderId(null)}
              onPointerCancel={() => setPressedLeaderId(null)}
              onClick={() => setActive(leader)}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
              aria-label={`View profile for ${leader.name}, ${leader.role}`}
            >
              <Portrait
                name={leader.name}
                photo={leader.photo}
                isPressed={pressedLeaderId === leader.id}
              />
              <div className="mt-4 flex flex-col">
                <p className="font-heading text-[0.8125rem] font-bold leading-snug text-white sm:text-sm lg:text-[0.9375rem]">
                  <span className="inline-block whitespace-nowrap border-b-2 border-primary-red pb-0.5">
                    {leader.name}
                  </span>
                </p>
                <p className="mt-1.5 font-body text-sm text-white/50">{leader.role}</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1 font-heading text-[11px] font-bold tracking-[0.14em] uppercase transition-colors ${
                    pressedLeaderId === leader.id
                      ? 'text-primary-red'
                      : 'text-white/45 [@media(hover:hover)]:group-hover:text-primary-red'
                    }`}
                  >
                    View profile
                    <span aria-hidden="true">→</span>
                  </span>
                  <LinkedInLink
  href={leader.linkedin}
  name={leader.name}
  onPressStart={() => setPressedLeaderId(leader.id)}
  onPressEnd={() => setPressedLeaderId(null)}
/>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <LeaderModal leader={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
