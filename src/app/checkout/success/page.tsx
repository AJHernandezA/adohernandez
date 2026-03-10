'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import { Navbar } from '@/components/navigation/Navbar'
import { Footer } from '@/components/navigation/Footer'
import { Container } from '@/components/common/Container'
import { MOCK_PROFILE } from '@/mocks/data/profile'
import { WHATSAPP_CONFIG } from '@/config/whatsapp'
import { buildWAUrl } from '@/lib/utils'

function SuccessContent() {
  const waUrl = buildWAUrl(
    WHATSAPP_CONFIG.phone,
    '¡Hola Adolfo! Acabo de completar mi pago. ¿Cuáles son los próximos pasos?'
  )

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
        <CheckCircle2 size={40} className="text-success" />
      </div>
      <h1 className="mt-6 font-heading text-3xl font-bold text-text-primary md:text-4xl">
        ¡Pago exitoso!
      </h1>
      <p className="mt-4 max-w-md text-text-secondary">
        Tu pedido ha sido procesado correctamente. Recibirás un email de confirmación en los próximos minutos.
      </p>
      <div className="mt-4 rounded-xl border border-border bg-surface px-6 py-3 text-sm text-text-secondary">
        📧 Revisa tu bandeja de entrada en <strong>{MOCK_PROFILE.contact.email}</strong>
      </div>

      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <MessageCircle size={16} />
          Coordinar por WhatsApp
        </a>
        <Link
          href="/"
          className="rounded-full border border-border px-6 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-surface"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Container>
          <Suspense fallback={null}>
            <SuccessContent />
          </Suspense>
        </Container>
      </main>
      <Footer />
    </>
  )
}
