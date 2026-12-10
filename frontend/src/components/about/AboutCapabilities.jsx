
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ABOUT_CAPABILITIES } from '../../data/aboutContent'

const EASE = [0.16, 1, 0.3, 1]

function CapTile({ cap, index, reduceMotion }) {
  return (
    <Link
      to={cap.href}
      className="group block h-full rounded-xl no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red"
    >
      <motion.article
        className="relative flex h-full min-h-[240px] flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0d0f14] p-6 transition-all duration-300 hover:border-primary-red/70 hover:bg-[#180f13] hover:shadow-[0_0_28px_rgba(231,0,11,0.10)] group-active:border-primary-red/70 group-active:bg-[#180f13] group-active:shadow-[0_0_28px_rgba(231,0,11,0.10)] sm:p-7"
        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
        whileHover={reduceMotion ? undefined : { y: -4 }}
        whileTap={{
          borderColor: 'rgba(231, 0, 11, 0.7)',
          backgroundColor: '#180f13',
          boxShadow: '0 0 28px rgba(231,0,11,0.10)',
          transition: {
            duration: 0.12,
            delay: 0,
            ease: 'easeOut',
          },
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.25]"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />


        <div className="relative z-10 flex h-full flex-col">
          <p className="font-heading text-[10px] font-bold tracking-[0.2em] text-white/35 uppercase">
            {String(index + 1).padStart(2, '0')}
          </p>

          <h3 className="mt-3 font-heading text-xl font-bold text-white">
            {cap.title}
          </h3>

          <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-white/55">
            {cap.description}
          </p>

          <span className="mt-5 inline-flex items-center gap-1.5 font-heading text-xs font-bold tracking-[0.14em] text-primary-red uppercase">
            {cap.cta}
            <span
              className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </span>
        </div>
      </motion.article>
    </Link>
  )
}

export default function AboutCapabilities() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="relative bg-black"
      aria-labelledby="about-capabilities-heading"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <motion.div
          className="max-w-3xl"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <h2
            id="about-capabilities-heading"
            className="font-heading text-3xl font-extrabold text-white sm:text-4xl lg:text-[2.75rem]"
          >
            The capabilities behind enterprise momentum.
          </h2>

          <p className="mt-4 font-body text-sm leading-relaxed text-white/55 sm:text-base">
            SBA brings the engineering depth required to modernise, secure,
            connect, operate, and accelerate the enterprise—without forcing
            clients to manage multiple disconnected partners.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {ABOUT_CAPABILITIES.map((cap, i) => (
            <CapTile
              key={cap.id}
              cap={cap}
              index={i}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
