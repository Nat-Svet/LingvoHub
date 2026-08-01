import { Instagram, Mail, MessageCircle, Send } from 'lucide-react'

const socials = [
  { label: 'Telegram', href: '#', icon: Send },
  { label: 'WhatsApp', href: '#', icon: MessageCircle },
  { label: 'Instagram', href: '#', icon: Instagram },
]

export function Footer() {
  return (
    <footer className="border-t border-surface-muted bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="space-y-3">
          <p className="font-display text-2xl font-semibold">LingvoHub</p>
          <p className="text-sm leading-relaxed text-white/70">
            Платформа для учеников, родителей и репетиторов: уроки, домашка и
            прогресс — в одном месте.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/50">
            Контакты
          </p>
          <a
            href="mailto:hello@lingvohub.ru"
            className="touch-target inline-flex items-center gap-2 text-sm text-white/85 transition hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden />
            hello@lingvohub.ru
          </a>
          <a
            href="tel:+78001234567"
            className="touch-target flex items-center text-sm text-white/85 transition hover:text-white"
          >
            +7 (800) 123-45-67
          </a>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/50">
            Соцсети
          </p>
          <div className="flex flex-wrap gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="touch-target inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 text-sm text-white/85 transition hover:border-white/40 hover:text-white"
                aria-label={label}
              >
                <Icon className="h-4 w-4" aria-hidden />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} LingvoHub. Все права защищены.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="touch-target inline-flex items-center hover:text-white">
              Политика конфиденциальности
            </a>
            <a href="#" className="touch-target inline-flex items-center hover:text-white">
              Оферта
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
