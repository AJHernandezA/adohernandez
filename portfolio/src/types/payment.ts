export type PaymentStatus = 'pending' | 'approved' | 'rejected' | 'expired'
export type PaymentProvider = 'wompi' | 'mercadopago'

export interface PaymentSession {
  sessionId: string
  redirectUrl: string
  expiresAt: string
  provider: PaymentProvider
}

export interface PaymentGateway {
  initiate(orderId: string): Promise<PaymentSession>
  verify(sessionId: string): Promise<PaymentStatus>
}
