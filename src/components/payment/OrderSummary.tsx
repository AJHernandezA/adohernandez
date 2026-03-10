import { formatCOP } from '@/lib/utils'
import type { Service } from '@/types/service'

interface OrderSummaryProps {
  service: Service
  serviceFee: number
}

export function OrderSummary({ service, serviceFee }: OrderSummaryProps) {
  const total = service.price + serviceFee

  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <h3 className="font-heading text-base font-semibold text-text-primary">Resumen del pedido</h3>

      <div className="mt-4 rounded-xl border border-border bg-background p-4">
        <p className="text-sm font-semibold text-text-primary">{service.title}</p>
        <p className="mt-1 text-xs text-text-muted">{service.duration}</p>
        <p className="mt-2 text-xs text-text-secondary">{service.shortDescription}</p>
      </div>

      <ul className="mt-4 space-y-2">
        <li className="flex justify-between text-sm">
          <span className="text-text-secondary">Subtotal</span>
          <span className="text-text-primary">{formatCOP(service.price)}</span>
        </li>
        <li className="flex justify-between text-sm">
          <span className="text-text-secondary">Tarifa de servicio</span>
          <span className="text-text-primary">{formatCOP(serviceFee)}</span>
        </li>
        <li className="flex justify-between border-t border-border pt-2 text-sm font-semibold">
          <span className="text-text-primary">Total</span>
          <span className="text-text-primary">{formatCOP(total)}</span>
        </li>
      </ul>

      <p className="mt-4 rounded-lg bg-success/10 px-3 py-2 text-xs text-success">
        ✓ Si no quedas satisfecho, te devolvemos el dinero
      </p>
    </div>
  )
}
