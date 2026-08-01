import { motion, useReducedMotion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { pricingPlans } from '@/data/pricing'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { scrollToId } from '@/lib/scroll'

export function Pricing() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="pricing"
      className="scroll-mt-20 bg-gradient-to-b from-surface to-primary-soft/30 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Тарифы"
          title="Прозрачные пакеты без скрытых доплат"
          description="Выберите интенсивность. Все тарифы включают доступ к трекеру ДЗ и напоминаниям."
          align="center"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <motion.article
              key={plan.id}
              className={`flex flex-col rounded-3xl border p-6 sm:p-7 ${
                plan.highlighted
                  ? 'border-primary bg-surface-elevated shadow-soft ring-2 ring-primary/20'
                  : 'border-surface-muted bg-surface-elevated/80'
              }`}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
            >
              {plan.highlighted ? (
                <span className="mb-3 inline-flex w-fit rounded-full bg-secondary-soft px-3 py-1 text-xs font-semibold text-secondary">
                  Рекомендуем
                </span>
              ) : (
                <span className="mb-3 inline-flex h-6" aria-hidden />
              )}

              <h3 className="font-display text-2xl font-semibold text-ink">{plan.name}</h3>
              <p className="mt-1 text-sm text-ink-muted">{plan.description}</p>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-3xl font-semibold text-ink">
                  {plan.price}
                </span>
                <span className="text-sm text-ink-muted">{plan.period}</span>
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-start gap-2 text-sm">
                    {feature.included ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    ) : (
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted/40" aria-hidden />
                    )}
                    <span className={feature.included ? 'text-ink' : 'text-ink-muted/50'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? 'primary' : 'secondary'}
                className="mt-8 w-full"
                onClick={() => scrollToId('lead-form')}
              >
                {plan.cta}
              </Button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
