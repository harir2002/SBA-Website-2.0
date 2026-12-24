
import { Link } from 'react-router-dom'
import { INDUSTRIES } from '../../data/industriesContent'

export default function IndustryPageNavigation({ currentSlug }) {
  const others = INDUSTRIES.filter((item) => item.slug !== currentSlug)

  const linkClass =
    'inline-flex items-center max-lg:min-h-[44px] rounded-full border border-black/15 px-4 py-2 font-heading text-sm font-semibold text-black/70 transition-colors duration-200 hover:border-primary-red/50 hover:text-primary-red active:border-primary-red active:bg-[#fff5f5] active:text-primary-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red'

  return (
    <nav
      className="border-t border-black/10 bg-white"
      aria-label="Other industries"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-6 lg:px-10">
        <p className="font-heading text-xs font-bold tracking-[0.2em] text-black/65 uppercase">
          Explore other industries
        </p>

        <ul className="mt-4 flex flex-wrap gap-3">
          <li>
            <Link to="/industries" className={linkClass}>
              Overview
            </Link>
          </li>

          {others.map((item) => (
            <li key={item.slug}>
              <Link
                to={`/industries/${item.slug}`}
                className={linkClass}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
