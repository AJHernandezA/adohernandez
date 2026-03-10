'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { Navbar } from '@/components/navigation/Navbar'
import { Footer } from '@/components/navigation/Footer'
import { Container } from '@/components/common/Container'
import { OrderSummary } from '@/components/payment/OrderSummary'
import { useCheckout } from '@/features/checkout/useCheckout'
import { cn } from '@/lib/utils'

function CheckoutForm() {
  const params = useSearchParams()
  const slug = params.get('service') ?? ''
  const { service, state, submit, serviceFee } = useCheckout(slug)

  if (!service) {
    return (
      <div className="py-20 text-center">
        <p className="text-text-secondary">Servicio no encontrado.</p>
        <Link href="/#servicios" className="mt-4 inline-block text-sm text-accent hover:underline">
          Ver todos los servicios
        </Link>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    await submit({
      name:  data.get('name') as string,
      email: data.get('email') as string,
      phone: data.get('phone') as string,
    })
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <h1 className="font-heading text-3xl font-bold text-text-primary">Checkout</h1>
        <p className="mt-2 text-text-secondary">Completa tus datos para continuar con el pago.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-text-primary" htmlFor="name">
              Nombre completo *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Juan Pérez"
              className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-text-primary" htmlFor="email">
              Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="juan@empresa.com"
              className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-text-primary" htmlFor="phone">
              Teléfono (WhatsApp)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+573001234567"
              className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          {state.error && (
            <div className="rounded-xl bg-error/10 px-4 py-3 text-sm text-error">
              {state.error}
            </div>
          )}

          <button
            type="submit"
            disabled={state.step === 'processing' || state.step === 'redirect'}
            className={cn(
              'flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 text-sm font-semibold text-white transition-opacity',
              (state.step === 'processing' || state.step === 'redirect')
                ? 'cursor-not-allowed opacity-60'
                : 'hover:opacity-90'
            )}
          >
            {(state.step === 'processing' || state.step === 'redirect') && (
              <Loader2 size={16} className="animate-spin" />
            )}
            {state.step === 'processing' ? 'Procesando...' : 'Continuar al pago'}
          </button>

          <p className="text-center text-xs text-text-muted">
            Al continuar aceptas nuestros términos. Pago seguro con Wompi.
          </p>
        </form>
      </div>

      <div className="lg:col-span-2">
        <OrderSummary service={service} serviceFee={serviceFee} />
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <Container>
          <Link
            href="/#precios"
            className="mb-8 inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
          >
            <ArrowLeft size={16} /> Volver
          </Link>
          <Suspense fallback={
            <div className="flex items-center justify-center py-20">
              <Loader2 size={24} className="animate-spin text-accent" />
            </div>
          }>
            <CheckoutForm />
          </Suspense>
        </Container>
      </main>
      <Footer />
    </>
  )
}
