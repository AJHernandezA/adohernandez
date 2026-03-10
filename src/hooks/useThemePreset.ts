'use client'

import { useEffect, useState } from 'react'
import { lightPreset } from '@/theme/presets/light'
import { darkPreset } from '@/theme/presets/dark'
import { warmPreset } from '@/theme/presets/warm'

export type ThemePreset = 'light' | 'dark' | 'warm'

const presets: Record<ThemePreset, Record<string, string>> = {
  light: lightPreset,
  dark:  darkPreset,
  warm:  warmPreset,
}

export function useThemePreset() {
  const [theme, setTheme] = useState<ThemePreset>('light')

  const applyPreset = (preset: ThemePreset) => {
    const root = document.documentElement
    const values = presets[preset]
    Object.entries(values).forEach(([key, val]) => root.style.setProperty(key, val))
    root.setAttribute('data-theme', preset)
    setTheme(preset)
    localStorage.setItem('theme', preset)
  }

  const toggle = () => {
    applyPreset(theme === 'light' ? 'dark' : 'light')
  }

  useEffect(() => {
    const saved = localStorage.getItem('theme') as ThemePreset | null
    if (saved && presets[saved]) applyPreset(saved)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return { theme, applyPreset, toggle }
}
