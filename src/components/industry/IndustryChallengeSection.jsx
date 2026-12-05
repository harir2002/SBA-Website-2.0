
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

export default function IndustryChallengeSection({
  challenges,
  accent = '#E7000B',
}) {
  const reduceMotion = useReducedMotion()
  if (!challenges) return null

  return (
    <section
      id="industry-challenges"
      className="relative bg-black"
      aria-labelledby="industry-challenges-heading"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-14 text-center sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <motion.p
          className="font-heading text-xs font-bold tracking-[0.28em] uppercase"
          style={{ color: accent }}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          Industry Challenges
        </motion.p>

        <motion.h2
          id="industry-challenges-heading"
          className="mx-auto mt-3 max-w-3xl font-heading text-3xl font-extrabold leading-tight text-balance text-[#F5F5F2] sm:text-4xl"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {challenges.headline}
        </motion.h2>

        <motion.span
          className="mx-auto mt-6 block h-[2px] w-12 origin-center rounded-full"
          style={{ backgroundColor: accent }}
          aria-hidden="true"
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={reduceMotion ? undefined : { scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
          {challenges.items.map((item, i) => (
            <motion.li
              key={item.title}
              className="
                group relative h-full overflow-hidden rounded-xl
                border border-white/[0.08]
                border-l-2 border-l-white/20
                bg-[#080808]
                p-5 sm:p-6
                transition-all duration-200
                hover:-translate-y-0.5
                hover:border-primary-red/70
                hover:bg-[#180f13]
                hover:shadow-[0_0_28px_rgba(231,0,11,0.10)]
                active:border-primary-red/70
                active:bg-[#180f13]
                active:shadow-[0_0_28px_rgba(231,0,11,0.10)]
                focus-within:border-primary-red/70
              "
              style={{
                borderLeftColor: `${accent}55`,
              }}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
            >
              <span
                className="
                  absolute inset-y-0 left-0 w-[3px]
                  origin-top scale-y-0
                  transition-transform duration-300
                  group-hover:scale-y-100
                  group-active:scale-y-100
                "
                style={{ backgroundColor: accent }}
                aria-hidden="true"
              />

              <div className="flex items-start gap-4">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-heading text-xs font-bold text-white"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0">
                  <h3 className="font-heading text-lg font-bold leading-snug text-[#F5F5F2]">
                    {item.title}
                  </h3>

                  <p className="mt-2 font-body text-sm leading-relaxed text-[#8E8E8E]">
                    {item.body}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
