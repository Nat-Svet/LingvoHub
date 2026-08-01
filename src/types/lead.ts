export type LeadRole = 'student' | 'parent' | 'tutor'

export interface LeadPayload {
  name: string
  email: string
  phone: string
  role: LeadRole
}
