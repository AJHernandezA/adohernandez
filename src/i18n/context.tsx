'use client'

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { Locale, LocaleContent } from './types'
import { es } from './locales/es'
import { en } from './locales/en'

const locales: Record<Locale, LocaleContent> = { es, en }

interface I18nContextValue {
  locale: Locale
  t: LocaleContent
  setLocale: (locale: Locale) => void
  toggle: () => void
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'es',
  t: es,
  setLocale: () => {},
  toggle: () => {},
})

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('es')

  const setLocale = (l: Locale) => {
    setLocaleState(l)
    localStorage.setItem('locale', l)
    document.documentElement.lang = l
  }

  const toggle = () => setLocale(locale === 'es' ? 'en' : 'es')

  useEffect(() => {
    const saved = localStorage.getItem('locale') as Locale | null
    if (saved && locales[saved]) {
      setLocaleState(saved)
      document.documentElement.lang = saved
    }
  }, [])

  return (
    <I18nContext.Provider value={{ locale, t: locales[locale], setLocale, toggle }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}
