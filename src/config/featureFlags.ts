export const featureFlags = {
  PAYMENT_ENABLED:    false,
  CONTACT_FORM_REAL:  false,
  DARK_MODE_TOGGLE:   true,
  WHATSAPP_LEAD_CAPTURE: false,
} as const

export type FeatureFlag = keyof typeof featureFlags
