import type { LeadPayload } from '@/types/lead'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Mock API — replace with real endpoint in Stage 3 */
export async function submitLead(payload: LeadPayload): Promise<{ ok: true }> {
  await delay(800)
  console.log('[LingvoHub] Lead submitted:', payload)
  return { ok: true }
}
