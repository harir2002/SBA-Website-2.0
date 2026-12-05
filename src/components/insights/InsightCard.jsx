
/**
 * Shared Insight card + featured card for listing views.
 * Entire card is clickable.
 */

import { Link } from 'react-router-dom'
function typeLabel(type) {
  return type === 'case-study' ? 'Case Study' : 'Blog'
}


function metaLine(item) {
  if (item.type === 'case-study') {
    return item.industry || item.topics?.[0] || ''
  }
  return (item.topics || []).slice(0, 2).join(' · ')
}

function Thumb({ item }) {
  return (
    <img
      className="insight-card__image"
      src={item.thumbnailImage}
      alt={item.thumbnailAlt}
      loading="lazy"
    />
  )
}

export function InsightCard({ item, featured = false }) {
  const href = `/insights/${item.slug}`
  const cta = item.type === 'case-study'
    ? 'View case study'
    : 'Read insight'

  if (featured) {
    return (
      <Link
        to={href}
        className="group insight-card-link grid overflow-hidden border border-white/15 bg-black transition-all duration-200 hover:border-primary-red/50 hover:bg-[#241014] hover:shadow-[0_0_0_1px_rgba(231,0,11,0.45),0_16px_40px_-16px_rgba(231,0,11,0.35)] active:border-primary-red/70 active:bg-[#241014] active:shadow-[0_0_0_1px_rgba(231,0,11,0.45),0_16px_40px_-16px_rgba(231,0,11,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-red lg:grid-cols-[1.1fr_1fr]"

      >
        <div className="relative block aspect-[16/10] overflow-hidden bg-black lg:aspect-auto lg:min-h-[280px]">
          <Thumb item={item} />
        </div>

        <div className="flex flex-col justify-center bg-transparent p-6 transition-colors duration-200 group-active:bg-[#241014] sm:p-8 lg:p-10">
          <span className="font-heading text-xs font-bold tracking-[0.2em] text-primary-red uppercase">
            {typeLabel(item.type)}
          </span>

          <h3 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-[1.65rem] group-hover:text-primary-red">
            {item.title}
          </h3>

          <p className="mt-3 font-body text-base leading-[1.6] text-white/55">
            {item.dek}
          </p>

          {metaLine(item) ? (
            <p className="mt-4 font-body text-sm text-white/55">
              {metaLine(item)}
            </p>
          ) : null}

          <span className="insight-card-cta mt-6 inline-flex w-fit font-heading text-sm font-bold text-primary-red underline-offset-4 group-hover:underline group-active:underline">
            {cta}
          </span>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={href}
      className="group insight-card-link flex h-full flex-col overflow-hidden border border-white/15 bg-black transition-all duration-200 hover:border-primary-red/50 hover:bg-[#241014] hover:shadow-[0_0_0_1px_rgba(231,0,11,0.45),0_12px_32px_-12px_rgba(231,0,11,0.35)] active:border-primary-red/70 active:bg-[#241014] active:shadow-[0_0_0_1px_rgba(231,0,11,0.45),0_12px_32px_-12px_rgba(231,0,11,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-red"

    >
      <div className="relative block aspect-[16/9] shrink-0 overflow-hidden bg-black">
        <Thumb item={item} />
      </div>

      <div className="flex flex-1 flex-col bg-transparent px-5 pt-4 pb-5 transition-colors duration-200 group-active:bg-[#241014] sm:px-6 sm:pt-5 sm:pb-6">
        <span className="font-heading text-[11px] font-bold tracking-[0.2em] text-primary-red uppercase">
          {typeLabel(item.type)}
        </span>

        <h3 className="mt-2 font-heading text-lg font-bold leading-snug tracking-tight text-white sm:text-[1.2rem] group-hover:text-primary-red">
          {item.title}
        </h3>

        <p className="mt-2 line-clamp-2 font-body text-sm leading-[1.5] text-white/55">
          {item.dek}
        </p>

        {metaLine(item) ? (
          <p className="mt-3 font-body text-xs text-white/55">
            {metaLine(item)}
          </p>
        ) : null}

        <span className="insight-card-cta mt-auto pt-3 inline-flex w-fit font-heading text-sm font-bold text-primary-red underline-offset-4 group-hover:underline group-active:underline">
          {cta}
        </span>
      </div>
    </Link>
  )
}
