
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

function CapabilityCard({ item, index, columnIndex, reduceMotion }) {
  return (
    <motion.div
      className="capability-card cap-detail-item min-h-[240px] w-full flex flex-col rounded-lg border border-primary-red bg-transparent p-5 text-left transition-colors duration-300 ease-out hover:border-[#ff2b35] active:border-[#ff2b35] hover:shadow-[0_0_20px_rgba(227,28,35,0.6),0_0_40px_rgba(227,28,35,0.3)] active:shadow-[0_0_20px_rgba(227,28,35,0.6),0_0_40px_rgba(227,28,35,0.3)]"
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.4,
        delay: columnIndex * 0.08 + index * 0.06,
        ease: EASE,
      }}
    >
      <h5 className="card-heading font-heading text-base font-bold leading-snug text-primary-red">
        {item.title}
      </h5>

      <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-white/[0.65]">
        {item.description}
      </p>
    </motion.div>
  )
}

export default function CapabilityDetailGrid({ columns = [] }) {
  const reduceMotion = useReducedMotion()

  if (!columns.length) return null

  return (
    <>
      <style>{`
        .capability-aligned-grid {
          width: 100%;
          padding: 32px 24px 64px;
        }

        .capability-card-columns {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          column-gap: 32px;
          align-items: stretch;
          width: 100%;
        }

        .capability-card-column {
          display: grid;
          grid-template-rows: subgrid;
          grid-row: span var(--capability-row-count);
          min-width: 0;
          row-gap: 16px;
        }

        .capability-aligned-heading {
          min-width: 0;
          min-height: 0;
          overflow-wrap: anywhere;
        }

        .capability-column-cards {
          display: grid;
          grid-template-rows: subgrid;
          grid-row: span var(--capability-card-count);
          min-width: 0;
          row-gap: 16px;
        }

        .capability-column-cards > .cap-detail-item {
          min-height: 240px;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
        }

        @media (min-width: 640px) {
          .capability-aligned-grid {
            padding-left: 40px;
            padding-right: 40px;
          }
        }

        @media (min-width: 1024px) {
          .capability-aligned-grid {
            padding-left: 48px;
            padding-right: 48px;
          }

          .capability-card-columns {
            column-gap: 40px;
          }
        }

        /* Tablet */
        @media (min-width: 768px) and (max-width: 1023px) {
          .capability-aligned-grid {
            padding: 32px 24px 48px;
          }

          .capability-card-columns {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: 24px;
            row-gap: 28px;
          }

          .capability-aligned-heading {
            min-height: 0;
          }
        }


        /* Mobile layout */
        @media (max-width: 767px) {
          .capability-aligned-grid {
            padding: 32px 20px 40px;
          }

          .capability-card-columns {
            grid-template-columns: 1fr;
            row-gap: 28px;
          }

          .capability-card-column {
            display: flex;
            flex-direction: column;
            grid-row: auto;
            gap: 14px;
          }

          .capability-aligned-heading {
            min-height: auto;
          }

          .capability-column-cards {
            display: flex;
            flex-direction: column;
            grid-row: auto;
            flex: 0 0 auto;
            gap: 14px;
          }

          .capability-column-cards > .cap-detail-item {
            flex: 0 0 auto;
            min-height: 0;
            height: auto;
          }

          .capability-column-cards > .cap-detail-item p {
            flex: 0 0 auto;
          }
        }
      `}</style>

      <div
        className="capability-aligned-grid"
        data-placeholder="capability-detail-grid"
        aria-label="Capability detail areas"
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={reduceMotion ? undefined : { opacity: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="capability-card-columns">
            {columns.map((column, columnIndex) => (
              <section
                key={column.heading}
                className="capability-card-column"
                style={{
                  '--capability-row-count': 1 + Math.max(
                    1,
                    ...columns.map((col) => (col.items || []).length)
                  ),
                  '--capability-card-count': Math.max(
                    1,
                    ...columns.map((col) => (col.items || []).length)
                  ),
                }}
              >
                <h4 className="capability-aligned-heading font-heading text-[20px] font-bold leading-snug text-white sm:text-[22px]">
                  {column.heading}
                </h4>

                <div className="capability-column-cards">
                  {(column.items || []).map((item, index) => (
                    <CapabilityCard
                      key={`${column.heading}-${item.title}`}
                      item={item}
                      index={index}
                      columnIndex={columnIndex}
                      reduceMotion={reduceMotion}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  )
}
