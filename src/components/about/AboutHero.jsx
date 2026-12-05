import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ABOUT_PROOF } from '../../data/aboutContent'
import SolutionsOrbitPanel from '../shared/SolutionsOrbitPanel'
import ProofStats from '../shared/ProofStats'
import BrandMotto from '../shared/BrandMotto'

const EASE = [0.16, 1, 0.3, 1]

export default function AboutHero() {
  const reduceMotion = useReducedMotion()
  const navigate = useNavigate()
  const [solutionsPressed, setSolutionsPressed] = useState(false)

  return (
    <section
      className="page-hero relative flex items-center overflow-hidden bg-black"
      aria-labelledby="about-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 55% 50% at 15% 30%, rgba(231,0,11,0.12) 0%, transparent 55%), radial-gradient(ellipse 40% 45% at 85% 70%, rgba(255,255,255,0.03) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-8 px-5 pb-12 sm:px-6 sm:pb-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-10 lg:pb-16">
        <div>
          <motion.p
            className="font-heading text-xs font-bold tracking-[0.28em] text-primary-red uppercase"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            About SBA
          </motion.p>

          <motion.h1
            id="about-hero-heading"
            className="mt-4 max-w-[16ch] font-heading text-[2.15rem] font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-[3.35rem]"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
          >
            Built to keep enterprises moving forward.
          </motion.h1>

          <BrandMotto className="mt-4" align="left" showRule={false} delay={0.14} />

          <motion.p
            className="mt-5 max-w-xl font-body text-sm leading-relaxed text-white/55 sm:text-base"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
          >
            We help organisations modernise critical foundations, protect
            business continuity, activate intelligence, and build the digital
            capabilities that keep them ready for what comes next.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE }}
          >


          <Link
            to="/solutions"
            onPointerDown={() => setSolutionsPressed(true)}
            onPointerCancel={() => setSolutionsPressed(false)}
            onClick={(e) => {
              e.preventDefault()
              setSolutionsPressed(true)

              window.setTimeout(() => {
              navigate('/solutions')
              }, 200)
            }}
            className={`inline-flex items-center justify-center rounded-md border-2 bg-black px-6 py-3 font-heading text-sm font-semibold uppercase transition-colors duration-150 ${
              solutionsPressed
              ? 'border-primary-red text-primary-red'
              : 'border-white/40 text-white [@media(hover:hover)]:hover:border-primary-red [@media(hover:hover)]:hover:text-primary-red'
            }`}
          >
            Explore our Solutions
          </Link>


            <Link
              to="/contact#enquiry"
              className="inline-flex items-center justify-center rounded-md bg-primary-red px-6 py-3 font-heading text-sm font-bold tracking-wide text-white uppercase transition-[transform,filter] duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[1.02] active:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Let's Connect
            </Link>
          </motion.div>

          <ProofStats items={ABOUT_PROOF} className="mt-10" />
        </div>

        <motion.div
          className="relative aspect-square w-full max-h-[min(100%,520px)] sm:max-h-[480px] lg:max-h-[520px]"
          initial={reduceMotion ? false : { opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
        >
          <SolutionsOrbitPanel className="h-full min-h-full" />
        </motion.div>
      </div>
    </section>
  )
}
