import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, User, Database, Download, FileText, ChevronDown, ChevronRight, RotateCcw, Shield } from 'lucide-react'
import { clsx } from 'clsx'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { Spinner } from '../components/ui/Spinner'
import { api, ProvenanceEvent, Version } from '../services/api'
import { useToast } from '../components/ui/Toast'

export function ProvenanceHistory() {
  const { id } = useParams<{ id: string }>()
  const manuscriptId = parseInt(id || '0')
  const { toast } = useToast()

  const [timeline, setTimeline] = useState<ProvenanceEvent[]>([])
  const [versions, setVersions] = useState<Version[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prov, vers] = await Promise.all([
          api.provenance.get(manuscriptId),
          api.provenance.versions(manuscriptId),
        ])
        setTimeline(prov.timeline)
        setVersions(vers)
      } catch (err) {
        toast({ type: 'error', title: 'Failed to load provenance', message: err instanceof Error ? err.message : 'Unknown error' })
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [manuscriptId])

  const toggleExpand = (id: string) => {
    setExpandedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const getEventIcon = (type: string, action?: string) => {
    if (type === 'upload') return <Database className="w-5 h-5 text-blue-400" />
    if (type === 'version') return <FileText className="w-5 h-5 text-green-400" />
    if (action === 'accept') return <Shield className="w-5 h-5 text-green-400" />
    if (action === 'reject') return <Shield className="w-5 h-5 text-red-400" />
    if (action === 'modify') return <RotateCcw className="w-5 h-5 text-yellow-400" />
    return <Clock className="w-5 h-5 text-primary-400" />
  }

  const getEventColor = (type: string, action?: string) => {
    if (type === 'upload') return 'text-blue-400 bg-blue-900/20 border-blue-500/20'
    if (type === 'version') return 'text-green-400 bg-green-900/20 border-green-500/20'
    if (action === 'accept') return 'text-green-400 bg-green-900/20 border-green-500/20'
    if (action === 'reject') return 'text-red-400 bg-red-900/20 border-red-500/20'
    if (action === 'modify') return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/20'
    return 'text-primary-400 bg-primary-900/20 border-primary-500/20'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to={`/manuscripts/${manuscriptId}`}><ArrowLeft className="w-4 h-4" /> Back</Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-white">Provenance & Version History</h1>
          <p className="text-dark-400 mt-1">Complete audit trail of all changes and decisions</p>
        </div>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" size="sm"><Download className="w-4 h-4" /> Export JSON</Button>
          <Button variant="outline" size="sm"><FileText className="w-4 h-4" /> Export TEI-XML</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-white">Timeline ({timeline.length} events)</h2>
        </CardHeader>
        <CardContent className="p-0">
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-dark-600" />
            {timeline.map((event, idx) => {
              const eventId = `${event.type}-${idx}`
              const isExpanded = expandedIds.has(eventId)
              return (
                <div key={eventId} className="relative pl-14 pb-8 last:pb-0">
                  <div className="absolute left-0 top-1 w-12 h-12 rounded-full border-2 flex items-center justify-center bg-dark-800"
                    style={{ borderColor: getEventColor(event.type, event.action).split(' ')[2]?.replace('border-', '') || 'border-primary-500/20' }}>
                    <div className={clsx('w-2.5 h-2.5 rounded-full', getEventColor(event.type, event.action).split(' ')[0])} />
                  </div>

                  <div className="bg-dark-700/50 rounded-xl border border-dark-600 p-4 ml-2">
                    <div className="flex items-start gap-4">
                      <div className={clsx('p-2 rounded-lg flex-shrink-0', getEventColor(event.type, event.action))}>
                        {getEventIcon(event.type, event.action)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className="font-semibold text-white">{event.title}</h3>
                          <Badge variant="default" className={clsx('text-xs', getEventColor(event.type, event.action).split(' ')[0].replace('text-', 'bg-').replace('/20', '/30') + ' ' + getEventColor(event.type, event.action).split(' ')[0].replace('text-', 'text-'))}>
                            {event.type}
                          </Badge>
                        </div>
                        <p className="text-dark-300 mt-1">{event.description}</p>
                        <p className="text-sm text-dark-400 mt-1">
                          <User className="w-3 h-3 inline mr-1" /> {event.actor} &bull; {new Date(event.timestamp).toLocaleString()}
                        </p>
                        {event.details && (
                          <p className="text-sm text-dark-500 mt-2 font-mono bg-dark-800 p-2 rounded">{event.details}</p>
                        )}

                        {isExpanded && (
                          <div className="mt-4 pt-4 border-t border-dark-600 animate-fade-in">
                            <p className="text-sm text-dark-400">Event ID: {eventId}</p>
                            <p className="text-sm text-dark-400 mt-1">Type: {event.type} {event.action ? `(${event.action})` : ''}</p>
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => toggleExpand(eventId)}
                        className="p-1 text-dark-400 hover:text-white transition-colors"
                        aria-label={isExpanded ? 'Collapse' : 'Expand'}
                      >
                        {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {versions.length > 0 && (
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-white">Version Snapshots ({versions.length})</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {versions.map(v => (
                <div key={v.id} className="p-4 bg-dark-700/50 rounded-lg border border-dark-600 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary-500/10 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary-400">v{v.version_number}</span>
                    </div>
                    <div>
                      <p className="font-medium text-white">Version {v.version_number}</p>
                      <p className="text-sm text-dark-400">{v.transcription_snapshot.length} characters &bull; by {v.created_by}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-dark-400">
                    <span>{new Date(v.created_at).toLocaleString()}</span>
                    <Button variant="ghost" size="sm" className="h-8 px-3">View</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}