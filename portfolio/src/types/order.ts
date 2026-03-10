export type OrderStatus = 'draft' | 'pending_payment' | 'paid' | 'cancelled' | 'expired'

export interface Customer {
  name: string
  email: string
  phone: string
}

export interface Order {
  id?: string
  serviceId: string
  serviceSlug: string
  serviceTitle: string
  amount: number
  serviceFee: number
  total: number
  currency: 'COP'
  customer: Customer
  status: OrderStatus
  createdAt?: string
  paidAt?: string
}
