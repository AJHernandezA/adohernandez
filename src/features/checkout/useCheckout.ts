'use client'

import { useState } from 'react'
import { ServicesService } from '@/services/ServicesService'
import { PaymentService } from '@/services/PaymentService'
import type { Order } from '@/types/order'

type CheckoutStep = 'form' | 'processing' | 'redirect' | 'error'

interface CheckoutState {
  step: CheckoutStep
  order: Order | null
  error: string | null
}

export function useCheckout(serviceSlug: string) {
  const service = ServicesService.getBySlug(serviceSlug)

  const [state, setState] = useState<CheckoutState>({
    step: 'form',
    order: null,
    error: null,
  })

  const SERVICE_FEE = 2500

  const submit = async (customer: { name: string; email: string; phone: string }) => {
    if (!service) return

    setState((s) => ({ ...s, step: 'processing', error: null }))
    try {
      const order = await PaymentService.createOrder({
        serviceId: service.id,
        serviceSlug: service.slug,
        serviceTitle: service.title,
        amount: service.price,
        serviceFee: SERVICE_FEE,
        total: service.price + SERVICE_FEE,
        currency: 'COP',
        customer,
      })

      const session = await PaymentService.initiate(order.id!)

      setState({ step: 'redirect', order, error: null })
      window.location.href = session.redirectUrl
    } catch {
      setState((s) => ({
        ...s,
        step: 'error',
        error: 'Ocurrió un error al procesar el pago. Por favor intenta de nuevo.',
      }))
    }
  }

  return { service, state, submit, serviceFee: SERVICE_FEE }
}
