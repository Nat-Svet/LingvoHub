import type { LucideIcon } from 'lucide-react'
import { BellRing, GraduationCap, Users } from 'lucide-react'

export interface FeatureItem {
  id: string
  audience: string
  title: string
  description: string
  icon: LucideIcon
}

export const features: FeatureItem[] = [
  {
    id: 'students',
    audience: 'Ученикам',
    title: 'Домашка и уроки — без хаоса в мессенджерах',
    description:
      'Все задания, дедлайны и материалы урока в одном месте. Напоминания приходят вовремя — ничего не теряется в переписке.',
    icon: GraduationCap,
  },
  {
    id: 'parents',
    audience: 'Родителям',
    title: 'Прозрачный контроль прогресса',
    description:
      'Видите посещаемость, выполненные ДЗ и комментарии репетитора. Понятно, куда уходит время и деньги за занятия.',
    icon: Users,
  },
  {
    id: 'tutors',
    audience: 'Репетиторам',
    title: 'Меньше рутины — больше уроков',
    description:
      'Расписание, выдача ДЗ и напоминания ученикам автоматизированы. Вы фокусируетесь на преподавании, а не на админке.',
    icon: BellRing,
  },
]
