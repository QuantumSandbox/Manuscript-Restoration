import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Upload, CheckCircle, FileText } from 'lucide-react'
import { clsx } from 'clsx'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { UploadZone } from '../components/upload/UploadZone'
import { useToast } from '../components/ui/Toast'
import { api, Manuscript } from '../services/api'

export function UploadManuscript() {
  const { toast } = useToast()
  const navigate = useNavigate()
  const [recentUploads, setRecentUploads] = useState<Manuscript[]>([])

  const handleUpload = async (file: File, metadata: any) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('title', metadata.title)
    formData.append('collection_source', metadata.collection_source)
    formData.append('script', metadata.script)
    formData.append('date_period', metadata.date_period)
    formData.append('description', metadata.description)

    const manuscript = await api.manuscripts.create(formData)
    toast({ type: 'success', title: 'Upload successful!', message: `${manuscript.title} has been uploaded` })
    setRecentUploads(prev => [manuscript, ...prev.slice(0, 4)])
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/manuscripts"><ArrowLeft className="w-4 h-4" /> Back</Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-white">Upload Manuscript</h1>
          <p className="text-dark-400 mt-1">Add a new manuscript to the restoration platform</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Upload className="w-6 h-6 text-primary-500" />
            <h2 className="text-lg font-semibold text-white">Manuscript Image & Details</h2>
          </div>
        </CardHeader>
        <CardContent>
          <UploadZone onUpload={handleUpload} />
        </CardContent>
      </Card>

      {recentUploads.length > 0 && (
        <Card>
          <CardHeader className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Recent Uploads</h2>
            <Link to="/manuscripts" className="text-sm text-primary-400 hover:text-primary-300">View all</Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-dark-600">
              {recentUploads.map(ms => (
                <Link key={ms.id} to={`/manuscripts/${ms.id}`} className="block p-4 hover:bg-dark-700/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-12 rounded-lg bg-dark-700 flex items-center justify-center overflow-hidden">
                        {ms.enhanced_image_path ? (
                          <img src={ms.enhanced_image_path} alt={ms.title} className="w-full h-full object-cover" />
                        ) : (
                          <FileText className="w-6 h-6 text-dark-400" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-white">{ms.title}</p>
                        <p className="text-sm text-dark-400">{ms.collection_source} &bull; {ms.script}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={ms.status === 'ready' ? 'success' : ms.status === 'processing' ? 'info' : 'warning'}>
                        {ms.status}
                      </Badge>
                      <span className="text-dark-400 text-sm">{new Date(ms.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-white">Guidelines</h2>
        </CardHeader>
        <CardContent className="space-y-3 text-dark-300">
          <div className="flex items-start gap-3 p-3 bg-dark-700/50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white">High-resolution scans</p>
              <p className="text-sm text-dark-400">Upload images at 300 DPI or higher for best OCR results</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-dark-700/50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white">Good lighting</p>
              <p className="text-sm text-dark-400">Even illumination without harsh shadows or glare</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-dark-700/50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white">Straight orientation</p>
              <p className="text-sm text-dark-400">Deskewed images improve line segmentation accuracy</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-dark-700/50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-white">Include metadata</p>
              <p className="text-sm text-dark-400">Add title, collection, script, and date for better organization</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
