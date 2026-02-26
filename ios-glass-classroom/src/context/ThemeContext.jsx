// ThemeProvider.jsx
import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within a ThemeProvider')
  return context
}

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return true // по умолчанию тёмная
  })

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
    // включаем класс для Tailwind
    document.documentElement.classList.toggle('dark', isDark)
    // оставляем поддержку твоих переменных .light-theme
    document.documentElement.classList.toggle('light-theme', !isDark)
  }, [isDark])

  const toggleTheme = () => setIsDark(prev => !prev)

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
