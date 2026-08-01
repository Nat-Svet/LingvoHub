import type { PricingPlan } from '@/types/pricing'

export const pricingPlans: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Базовый',
    price: '2 490 ₽',
    period: 'в месяц',
    description: 'Для старта и одного предмета',
    cta: 'Выбрать Базовый',
    features: [
      { text: '4 онлайн-урока', included: true },
      { text: 'Трекер домашних заданий', included: true },
      { text: 'Напоминания о занятиях', included: true },
      { text: 'Отчёт для родителей', included: false },
      { text: 'Приоритетный подбор репетитора', included: false },
    ],
  },
  {
    id: 'standard',
    name: 'Стандарт',
    price: '4 990 ₽',
    period: 'в месяц',
    description: 'Самый популярный формат',
    highlighted: true,
    cta: 'Выбрать Стандарт',
    features: [
      { text: '8 онлайн-уроков', included: true },
      { text: 'Трекер домашних заданий', included: true },
      { text: 'Напоминания о занятиях', included: true },
      { text: 'Отчёт для родителей', included: true },
      { text: 'Приоритетный подбор репетитора', included: false },
    ],
  },
  {
    id: 'premium',
    name: 'Премиум',
    price: '8 990 ₽',
    period: 'в месяц',
    description: 'Максимум поддержки и гибкости',
    cta: 'Выбрать Премиум',
    features: [
      { text: '12 онлайн-уроков', included: true },
      { text: 'Трекер домашних заданий', included: true },
      { text: 'Напоминания о занятиях', included: true },
      { text: 'Отчёт для родителей', included: true },
      { text: 'Приоритетный подбор репетитора', included: true },
    ],
  },
]
