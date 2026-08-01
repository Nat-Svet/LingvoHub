import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems } from '@/data/nav'
import { scrollToId } from '@/lib/scroll'
import { Button } from '@/components/ui/Button'
import { MobileMenu } from '@/components/layout/MobileMenu'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goToForm = () => {
    setMenuOpen(false)
    scrollToId('lead-form')
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition ${
          scrolled
            ? 'border-surface-muted/80 bg-surface-elevated/95 backdrop-blur-md'
            : 'border-transparent bg-surface/80 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="touch-target inline-flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-ink"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white">
              LH
            </span>
            LingvoHub
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="touch-target inline-flex items-center rounded-lg px-3 text-sm font-medium text-ink-muted transition hover:bg-primary-soft/50 hover:text-primary"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(item.href)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              className="hidden sm:inline-flex"
              onClick={goToForm}
            >
              Личный кабинет
            </Button>
            <button
              type="button"
              className="touch-target inline-flex items-center justify-center rounded-xl border border-surface-muted bg-surface-elevated text-ink lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onCta={goToForm}
      />
    </>
  )
}
