import type { Order } from '@/types/order'
import type { PaymentSession, PaymentStatus } from '@/types/payment'

export const PaymentService = {
  async createOrder(data: Omit<Order, 'id' | 'status' | 'createdAt'>): Promise<Order> {
    await new Promise((r) => setTimeout(r, 600))
    return {
      ...data,
      id: crypto.randomUUID(),
      status: 'pending_payment',
      createdAt: new Date().toISOString(),
    }
  },

  async initiate(orderId: string): Promise<PaymentSession> {
    await new Promise((r) => setTimeout(r, 800))
    return {
      sessionId: `mock_session_${orderId}`,
      redirectUrl: `/checkout/success?session_id=mock_session_${orderId}&order_id=${orderId}`,
      expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
      provider: 'wompi',
    }
  },

  async verify(sessionId: string): Promise<PaymentStatus> {
    await new Promise((r) => setTimeout(r, 500))
    return sessionId.startsWith('mock_session_') ? 'approved' : 'pending'
  },
}
