import { Link } from 'react-router-dom'

function TagGroup({ label, tags }) {
  if (!tags?.length) return null

  return (
    <div className="min-w-0">
      <p className="font-heading text-[10px] font-bold tracking-[0.16em] text-black/60 uppercase">
        {label}
      </p>

      <div className="mt-2 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-sm border border-black/15 bg-[#f5f5f5] px-2.5 py-1 font-body text-[11px] leading-4 text-black/70"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function CaseStudyCard({ item }) {
  const href = `/insights/${item.slug}`

  return (
    <Link
      to={href}
      aria-label={`Read case study: ${item.title}`}
      className="group block rounded-sm border border-black/15 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-red active:border-primary-red active:shadow-[0_0_0_1px_rgba(231,0,11,0.6),0_0_35px_rgba(231,0,11,0.35)]"
    >
      <article className="grid overflow-hidden rounded-sm border border-black/15 bg-white transition-all duration-200 group-hover:border-primary-red group-hover:shadow-[0_0_0_1px_rgba(231,0,11,0.6),0_0_35px_rgba(231,0,11,0.35)] group-active:border-primary-red group-active:shadow-[0_0_0_1px_rgba(231,0,11,0.6),0_0_35px_rgba(231,0,11,0.35)] active:border-primary-red active:shadow-[0_0_0_1px_rgba(231,0,11,0.6),0_0_35px_rgba(231,0,11,0.35)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)]">
        {/* Case study image */}
        <div className="relative block aspect-[16/10] overflow-hidden bg-[#f5f5f5] lg:aspect-auto lg:min-h-[240px]">
          <img
            className="insight-card__image h-full transition-transform duration-500 group-hover:scale-[1.03]"
            src={item.thumbnailImage}
            alt={item.thumbnailAlt}
            loading="lazy"
          />
        </div>

        {/* Case study content */}
        <div className="flex flex-col justify-center bg-transparent p-6 transition-colors duration-200 group-hover:bg-[#fff5f5] group-active:bg-[#fff5f5] sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            {item.industry ? (
              <span className="border border-black/20 px-2 py-0.5 font-heading text-[10px] font-bold tracking-[0.16em] text-black/80 uppercase">
                {item.industry}
              </span>
            ) : null}

            <span className="font-heading text-[10px] font-bold tracking-[0.2em] text-primary-red uppercase">
              Case Study
            </span>
          </div>

          {item.client ? (
            <p className="mt-3 font-heading text-xs font-bold tracking-wide text-black/60 uppercase">
              {item.client}
            </p>
          ) : null}

          <h3 className="mt-2 font-heading text-xl font-extrabold tracking-tight text-black transition-colors group-hover:text-primary-red sm:text-2xl">
            {item.title}
          </h3>

          <p className="mt-3 font-body text-sm leading-[1.6] text-black/70 sm:text-base">
            {item.dek}
          </p>

          {item.capability ? (
            <p className="mt-4 font-body text-xs text-black/60">
              {item.capability}
            </p>
          ) : null}

          {/* Solutions and technologies */}
          <div className="mt-5">
            <TagGroup
              label="Solutions & Technologies"
              tags={[
                ...(item.solutions || []),
                ...(item.technologies || []),
              ]}
            />
          </div>

          <span className="mt-6 inline-flex w-fit font-heading text-sm font-bold text-primary-red underline-offset-4 group-hover:underline group-active:underline">
            Read case study →
          </span>
        </div>
      </article>
    </Link>
  )
}