import { SOLUTION_ACCENT } from '../../data/solutions/modernizeTheCore'
import ScrollReveal, { ScrollStagger } from '../home/ScrollReveal'
import SolutionAmbientGraphics from './SolutionAmbientGraphics'

export default function SolutionProof({ capabilities }) {
  if (!capabilities) return null

  return (
    <section
      id="capabilities"
      className="solution-section relative overflow-x-hidden border-t border-white/[0.06] bg-[#000000]"
      aria-labelledby="solution-capabilities-heading"
      style={{ scrollMarginTop: '140px' }}
    >
      <SolutionAmbientGraphics variant="signal" id="proof-signal" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-16 text-center sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <ScrollReveal y={32}>
          <p
            className="font-heading text-[0.7rem] font-bold tracking-[0.22em] uppercase"
            style={{ color: SOLUTION_ACCENT }}
          >
            {capabilities.eyebrow}
          </p>
          <h2
            id="solution-capabilities-heading"
            className="mx-auto mt-3 max-w-3xl font-heading text-3xl font-extrabold leading-tight tracking-[-0.01em] text-balance text-[#FFFFFF] sm:text-4xl"
          >
            {capabilities.headline}
          </h2>
        </ScrollReveal>

        <ScrollStagger className="mt-12 grid grid-cols-1 gap-5 text-left md:grid-cols-2 md:items-stretch" stagger={0.1} y={28}>
          {(capabilities.scenarios || []).map((scenario) => (
            <article
              key={scenario.title}
              className="flex h-full flex-col rounded-xl border border-white/[0.08] bg-[#0A0A0A] p-6 transition-[background-color,box-shadow,border-color,transform] duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[#E7000B] [@media(hover:hover)]:hover:bg-[#180F13] [@media(hover:hover)]:hover:shadow-[0_12px_40px_rgba(231,0,11,0.12)] active:border-[#E7000B] active:bg-[#180F13] active:shadow-[0_8px_30px_rgba(231,0,11,0.18)]"
            >
              <h3
                className="font-heading text-lg font-bold sm:text-xl"
                style={{ color: SOLUTION_ACCENT }}
              >
                {scenario.title}
              </h3>
              <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-[rgba(255,255,255,0.55)] sm:text-[0.95rem]">
                {scenario.body}
              </p>
            </article>
          ))}
        </ScrollStagger>
      </div>
    </section>
  )
}
