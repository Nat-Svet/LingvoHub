import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Play } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { DemoModal } from '@/components/demo/DemoModal'
import { PlatformMockup } from '@/components/demo/PlatformMockup'
import { scrollToId } from '@/lib/scroll'

export function Hero() {
  const [demoOpen, setDemoOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-surface-muted/60"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(15,118,110,0.14),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(217,119,6,0.10),_transparent_50%)]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:pb-24 lg:pt-20">
        <motion.div
          className="space-y-6"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            LingvoHub
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
            Уроки, домашка и&nbsp;прогресс — в&nbsp;одном месте, а&nbsp;не в&nbsp;хаосе чатов
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Онлайн-занятия с репетитором, трекер домашних заданий и понятный
            контроль для родителей. Всё, что нужно для регулярного прогресса —
            без потерянных файлов и забытых дедлайнов.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              variant="primary"
              className="w-full sm:w-auto"
              onClick={() => scrollToId('lead-form')}
            >
              Начать бесплатно
            </Button>
            <Button
              variant="secondary"
              className="w-full sm:w-auto"
              onClick={() => setDemoOpen(true)}
            >
              <Play className="h-4 w-4" aria-hidden />
              Смотреть демо
            </Button>
          </div>
          <p className="text-sm text-ink-muted">
            Бесплатный пробный урок · Без привязки карты · Ответ за 1 рабочий день
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <PlatformMockup />
        </motion.div>
      </div>

      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  )
}
