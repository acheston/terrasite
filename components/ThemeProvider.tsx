'use client'

import { useEffect } from 'react'

interface ThemeProviderProps {
  settings: {
    fontFamily?: string
    bodyFontSize?: string
    primaryColor?: string
    secondaryColor?: string
    accentColor?: string
    textColor?: string
    bgColor?: string
    lightBg?: string
    borderColor?: string
    navTextColor?: string
  }
}

export default function ThemeProvider({ settings }: ThemeProviderProps) {
  useEffect(() => {
    // Inject CSS variables into the root element
    const root = document.documentElement
    if (settings.primaryColor) root.style.setProperty('--primary-color', settings.primaryColor)
    if (settings.secondaryColor) root.style.setProperty('--secondary-color', settings.secondaryColor)
    if (settings.accentColor) root.style.setProperty('--accent-color', settings.accentColor)
    if (settings.textColor) root.style.setProperty('--text-color', settings.textColor)
    if (settings.bgColor) root.style.setProperty('--bg-color', settings.bgColor)
    if (settings.lightBg) root.style.setProperty('--light-bg', settings.lightBg)
    if (settings.borderColor) root.style.setProperty('--border-color', settings.borderColor)
    if (settings.navTextColor) root.style.setProperty('--nav-text-color', settings.navTextColor)
    if (settings.fontFamily) document.body.style.fontFamily = settings.fontFamily
    if (settings.bodyFontSize) root.style.setProperty('--body-font-size', settings.bodyFontSize)
  }, [settings])

  return null
}
