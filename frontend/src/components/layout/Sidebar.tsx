import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  Database,
  Settings,
  Menu,
  ChevronLeft,
  User,
  LogOut,
  Zap,
} from 'lucide-react'
import { clsx } from 'clsx'

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/manuscripts', label: 'Manuscripts', icon: BookOpen },
  { path: '/corpus', label: 'Corpus', icon: Database },
  { path: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar({ collapsed = false, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const location = useLocation()

  return (
    <aside
      className={clsx(
        'fixed left-0 top-0 z-40 h-screen bg-dark-800 border-r border-dark-600 transition-all duration-300 flex flex-col',
        collapsed ? 'w-16' : 'w-64'
      )}
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-dark-600">
        {!collapsed && (
          <Link to="/" className="flex items-center gap-2" aria-label="Manuscript Restoration Home">
            <Zap className="w-6 h-6 text-primary-500" />
            <span className="font-semibold text-lg text-white">ManuScript</span>
          </Link>
        )}
        <button
          onClick={onToggle}
          className={clsx('p-1.5 rounded-lg text-dark-400 hover:text-white hover:bg-dark-700 transition-colors', collapsed && 'ml-auto')}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
        >
          {collapsed ? <ChevronLeft className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <nav className="flex-1 py-4 px-2 overflow-y-auto" aria-label="Navigation">
        <ul className="space-y-1" role="list">
          {navItems.map(item => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path))
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={clsx(
                    'sidebar-link',
                    isActive && 'sidebar-link-active',
                    collapsed && 'justify-center px-0'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-dark-600">
        {!collapsed ? (
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg bg-dark-700">
            <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center">
              <User className="w-4 h-4 text-primary-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Dr. Priya Mohanty</p>
              <p className="text-xs text-dark-400 truncate">Senior Scholar</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center" title="Dr. Priya Mohanty">
              <User className="w-4 h-4 text-primary-400" />
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}