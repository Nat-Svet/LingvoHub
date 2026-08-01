import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { PlatformMockup } from '@/components/demo/PlatformMockup'
import { Button } from '@/components/ui/Button'
import { scrollToId } from '@/lib/scroll'

interface DemoModalProps {
  open: boolean
  onClose: () => void
}

export function DemoModal({ open, onClose }: DemoModalProps) {
  useBodyScrollLock(open)

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-ink/50"
            aria-label="Закрыть демо"
            onClick={onClose}
          />
          <motion.div
            className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-surface-elevated shadow-soft sm:rounded-3xl"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-surface-muted bg-surface-elevated/95 px-4 py-3 backdrop-blur sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Демо интерфейса
                </p>
                <h3 id="demo-title" className="font-display text-lg font-semibold text-ink">
                  Так выглядит кабинет LingvoHub
                </h3>
              </div>
              <button
                type="button"
                className="touch-target inline-flex items-center justify-center rounded-xl border border-surface-muted"
                aria-label="Закрыть"
                onClick={onClose}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5 p-4 sm:p-6">
              <PlatformMockup />
              <p className="text-sm leading-relaxed text-ink-muted">
                Уроки, домашка, напоминания и прогресс — без переписок в мессенджерах.
                Оставьте заявку и получите доступ к пробному уроку.
              </p>
              <Button
                variant="primary"
                className="w-full"
                onClick={() => {
                  onClose()
                  scrollToId('lead-form')
                }}
              >
                Хочу попробовать
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
