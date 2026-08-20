import { Search, Bell, Moon, Sun, HelpCircle, ChevronDown } from 'lucide-react'
import { clsx } from 'clsx'
import { useTheme } from '../../hooks/useTheme'

interface HeaderProps {
  onMenuClick: () => void
  title?: string
  breadcrumbs?: { label: string; path?: string }[]
  actions?: React.ReactNode
}

export function Header({ onMenuClick, title, breadcrumbs = [], actions }: HeaderProps) {
  const { resolved, setTheme, theme } = useTheme()

  return (
    <header className="sticky top-0 z-30 h-16 bg-dark-900/80 backdrop-blur-md border-b border-dark-600 flex items-center justify-between px-4 sm:px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-dark-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors"
          aria-label="Open menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.path || i} className="flex items-center gap-2">
                {i > 0 && <ChevronDown className="w-4 h-4 text-dark-400" />}
                {crumb.path ? (
                  <a href={crumb.path} className="text-dark-400 hover:text-white transition-colors">
                    {crumb.label}
                  </a>
                ) : (
                  <span className="text-white font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {title && !breadcrumbs.length && (
          <h1 className="text-lg font-semibold text-white hidden sm:block">{title}</h1>
        )}
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
          <input
            type="search"
            placeholder="Search manuscripts, corpus..."
            className="input pl-10 pr-4 w-64 bg-dark-700/50 placeholder:text-dark-400"
            aria-label="Search"
          />
        </div>

        <button className="p-2 text-dark-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors" aria-label="Notifications">
          <Bell className="w-5 h-5" />
        </button>

        <button
          className="p-2 text-dark-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors"
          aria-label="Toggle theme"
          onClick={() => setTheme(resolved === 'dark' ? 'light' : 'dark')}
          title={`Switch to ${resolved === 'dark' ? 'light' : 'dark'} mode`}
        >
          {resolved === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button className="p-2 text-dark-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors" aria-label="Help">
          <HelpCircle className="w-5 h-5" />
        </button>

        {actions && <div className="flex items-center gap-2 ml-2">{actions}</div>}
      </div>
    </header>
  )
}
