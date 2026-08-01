import { CheckCircle2, Clock3, NotebookPen } from 'lucide-react'

export function PlatformMockup({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div
        className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/20 via-secondary/10 to-transparent blur-2xl"
        aria-hidden
      />
      <div className="overflow-hidden rounded-[1.75rem] border border-white/60 bg-surface-elevated shadow-soft">
        <div className="flex items-center gap-2 border-b border-surface-muted bg-primary px-4 py-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
          </div>
          <p className="flex-1 text-center text-xs font-medium text-white/90">
            Кабинет LingvoHub
          </p>
          <span className="w-10" aria-hidden />
        </div>

        <div className="grid gap-3 p-4 sm:grid-cols-[1fr_1.1fr]">
          <div className="space-y-3">
            <div className="rounded-2xl bg-primary-soft/70 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                Сегодня
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-ink">
                Английский · 18:00
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-muted">
                <Clock3 className="h-3.5 w-3.5" aria-hidden />
                с репетитором Анной
              </p>
            </div>

            <div className="rounded-2xl border border-surface-muted p-3">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-ink">
                <NotebookPen className="h-3.5 w-3.5 text-primary" aria-hidden />
                Домашние задания
              </p>
              <ul className="space-y-2">
                {[
                  { title: 'Unit 4 · Listening', done: true },
                  { title: 'Essay: My weekend', done: false },
                  { title: 'Quiz: Past Perfect', done: false },
                ].map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center gap-2 text-sm text-ink-muted"
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        item.done ? 'text-primary' : 'text-surface-muted'
                      }`}
                      aria-hidden
                    />
                    <span className={item.done ? 'line-through opacity-60' : ''}>
                      {item.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-surface-muted bg-surface p-3">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Прогресс за неделю
            </p>
            <div className="space-y-3">
              {[
                { label: 'Говорение', value: 72 },
                { label: 'Грамматика', value: 84 },
                { label: 'Словарный запас', value: 61 },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="mb-1 flex justify-between text-xs text-ink-muted">
                    <span>{bar.label}</span>
                    <span>{bar.value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-secondary-soft px-3 py-2 text-xs font-medium text-ink">
              Напоминание: сдать Essay до пятницы 20:00
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
