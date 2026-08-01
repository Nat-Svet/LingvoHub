export interface ProcessStep {
  id: string
  step: number
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    id: 'register',
    step: 1,
    title: 'Регистрация',
    description:
      'Оставьте заявку за 1 минуту — укажите роль и цель обучения. Мы свяжемся и поможем стартовать.',
  },
  {
    id: 'program',
    step: 2,
    title: 'Подбор программы',
    description:
      'Определяем уровень, цели и удобный график. Подбираем репетитора и формат занятий под вас.',
  },
  {
    id: 'trial',
    step: 3,
    title: 'Пробный урок',
    description:
      'Проходите бесплатный урок в платформе: видеосвязь, материалы и трекер ДЗ — всё уже на месте.',
  },
]
