import { SOLUTION_ACCENT } from '../../data/solutions/modernizeTheCore'
import ScrollReveal, { ScrollStagger } from '../home/ScrollReveal'
import SolutionAmbientGraphics from './SolutionAmbientGraphics'

export default function SolutionOverview({ overview }) {
  if (!overview) return null

  return (
    <section
      id="overview"
      className="solution-section relative overflow-x-hidden bg-white"
      aria-labelledby="solution-overview-heading"
      style={{ scrollMarginTop: '140px' }}

    >
      <SolutionAmbientGraphics variant="network" id="overview-net" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-16 text-center sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <ScrollReveal y={32}>
          <p
            className="font-heading text-[0.7rem] font-bold tracking-[0.22em] uppercase"
            style={{ color: SOLUTION_ACCENT }}
          >
            {overview.eyebrow}
          </p>
          <h2
            id="solution-overview-heading"
            className="mx-auto mt-3 max-w-3xl font-heading text-3xl font-extrabold leading-tight tracking-[-0.01em] text-balance text-black sm:text-4xl"
          >
            {overview.headline}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl font-body text-sm font-medium leading-relaxed text-black/70 sm:text-base">
            {overview.body}
          </p>
        </ScrollReveal>

        <ScrollStagger className="mt-12 grid grid-cols-1 gap-5 text-left md:grid-cols-3" stagger={0.12} y={28}>
          {(overview.cards || []).map((card) => (
            <article
              key={card.painTitle}
              className="flex h-full flex-col rounded-xl border 	border-black/10 bg-white p-6 transition-[background-color,box-shadow,border-color,transform] duration-200 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[#E7000B] [@media(hover:hover)]:hover:bg-[#fff5f5] [@media(hover:hover)]:hover:shadow-[0_12px_40px_rgba(231,0,11,0.12)] active:border-[#E7000B] active:bg-[#fff5f5] active:shadow-[0_8px_30px_rgba(231,0,11,0.18)]"
            >
              <h3 className="font-heading text-lg font-bold text-black">{card.painTitle}</h3>
              <p className="mt-3 min-h-[3rem] font-body text-sm leading-relaxed text-black/70">
                {card.painCopy}
              </p>
              <div className="mt-5 border-t 	border-black/10 pt-5">
                <p
                  className="font-heading text-[0.65rem] font-bold tracking-[0.18em] uppercase"
                  style={{ color: SOLUTION_ACCENT }}
                >
                  {overview.resolutionLabel || 'SBA Resolution'}
                </p>
                <p className="mt-2 font-body text-sm font-medium leading-relaxed text-black/85">
                  {card.resolution}
                </p>
              </div>
            </article>
          ))}
        </ScrollStagger>
      </div>
    </section>
  )
}
