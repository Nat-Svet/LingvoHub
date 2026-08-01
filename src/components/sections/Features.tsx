import { motion, useReducedMotion } from 'framer-motion'
import { features } from '@/data/features'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Features() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="features" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Преимущества"
          title="Одна платформа — три роли, одна цель: регулярный прогресс"
          description="LingvoHub снимает боль каждого участника обучения: ученик не теряет ДЗ, родитель видит результат, репетитор тратит время на урок, а не на админку."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.article
                key={feature.id}
                className="space-y-4 border-t-2 border-primary/30 pt-6"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                  {feature.audience}
                </p>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {feature.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
