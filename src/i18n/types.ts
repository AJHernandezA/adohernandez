export type Locale = 'es' | 'en'

export interface StatItem {
  value: string
  label: string
  detail: string
}

export interface NavLink {
  label: string
  href: string
}

export interface CategoryItem {
  id: string
  label: string
}

export interface HowItWorksStep {
  number: string
  title: string
  description: string
}

export interface TechCategory {
  name: string
  techs: string[]
}

export interface SubjectOption {
  value: string
  label: string
}

export interface LocaleContent {
  hero: {
    badge: string
    name: string
    title: string
    description: string
    cta: { primary: string; secondary: string }
  }
  stats: StatItem[]
  services: {
    title: string
    subtitle: string
    categories: CategoryItem[]
    allFilter: string
    cta: { consult: string; hire: string }
    details: string
    duration: string
    popular: string
  }
  howItWorks: {
    title: string
    subtitle: string
    steps: HowItWorksStep[]
  }
  projects: {
    title: string
    subtitle: string
    production: string
    study: string
    statusLive: string
    statusDelivered: string
    typeProduction: string
    typeStudy: string
  }
  pricing: {
    title: string
    subtitle: string
    note: string
  }
  techStack: {
    title: string
    subtitle: string
    categories: TechCategory[]
  }
  whatsappCta: {
    title: string
    subtitle: string
    button: string
    note: string
  }
  contact: {
    title: string
    subtitle: string
    back: string
    description: string
    availability: string
    availableLabel: string
    availableNote: string
    subjects: SubjectOption[]
    form: {
      name: string
      email: string
      phone: string
      subject: string
      subjectPlaceholder: string
      message: string
      messageHint: string
      messagePlaceholder: string
      submit: string
      sending: string
      errorGeneric: string
    }
    success: {
      title: string
      description: string
      back: string
    }
  }
  footer: {
    tagline: string
    copyright: string
  }
  navbar: {
    links: NavLink[]
    cta: string
  }
  notFound: {
    title: string
    description: string
    back: string
  }
  serviceDetail: {
    back: string
    includes: string
    related: string
    investment: string
    investmentNote: string
    ctaWhatsapp: string
    ctaCheckout: string
    guarantee: string
  }
  checkout: {
    title: string
    subtitle: string
    orderSummary: string
    subtotal: string
    serviceFee: string
    total: string
  }
}
