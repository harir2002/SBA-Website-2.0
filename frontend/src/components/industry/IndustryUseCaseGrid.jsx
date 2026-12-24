import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

export default function IndustryUseCaseGrid({ useCases }) {
  const reduceMotion = useReducedMotion()
  if (!useCases) return null

  const isGrid = useCases.layout === 'grid'

  return (
    <section
      id="use-cases"
      className="relative bg-white"
      aria-labelledby="industry-usecases-heading"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-14 text-center sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <motion.h2
          id="industry-usecases-heading"
          className="mx-auto max-w-3xl font-heading text-3xl font-extrabold leading-tight text-balance text-black sm:text-4xl"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {useCases.headline}
        </motion.h2>


{isGrid ? (
  <ul className="mt-10 grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
    {useCases.items.map((item, i) => (
      <motion.li
        key={item.title}
        className="rounded-xl border border-black/10 bg-white p-6 transition-all duration-200 hover:border-primary-red/50 hover:bg-[#fff5f5] hover:shadow-[0_12px_36px_rgba(231,0,11,0.12)] active:border-primary-red/70 active:bg-[#fff5f5] active:shadow-[0_12px_36px_rgba(231,0,11,0.12)]"
        whileHover={reduceMotion ? undefined : { y: -4 }}
        whileTap={
          reduceMotion
            ? undefined
            : {
                borderColor: 'rgba(231, 0, 11, 0.7)',
                backgroundColor: '#fff5f5',
                boxShadow: '0 12px 36px rgba(231, 0, 11, 0.12)',
                scale: 0.99,
              }
        }
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2, delay: i * 0.04, ease: EASE }}
      >
        <span
          className="block h-[2px] w-8 bg-primary-red"
          aria-hidden="true"
        />
        <h3 className="mt-4 font-heading text-lg font-bold text-black">
          {item.title}
        </h3>
        <p className="mt-2 font-body text-sm leading-relaxed text-black/70">
          {item.body}
        </p>
      </motion.li>
    ))}
  </ul>
) : (

          <ul className="mt-10 space-y-4 text-left">
            {useCases.items.map((item, i) => (
              <motion.li
                key={typeof item === 'string' ? item : item.title}
                className="flex gap-4 border-b border-black/10 pb-4"
                initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.03, ease: EASE }}
              >
                <span
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary-red"
                  aria-hidden="true"
                />
                <p className="font-body text-sm leading-relaxed text-black/70 sm:text-base">
                  {typeof item === 'string' ? item : item.title}
                </p>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
