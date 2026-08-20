import { clsx } from 'clsx'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'high' | 'medium' | 'low' | 'info' | 'success' | 'warning' | 'danger'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'badge bg-dark-600 text-dark-200',
    high: 'badge-high',
    medium: 'badge-medium',
    low: 'badge-low',
    info: 'badge bg-blue-900/30 text-blue-400 border border-blue-500/30',
    success: 'badge bg-green-900/30 text-green-400 border border-green-500/30',
    warning: 'badge bg-yellow-900/30 text-yellow-400 border border-yellow-500/30',
    danger: 'badge bg-red-900/30 text-red-400 border border-red-500/30',
  }

  return (
    <span className={clsx(variants[variant], className)}>
      {children}
    </span>
  )
}

export function ConfidenceBadge({ confidence }: { confidence: number }) {
  if (confidence >= 0.8) return <Badge variant="high">{Math.round(confidence * 100)}%</Badge>
  if (confidence >= 0.5) return <Badge variant="medium">{Math.round(confidence * 100)}%</Badge>
  return <Badge variant="low">{Math.round(confidence * 100)}%</Badge>
}