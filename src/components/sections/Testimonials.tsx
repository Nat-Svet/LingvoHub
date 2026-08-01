import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, animate, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '@/data/testimonials'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StarRating } from '@/components/ui/StarRating'

const GAP = 16

export function Testimonials() {
  const reduceMotion = useReducedMotion()
  const viewportRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [slideWidth, setSlideWidth] = useState(0)
  const x = useMotionValue(0)

  useEffect(() => {
    const el = viewportRef.current
    if (!el) return

    const measure = () => setSlideWidth(el.offsetWidth)
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!slideWidth) return
    x.set(-(index * (slideWidth + GAP)))
    // sync position after resize only; navigation uses animate() in goTo
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentionally omit index
  }, [slideWidth, x])

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(testimonials.length - 1, next))
    setIndex(clamped)
    if (!slideWidth) return
    animate(x, -(clamped * (slideWidth + GAP)), {
      type: 'spring',
      stiffness: 280,
      damping: 32,
    })
  }
  return (
    <section id="testimonials" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Отзывы"
            title="Нам доверяют семьи и репетиторы"
            description="Реальные сценарии: меньше хаоса в переписке, больше видимого прогресса."
          />
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              className="touch-target inline-flex items-center justify-center rounded-xl border border-surface-muted bg-surface-elevated disabled:opacity-40"
              aria-label="Предыдущий отзыв"
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="touch-target inline-flex items-center justify-center rounded-xl border border-surface-muted bg-surface-elevated disabled:opacity-40"
              aria-label="Следующий отзыв"
              disabled={index === testimonials.length - 1}
              onClick={() => goTo(index + 1)}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div ref={viewportRef} className="overflow-hidden">
          <motion.ul
            className="flex"
            style={{ x, gap: GAP }}
            drag={reduceMotion || !slideWidth ? false : 'x'}
            dragConstraints={{
              left: -((testimonials.length - 1) * (slideWidth + GAP)),
              right: 0,
            }}
            dragElastic={0.08}
            onDragEnd={(_, info) => {
              const offset = info.offset.x
              if (offset < -50) goTo(index + 1)
              else if (offset > 50) goTo(index - 1)
              else goTo(index)
            }}
          >
            {testimonials.map((item) => (
              <li
                key={item.id}
                className="shrink-0 rounded-3xl border border-surface-muted bg-surface-elevated p-6 sm:p-8"
                style={{ width: slideWidth || '100%' }}
              >
                <StarRating rating={item.rating} />
                <blockquote className="mt-4 font-display text-xl leading-snug text-ink sm:text-2xl">
                  «{item.quote}»
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-white"
                    aria-hidden
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-ink">{item.name}</p>
                    <p className="text-sm text-ink-muted">{item.role}</p>
                  </div>
                </div>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="flex justify-center gap-2" role="tablist" aria-label="Слайды отзывов">
          {testimonials.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Отзыв ${i + 1}`}
              className={`h-2.5 rounded-full transition ${
                i === index ? 'w-8 bg-primary' : 'w-2.5 bg-surface-muted'
              }`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
