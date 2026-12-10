/**
 * Sticky local anchor nav for industry detail pages.
 * Shared scroll-spy for all four Industry detail pages.
 */

import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { INDUSTRY_ANCHORS } from '../../data/industriesContent'

export default function IndustryAnchorNavigation() {
  const { slug } = useParams()
  const [active, setActive] = useState(INDUSTRY_ANCHORS[0].id)

  useEffect(() => {
    setActive(INDUSTRY_ANCHORS[0].id)

    const ids = INDUSTRY_ANCHORS.map((a) => a.id)

    const pickActive = () => {
      // Activate once a section’s top crosses the sticky subnav + a short reading offset.
      // This matches when the three-pillar cards occupy the main viewport.
      const stickyBottom =
        document.querySelector('.industry-subnav')?.getBoundingClientRect().bottom ??
        (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 88) +
          (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--industry-subnav-height')) || 52)

      const line = stickyBottom + Math.min(96, window.innerHeight * 0.12)

      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }

    // Observe sections that exist on THIS industry page (rebind on slug change).
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)

    const observer = new IntersectionObserver(
      () => {
        pickActive()
      },
      {
        root: null,
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.05, 0.1, 0.25, 0.5, 0.75, 1],
      },
    )

    elements.forEach((el) => observer.observe(el))

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(pickActive)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', pickActive)

    // Defer one frame so pillar sections are fully laid out after route change.
    const boot = window.requestAnimationFrame(pickActive)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      cancelAnimationFrame(boot)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', pickActive)
    }
  }, [slug])

  return (
    <nav
      className="industry-subnav sticky top-[var(--header-height,88px)] z-40 border-b border-white/10 bg-black/95 backdrop-blur-md"
      aria-label="On this page"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
        <ul className="flex gap-1 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {INDUSTRY_ANCHORS.map((item, i) => {
            const isActive = active === item.id
            return (
              <li key={item.id} className="flex shrink-0 items-center">
                {i > 0 && (
                  <span className="mx-2 text-white/25" aria-hidden="true">
                    ·
                  </span>
                )}
                <a
                  href={`#${item.id}`}
                  className={`industry-subnav__link whitespace-nowrap rounded-md px-2.5 py-1.5 font-heading text-xs font-semibold tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-red sm:text-sm ${
                    isActive ? 'is-active text-primary-red' : 'text-white/60 hover:text-white'
                  }`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setActive(item.id)}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
