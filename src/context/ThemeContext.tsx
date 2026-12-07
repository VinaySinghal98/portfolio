"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { THEMES, ThemeConfig, ThemeId } from "@/lib/themes"

interface ThemeContextValue {
  theme: ThemeConfig
  setTheme: (id: ThemeId) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: THEMES[0],
  setTheme: () => {},
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>("doomsday")

  // Load saved theme from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("vs-portfolio-theme") as ThemeId | null
    if (saved && THEMES.find((t) => t.id === saved)) {
      setThemeId(saved)
    }
  }, [])

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0]

  // Apply CSS vars + bg whenever theme changes
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty("--accent-color", theme.accent)
    root.style.setProperty("--accent-hover", theme.accentHover)
    document.body.style.backgroundColor = theme.bg
    document.body.style.setProperty("--bg", theme.bg)
    localStorage.setItem("vs-portfolio-theme", themeId)
  }, [theme, themeId])

  return (
    <ThemeContext.Provider value={{ theme, setTheme: setThemeId }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
