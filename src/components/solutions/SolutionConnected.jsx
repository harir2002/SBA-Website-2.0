import { Link } from 'react-router-dom'
import { SOLUTION_ACCENT } from '../../data/solutions/modernizeTheCore'
import ScrollReveal, { ScrollStagger } from '../home/ScrollReveal'
import SolutionAmbientGraphics from './SolutionAmbientGraphics'

export default function SolutionConnected({ whySba }) {
  if (!whySba) return null

  const offerings = whySba.offerings || []
  const count = offerings.length
  const gridClass =
    count >= 5
      ? 'mt-12 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
      : count === 4
        ? 'mt-12 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-4'
        : 'mt-12 grid grid-cols-1 gap-5 text-left md:grid-cols-3'

  return (
    <section
      id="why-sba"
      className="solution-section relative overflow-x-hidden border-t border-white/[0.06] bg-[#000000]"
      aria-labelledby="solution-why-heading"
      style={{ scrollMarginTop: '140px' }}
    >
      <SolutionAmbientGraphics variant="orbit" id="why-orbit" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-16 text-center sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <ScrollReveal y={32}>
          <p
            className="font-heading text-[0.7rem] font-bold tracking-[0.22em] uppercase"
            style={{ color: SOLUTION_ACCENT }}
          >
            {whySba.eyebrow}
          </p>
          <h2
            id="solution-why-heading"
            className="mx-auto mt-3 max-w-3xl font-heading text-3xl font-extrabold leading-tight tracking-[-0.01em] text-balance text-[#FFFFFF] sm:text-4xl"
          >
            {whySba.headline}
          </h2>
        </ScrollReveal>

        <ScrollStagger className={gridClass} stagger={0.1} y={28}>
          {offerings.map((card) => {
            const className =
              'group flex h-full flex-col rounded-xl border border-white/[0.08] bg-[#0A0A0A] p-6 transition-all duration-200 ' +
              '[@media(hover:hover)]:hover:-translate-y-0.5 ' +
              '[@media(hover:hover)]:hover:border-[rgba(231,0,11,0.7)] ' +
              '[@media(hover:hover)]:hover:bg-[#180f13] ' +
              '[@media(hover:hover)]:hover:shadow-[0_0_28px_rgba(231,0,11,0.10)] ' +
              'active:border-[rgba(231,0,11,0.7)] ' +
              'active:bg-[#180f13] ' +
              'active:shadow-[0_0_28px_rgba(231,0,11,0.10)] ' +
              'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
            const inner = (
              <>
                <h3 className="min-h-[3.5rem] font-heading text-lg font-bold leading-snug text-[#FFFFFF]">
                {card.title}
                </h3>
                <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-[rgba(255,255,255,0.55)]">
                  {card.body}
                </p>
                {card.href ? (
                  <span
                    className="mt-5 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-extrabold tracking-wide uppercase transition-colors"
                    style={{ color: SOLUTION_ACCENT }}
                  >
                    Explore
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                ) : null}
              </>
            )

            return (
              <article key={card.title} className="h-full">
                {card.href ? (
                  <Link
                    to={card.href}
                    className={className}
                    style={{ outlineColor: SOLUTION_ACCENT }}
                    aria-label={`Explore ${card.title}`}
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className={className} style={{ outlineColor: SOLUTION_ACCENT }}>
                    {inner}
                  </div>
                )}
              </article>
            )
          })}
        </ScrollStagger>
      </div>
    </section>
  )
}
