'use client'

import { MessageCircle } from 'lucide-react'
import { useWhatsApp } from '@/hooks/useWhatsApp'

export function WhatsAppFloat() {
  const { openWhatsApp } = useWhatsApp()

  return (
    <button
      onClick={() => openWhatsApp('general')}
      aria-label="Contactar por WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp shadow-lg shadow-whatsapp/30 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-whatsapp/40"
    >
      <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp opacity-75" />
        <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-green-400" />
      </span>
      <MessageCircle size={24} className="text-white" />
    </button>
  )
}
