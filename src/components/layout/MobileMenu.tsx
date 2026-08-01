import { AnimatePresence, motion } from 'framer-motion'
import { navItems } from '@/data/nav'
import { scrollToId } from '@/lib/scroll'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { Button } from '@/components/ui/Button'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  onCta: () => void
}

export function MobileMenu({ open, onClose, onCta }: MobileMenuProps) {
  useBodyScrollLock(open)

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          className="fixed inset-0 z-30 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-ink/40"
            aria-label="Закрыть меню"
            onClick={onClose}
          />
          <motion.nav
            className="absolute inset-x-0 top-16 border-b border-surface-muted bg-surface-elevated px-4 py-6 shadow-soft"
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Мобильная навигация"
          >
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="touch-target flex items-center rounded-xl px-4 text-base font-medium text-ink transition hover:bg-primary-soft/60 hover:text-primary"
                    onClick={(e) => {
                      e.preventDefault()
                      onClose()
                      scrollToId(item.href)
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button variant="primary" className="mt-4 w-full sm:hidden" onClick={onCta}>
              Личный кабинет
            </Button>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
