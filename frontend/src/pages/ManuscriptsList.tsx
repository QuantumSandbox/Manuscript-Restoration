import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, MoreVertical, Image, Clock, CheckCircle, XCircle, Loader2, Upload } from 'lucide-react'
import { clsx } from 'clsx'
import { Card, CardContent } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Spinner } from '../components/ui/Spinner'
import { api, Manuscript } from '../services/api'

export function ManuscriptsList() {
  const [manuscripts, setManuscripts] = useState<Manuscript[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  useEffect(() => {
    const fetchManuscripts = async () => {
      try {
        const data = await api.manuscripts.list()
        setManuscripts(data)
      } catch (err) {
        console.error('Failed to fetch manuscripts:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchManuscripts()
  }, [])

  const filtered = manuscripts.filter(m => {
    const matchesSearch = m.title.toLowerCase().includes(search.toLowerCase()) ||
                         m.collection_source.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = !statusFilter || m.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready': return <Badge variant="success"><CheckCircle className="w-3 h-3 mr-1" /> Ready</Badge>
      case 'processing': return <Badge variant="info"><Loader2 className="w-3 h-3 mr-1 animate-spin" /> Processing</Badge>
      case 'uploaded': return <Badge variant="warning"><Clock className="w-3 h-3 mr-1" /> Uploaded</Badge>
      case 'reviewed': return <Badge variant="default"><CheckCircle className="w-3 h-3 mr-1" /> Reviewed</Badge>
      default: return <Badge variant="default">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Manuscripts</h1>
          <p className="text-dark-400 mt-1">Manage your manuscript collection</p>
        </div>
        <Link to="/upload">
          <Button variant="primary"><Upload className="w-4 h-4" /> Upload Manuscript</Button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
          <input
            type="search"
            placeholder="Search manuscripts..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input pl-10"
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="input appearance-none bg-dark-700 w-auto"
        >
          <option value="">All Status</option>
          <option value="uploaded">Uploaded</option>
          <option value="processing">Processing</option>
          <option value="ready">Ready for Review</option>
          <option value="reviewed">Reviewed</option>
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-dark-600 rounded w-3/4 mb-4" />
                <div className="h-3 bg-dark-600 rounded w-1/2 mb-2" />
                <div className="h-3 bg-dark-600 rounded w-1/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Image className="w-16 h-16 mx-auto text-dark-500 mb-4" />
            <h3 className="text-lg font-medium text-white mb-1">No manuscripts found</h3>
            <p className="text-dark-400 mb-4">Try adjusting your search or upload a new manuscript</p>
            <Button variant="primary" asChild>
              <Link to="/upload"><Upload className="w-4 h-4" /> Upload Manuscript</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(ms => (
            <Card key={ms.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <Link to={`/manuscripts/${ms.id}`} className="block">
                <div className="aspect-video bg-dark-900 relative overflow-hidden">
                  {ms.enhanced_image_path ? (
                    <img
                      src={ms.enhanced_image_path}
                      alt={ms.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-dark-500">
                      <Image className="w-12 h-12" />
                    </div>
                  )}
                  <div className="absolute top-2 right-2">{getStatusBadge(ms.status)}</div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-white truncate mb-1">{ms.title}</h3>
                  <p className="text-sm text-dark-400 mb-2">{ms.collection_source}</p>
                  <div className="flex items-center justify-between text-xs text-dark-500">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-primary-500" /> {ms.script}
                    </span>
                    <span className="flex items-center gap-1 text-primary-400">
                      {ms.pending_count > 0 && <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />}
                      {ms.pending_count} pending
                    </span>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}