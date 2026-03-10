# [p003] Pasarela de Pagos Reutilizable
## Propósito

Implementar un flujo de checkout completo y reutilizable para la compra de servicios de IA. La arquitectura de la pasarela está abstraída detrás de una interfaz `PaymentGateway` que permite cambiar entre Wompi (Colombia) y MercadoPago (LATAM) sin modificar la UI.

## Páginas / Rutas

- `app/checkout/page.tsx` — Flujo de checkout
- `app/checkout/success/page.tsx` — Confirmación de pago exitoso

## Entrada

### `/checkout`
- `?service=:slug` — query param con el servicio a comprar (obligatorio)
- Si no viene el param: redirigir a `/` con scroll a `#servicios`

### `/checkout/success`
- `?session_id=:id` — ID de sesión de pago para verificar estado
- `?order_id=:id` — ID de la orden creada

## Reglas

- El componente `<PaymentGateway>` es reutilizable: recibe una `Order` y maneja el flujo
- Nunca llamar a Wompi o MercadoPago SDK directamente desde un componente; siempre a través de `PaymentService`
- El tipo `PaymentGateway` es una interfaz en `types/payment.ts`; la implementación activa se configura en `lib/env.ts`
- En Fase 1 (mock): `PaymentService` retorna respuestas mockeadas de `mocks/be-responses/payment.json`
- En Fase 2 (real): `PaymentService` llama a `POST /api/v1/payments/initiate` → recibe redirect URL
- El estado del checkout se gestiona en `useCheckout` hook (features/checkout/)
- Validación del formulario con React Hook Form + Zod
- Si el pago falla: mostrar error con opción de reintentar o contactar por WhatsApp
- La página de éxito verifica el estado del pago antes de mostrar confirmación
- El componente de checkout es responsive mobile-first (muchas compras serán desde celular)

## Componentes

### `<PaymentForm>` (`components/payment/PaymentForm.tsx`)
- Formulario con: nombre, email, teléfono
- Resumen del servicio seleccionado
- Desglose de precio: base + tarifa de servicio ($2.500 COP) + total
- Botón "Pagar con Wompi" / "Pagar con MercadoPago"
- Métodos de pago aceptados: tarjeta crédito/débito, PSE, Nequi

### `<OrderSummary>` (`components/payment/OrderSummary.tsx`)
- Card con: icono + título del servicio, duración, descripción breve
- Líneas de precio: subtotal, tarifa de servicio, total
- Garantía: "Si no quedas satisfecho, te devolvemos el dinero"

### `<PaymentGatewayWidget>` (`components/payment/PaymentGatewayWidget.tsx`)
- Wrapper que selecciona la implementación (Wompi / MercadoPago) según config
- En mock: botón "Simular pago exitoso" para desarrollo

## Flujo Completo

```
/services/[slug] (CTA "Contratar")
  → /checkout?service=estrategia-ia
    → useCheckout.init(slug)
      → ServicesService.getBySlug(slug) [mock]
      → Estado: { service, order: null, step: 'form' }
    → <OrderSummary> (servicio seleccionado)
    → <PaymentForm> (datos del cliente)
      → onSubmit → useCheckout.createOrder(formData)
        → PaymentService.initiate(order) [mock → real en Fase 2]
        → Estado: { step: 'processing' }
    → Redirect Wompi o Modal MercadoPago
    → Webhook del banco → BE → orden actualizada
    → /checkout/success?session_id=xxx
      → PaymentService.verify(sessionId) [mock]
      → Mostrar confirmación
```

## Salida (UI)

### Página Checkout
```
[← Volver]

Resumen de tu pedido          Datos de contacto
┌──────────────────────┐      ┌──────────────────────┐
│ [Icono] Estrategia   │      │ Nombre completo       │
│ de IA                │      │ Email                 │
│                      │      │ Teléfono              │
│ Duración: 2 semanas  │      └──────────────────────┘
│                      │
│ Subtotal:  $500.000  │      Método de pago
│ Tarifa:     $2.500   │      [Wompi] [MercadoPago]
│ ─────────────────── │
│ Total:     $502.500  │      [Pagar $502.500 →]
└──────────────────────┘
```

### Página Success
- Ícono de check grande
- "¡Pago exitoso! Adolfo se pondrá en contacto contigo en menos de 24 horas."
- Resumen de la orden
- Botón "Ir al inicio"
- Botón "Contactar por WhatsApp ahora"

## Errores

- **Servicio no encontrado** (slug inválido): redirigir a `/`
- **Error de pago**: mostrar mensaje de error + opciones (reintentar / WhatsApp)
- **Sesión expirada**: mensaje + redirect a checkout
- **Error de red**: toast de error con opción de reintentar

## Tipos Requeridos

```typescript
// types/payment.ts
export interface PaymentGateway {
  initiate(order: Order): Promise<PaymentSession>
  verify(sessionId: string): Promise<PaymentStatus>
}

export interface PaymentSession {
  sessionId: string
  redirectUrl: string
  expiresAt: string
}

export type PaymentStatus = 'pending' | 'approved' | 'rejected' | 'expired'

// types/order.ts
export interface Order {
  id?: string
  serviceId: string
  serviceSlug: string
  serviceTitle: string
  amount: number
  serviceFee: number
  total: number
  currency: 'COP'
  customer: {
    name: string
    email: string
    phone: string
  }
  status: OrderStatus
}

export type OrderStatus = 'draft' | 'pending_payment' | 'paid' | 'cancelled'
```

## BE Spec Asociado

`spec-be/features/p003-payment-api/1-spec.md`
