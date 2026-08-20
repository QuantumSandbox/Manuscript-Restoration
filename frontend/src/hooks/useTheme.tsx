import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Theme = 'dark' | 'light' | 'system'

interface ThemeContextType {
  theme: Theme
  resolved: 'dark' | 'light'
  setTheme: (t: Theme) => void
}

const ThemeContext = createContext<ThemeContextType>({ theme: 'dark', resolved: 'dark', setTheme: () => {} })

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    try { return (localStorage.getItem('theme') as Theme) || 'dark' } catch { return 'dark' }
  })

  const [resolved, setResolved] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const resolve = () => {
      const r = theme === 'system' ? (mq.matches ? 'dark' : 'light') : theme
      setResolved(r)
      document.documentElement.classList.toggle('dark', r === 'dark')
      document.documentElement.classList.toggle('light', r === 'light')
      document.body.classList.toggle('bg-dark-900', r === 'dark')
      document.body.classList.toggle('bg-gray-50', r === 'light')
      document.body.classList.toggle('text-white', r === 'dark')
      document.body.classList.toggle('text-gray-900', r === 'light')
    }
    resolve()
    mq.addEventListener('change', resolve)
    return () => mq.removeEventListener('change', resolve)
  }, [theme])

  const setThemePersist = (t: Theme) => {
    setTheme(t)
    try { localStorage.setItem('theme', t) } catch { /* ignore */ }
  }

  return (
    <ThemeContext.Provider value={{ theme, resolved, setTheme: setThemePersist }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
