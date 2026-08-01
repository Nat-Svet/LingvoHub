import { useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import type { LeadPayload, LeadRole } from '@/types/lead'
import { submitLead } from '@/lib/api/leads'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'

const roleOptions = [
  { value: 'student', label: 'Я ученик' },
  { value: 'parent', label: 'Я родитель' },
  { value: 'tutor', label: 'Я репетитор' },
]

const initialForm: LeadPayload = {
  name: '',
  email: '',
  phone: '',
  role: 'student',
}

type FormErrors = Partial<Record<keyof LeadPayload, string>>

function validate(form: LeadPayload): FormErrors {
  const errors: FormErrors = {}
  if (!form.name.trim()) errors.name = 'Укажите имя'
  if (!form.email.trim()) errors.email = 'Укажите email'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Некорректный email'
  }
  if (!form.phone.trim()) errors.phone = 'Укажите телефон'
  else if (form.phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Введите номер полностью'
  }
  if (!form.role) errors.role = 'Выберите роль'
  return errors
}

export function CTAForm() {
  const reduceMotion = useReducedMotion()
  const [form, setForm] = useState<LeadPayload>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const update = <K extends keyof LeadPayload>(key: K, value: LeadPayload[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(form)
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    setLoading(true)
    try {
      await submitLead(form)
      setSuccess(true)
      setForm(initialForm)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="lead-form" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="overflow-hidden rounded-[2rem] border border-surface-muted bg-surface-elevated shadow-soft"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
        >
          <div className="grid lg:grid-cols-2">
            <div className="space-y-4 bg-gradient-to-br from-primary to-primary-dark p-8 text-white sm:p-10">
              <div className="max-w-md space-y-3">
                <p className="text-sm font-semibold uppercase tracking-wider text-secondary-soft">
                  Заявка
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Начните с бесплатного пробного урока
                </h2>
                <p className="text-base leading-relaxed text-white/80">
                  Оставьте контакты — подберём формат и свяжемся в течение рабочего
                  дня.
                </p>
              </div>
              <ul className="space-y-3 pt-4 text-sm text-white/85">
                {[
                  'Без обязательств и привязки карты',
                  'Подбор под ваш уровень и цели',
                  'Доступ к трекеру ДЗ сразу после старта',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary-soft" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 sm:p-10">
              {success ? (
                <div
                  className="flex min-h-[280px] flex-col items-center justify-center gap-3 text-center"
                  role="status"
                >
                  <CheckCircle2 className="h-12 w-12 text-primary" aria-hidden />
                  <p className="font-display text-2xl font-semibold text-ink">
                    Заявка отправлена
                  </p>
                  <p className="max-w-sm text-sm text-ink-muted">
                    Мы получили ваши данные и скоро свяжемся. Можно закрыть эту
                    страницу или посмотреть тарифы выше.
                  </p>
                  <Button variant="secondary" onClick={() => setSuccess(false)}>
                    Отправить ещё одну
                  </Button>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                  <Input
                    label="Имя"
                    name="name"
                    autoComplete="name"
                    placeholder="Как к вам обращаться"
                    value={form.name}
                    error={errors.name}
                    onChange={(e) => update('name', e.target.value)}
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@email.com"
                    value={form.email}
                    error={errors.email}
                    onChange={(e) => update('email', e.target.value)}
                  />
                  <Input
                    label="Телефон"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+7 (900) 000-00-00"
                    value={form.phone}
                    error={errors.phone}
                    onChange={(e) => update('phone', e.target.value)}
                  />
                  <Select
                    label="Роль"
                    name="role"
                    options={roleOptions}
                    value={form.role}
                    error={errors.role}
                    onChange={(e) => update('role', e.target.value as LeadRole)}
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full"
                    loading={loading}
                  >
                    {loading ? 'Отправляем…' : 'Отправить заявку'}
                  </Button>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                    и условиями оферты.
                  </p>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
