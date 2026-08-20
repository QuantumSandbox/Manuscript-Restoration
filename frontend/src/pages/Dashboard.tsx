import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, FileText, Clock, CheckCircle, XCircle, AlertTriangle, ArrowRight, Upload, TrendingUp } from 'lucide-react'
import { clsx } from 'clsx'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Spinner } from '../components/ui/Spinner'
import { api, DashboardStats, Manuscript } from '../services/api'

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await api.dashboard.get()
        setStats(data)
      } catch (err) {
        console.error('Failed to fetch dashboard:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const statCards = [
    { label: 'Total Manuscripts', value: stats?.total_manuscripts ?? 0, icon: FileText, color: 'text-blue-400', bg: 'bg-blue-900/20' },
    { label: 'Pending Review', value: stats?.pending_suggestions ?? 0, icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-900/20' },
    { label: 'Accepted', value: stats?.accepted_suggestions ?? 0, icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-900/20' },
    { label: 'Rejected', value: stats?.rejected_suggestions ?? 0, icon: XCircle, color: 'text-red-400', bg: 'bg-red-900/20' },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-dark-400 mt-1">Overview of your manuscript restoration projects</p>
        </div>
        <Link to="/upload">
          <Button variant="primary"><Upload className="w-4 h-4" /> New Manuscript</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <Card key={stat.label} className="animate-slide-up" style={{ animationDelay: `${i * 50}ms` }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-dark-400 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className={clsx('p-3 rounded-xl', stat.bg)}>
                  <stat.icon className={clsx('w-6 h-6', stat.color)} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-dark-600">
              {stats?.recent_activity.slice(0, 5).map((activity: any, i: number) => (
                <div key={activity.id} className="p-4 hover:bg-dark-700/50 transition-colors flex items-center gap-4">
                  <div className={clsx(
                    'p-2 rounded-lg',
                    activity.action === 'accept' && 'bg-green-900/30 text-green-400',
                    activity.action === 'reject' && 'bg-red-900/30 text-red-400',
                    activity.action === 'modify' && 'bg-blue-900/30 text-blue-400',
                  )}>
                    {activity.action === 'accept' && <CheckCircle className="w-5 h-5" />}
                    {activity.action === 'reject' && <XCircle className="w-5 h-5" />}
                    {activity.action === 'modify' && <AlertTriangle className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {activity.action.charAt(0).toUpperCase() + activity.action.slice(1)} 
                      {activity.final_value ? `"${activity.final_value}"` : ''}
                    </p>
                    <p className="text-xs text-dark-400">
                      {activity.reviewer_name} &bull; {new Date(activity.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
              {(!stats?.recent_activity.length) && (
                <div className="p-8 text-center text-dark-400">No recent activity</div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Needs Review</h2>
            <Link to="/manuscripts" className="text-sm text-primary-400 hover:text-primary-300 flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-dark-600">
              {stats?.manuscripts_needing_review.slice(0, 5).map((ms: Manuscript, i: number) => (
                <Link key={ms.id} to={`/manuscripts/${ms.id}`} className="block p-4 hover:bg-dark-700/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-white">{ms.title}</p>
                      <p className="text-sm text-dark-400">{ms.collection_source} &bull; {ms.script}</p>
                    </div>
                    <Badge variant="warning">{ms.pending_count} pending</Badge>
                  </div>
                </Link>
              ))}
              {(!stats?.manuscripts_needing_review?.length) && (
                <div className="p-8 text-center text-dark-400">
                  <TrendingUp className="w-8 h-8 mx-auto mb-2 text-dark-500" />
                  <p>All caught up! No manuscripts need review.</p>
                  <Button variant="primary" className="mt-4" asChild>
                    <Link to="/upload"><Upload className="w-4 h-4" /> Upload Manuscript</Link>
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}