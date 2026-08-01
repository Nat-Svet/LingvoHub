import { motion, useReducedMotion } from 'framer-motion'
import { processSteps } from '@/data/processSteps'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Process() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="process"
      className="scroll-mt-20 bg-gradient-to-b from-primary-soft/40 to-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Как это работает"
          title="Три шага до первого урока"
          description="Без длинных анкет и недель ожидания. Заявка → программа → пробный урок."
        />

        <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
          {processSteps.map((step, index) => (
            <motion.li
              key={step.id}
              className="relative flex gap-4 md:flex-col"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.1 }}
            >
              <div className="flex flex-col items-center md:items-start">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary font-display text-xl font-semibold text-white">
                  {step.step}
                </span>
                {index < processSteps.length - 1 ? (
                  <span
                    className="mt-2 hidden h-full w-px flex-1 bg-primary/25 md:mt-0 md:hidden"
                    aria-hidden
                  />
                ) : null}
              </div>
              <div className="space-y-2 pb-2">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {step.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
