/**
 * Site footer - link columns, contact form, badges/social, copyright.
 * Same footer on Home, About, Contact, and Industry pages.
 */

import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Linkedin } from 'lucide-react'
import ContactSection from '../home/ContactSection'
import { useState } from 'react'

const EASE = [0.16, 1, 0.3, 1]

const SOLUTIONS = [
  { label: 'Modernize the Core', to: '/solutions/modernize-the-core' },
  { label: 'Protect & Recover', to: '/solutions/protect-and-recover' },
  { label: 'Make Data Actionable', to: '/solutions/make-data-actionable' },
  { label: 'Build & Connect', to: '/solutions/build-and-connect' },
  { label: 'Operate with Assurance', to: '/solutions/operate-with-assurance' },
  { label: 'Accelerate Business AI', to: '/solutions/accelerate-business-ai' },
]

const EXPLORE = [
  { label: 'Overview', to: '/industries' },
  { label: 'Our Solutions', to: '/solutions' },
  { label: 'About SBA', to: '/about' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact Us', to: '/contact' },
]

const SOCIAL = [
  {
    label: 'LinkedIn',
    href: 'https://in.linkedin.com/company/sba-info-solutions',
    Icon: Linkedin,
  },
]

const certificationBadges = [
  { name: 'ISO 9001:2015', sub: 'Quality Management', src: '/badges/iso-9001.webp' },
  { name: 'ISO/IEC 27001:2022', sub: 'Information Security', src: '/badges/iso-27001.webp' },
  { name: 'ISO/IEC 20000-1:2018', sub: 'IT Service Management', src: '/badges/iso-20000.webp' },
  { name: 'Gartner', sub: 'Research & Advisory', src: '/badges/Gartner.webp' },
  { name: 'Stanford Seed', sub: 'Innovation Partnership', src: '/badges/stanford-seed.webp' },
]


function FooterNavLink({ to, children }) {
  const [isPressed, setIsPressed] = useState(false)
  const isHashOnHome = to.startsWith('/#')

  const className = [
    'font-body text-sm transition-colors duration-200 max-lg:flex max-lg:min-h-[44px] max-lg:w-full max-lg:items-center',
    isPressed
      ? 'text-primary-red'
      : 'text-black/70 [@media(hover:hover)]:hover:text-primary-red',
    'active:text-primary-red',
  ].join(' ')

  const handleClick = () => {
    setIsPressed(true)
  }

  if (isHashOnHome) {
    return (
      <a href={to} onClick={handleClick} className={className}>
        {children}
      </a>
    )
  }

  return (
    <Link to={to} onClick={handleClick} className={className}>
      {children}
    </Link>
  )
}


export default function Footer({ hideContactForm = false }) {
  const reduceMotion = useReducedMotion()

  return (
    <footer className="bg-white">
      <motion.div
        className="mx-auto max-w-[1280px] px-5 pt-16 sm:px-6 sm:pt-20 lg:px-10"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        {/* Left: Solutions + Explore SBA | Right: contact form (or large address on Contact page) */}
        <div
          className={`grid grid-cols-1 items-start gap-12 pb-14 ${
            hideContactForm
              ? 'lg:grid-cols-3 lg:gap-10 xl:gap-14'
              : 'lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 xl:gap-16'
          }`}
        >
          {hideContactForm ? (
            <>
              <div>
                <h3 className="font-heading text-xs font-bold tracking-[0.22em] text-primary-red uppercase">
                  Solutions
                </h3>
                <ul className="mt-5 space-y-1 lg:space-y-3">
                  {SOLUTIONS.map((link) => (
                    <li key={link.label}>
                      <FooterNavLink to={link.to}>{link.label}</FooterNavLink>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-heading text-xs font-bold tracking-[0.22em] text-primary-red uppercase">
                  Explore SBA
                </h3>
                <ul className="mt-5 space-y-1 lg:space-y-3">
                  {EXPLORE.map((link) => (
                    <li key={link.label}>
                      <FooterNavLink to={link.to}>{link.label}</FooterNavLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-heading text-xs font-bold tracking-[0.22em] text-primary-red uppercase">
                  Chennai Office
                </h3>
                <p className="mt-5 font-heading text-lg font-bold text-black sm:text-xl">
                  SBA Info Solutions
                </p>
                <address className="mt-3 font-body text-sm font-medium leading-relaxed text-black/70 not-italic sm:text-base">
                  SBA House #19, (Old No. 17), 46th Street
                  <br />
                  Manthope Colony, Ashok Nagar
                  <br />
                  Chennai, Tamil Nadu 600083
                  <br />
                  India
                </address>
                <a
                  href="https://maps.app.goo.gl/7CezVRheio8reNnPA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-heading text-xs font-bold tracking-[0.14em] text-primary-red uppercase no-underline transition-colors hover:text-black active:text-black focus:text-black"
                  aria-label="Get directions to SBA Info Solutions Chennai Office on Google Maps"
                >
                  Get Directions
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:max-w-3xl">
                <div>
                  <h3 className="font-heading text-xs font-bold tracking-[0.22em] text-primary-red uppercase">
                    Solutions
                  </h3>
                  <ul className="mt-5 space-y-1 lg:space-y-3">
                    {SOLUTIONS.map((link) => (
                      <li key={link.label}>
                        <FooterNavLink to={link.to}>{link.label}</FooterNavLink>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 border-t border-black/10 pt-6">
                    <p className="font-heading text-xs font-bold tracking-[0.18em] text-primary-red uppercase">
                      Chennai Office
                    </p>
                    <p className="mt-2.5 font-heading text-base font-bold text-black">
                      SBA Info Solutions
                    </p>
                    <address className="mt-2.5 font-body text-sm font-medium leading-relaxed text-black/70 not-italic sm:text-[15px]">
                      SBA House #19, (Old No. 17), 46th Street
                      <br />
                      Manthope Colony, Ashok Nagar
                      <br />
                      Chennai, Tamil Nadu 600083
                      <br />
                      India
                    </address>
                    <a
                      href="https://maps.app.goo.gl/7CezVRheio8reNnPA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-heading text-xs font-bold tracking-[0.14em] text-primary-red uppercase no-underline transition-colors hover:text-black active:text-black focus:text-black"
                      aria-label="Get directions to SBA Info Solutions Chennai Office on Google Maps"
                    >
                      Get Directions
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading text-xs font-bold tracking-[0.22em] text-primary-red uppercase">
                    Explore SBA
                  </h3>
                  <ul className="mt-5 space-y-1 lg:space-y-3">
                    {EXPLORE.map((link) => (
                      <li key={link.label}>
                        <FooterNavLink to={link.to}>{link.label}</FooterNavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="min-w-0">
                <ContactSection variant="footer" />
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col items-center justify-between gap-8 py-8 sm:flex-row sm:items-center">

           <div className="cert-badge-row" aria-label="Certifications">
            {certificationBadges.map((badge) => (
              <div className="cert-badge-item" key={badge.name}>
                <img src={badge.src} alt={badge.name} className="cert-badge-img" width={110} height={64} loading="lazy" decoding="async"/>
                <span className="cert-badge-name">{badge.name}</span>
                <span className="cert-badge-sub">{badge.sub}</span>
              </div>
            ))}
          </div>

          <ul className="flex items-center gap-3" aria-label="Social media">
            {SOCIAL.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/15 text-black/70 transition-colors duration-200 [@media(hover:hover)]:hover:border-primary-red [@media(hover:hover)]:hover:text-primary-red active:border-primary-red active:text-primary-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="py-8">
          <p className="text-center font-body text-[13px] text-black/60 sm:text-sm">
            © 1996 - {new Date().getFullYear()}, SBA Info Solutions. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  )
}
