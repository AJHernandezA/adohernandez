'use client'

import { WHATSAPP_CONFIG } from '@/config/whatsapp'
import { buildWAUrl } from '@/lib/utils'

export function useWhatsApp() {
  const openWhatsApp = (
    template: keyof typeof WHATSAPP_CONFIG.templates,
    variable?: string
  ) => {
    const raw = WHATSAPP_CONFIG.templates[template]
    const message = typeof raw === 'function' ? raw(variable ?? '') : raw
    const url = buildWAUrl(WHATSAPP_CONFIG.phone, message)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return { openWhatsApp }
}
