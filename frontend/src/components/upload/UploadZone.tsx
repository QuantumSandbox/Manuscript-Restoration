import { useCallback, useRef, useState } from 'react'
import { Upload, FileText, X, Loader2 } from 'lucide-react'
import { clsx } from 'clsx'
import { Button } from '../ui'
import { Input, Textarea } from '../ui/Input'
import { useToast } from '../ui/Toast'

interface UploadZoneProps {
  onUpload: (file: File, metadata: UploadMetadata) => Promise<void>
  acceptedTypes?: string[]
  maxSizeMB?: number
  disabled?: boolean
}

export interface UploadMetadata {
  title: string
  collection_source: string
  script: string
  date_period: string
  description: string
}

export function UploadZone({ onUpload, acceptedTypes = ['.jpg', '.jpeg', '.png', '.tiff', '.bmp'], maxSizeMB = 50, disabled }: UploadZoneProps) {
  const { toast } = useToast()
  const [dragActive, setDragActive] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [metadata, setMetadata] = useState<UploadMetadata>({
    title: '',
    collection_source: 'RRCOM Bhubaneswar',
    script: 'odia',
    date_period: '',
    description: '',
  })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0])
    }
  }, [])

  const handleFileSelect = (selectedFile: File) => {
    const ext = '.' + selectedFile.name.split('.').pop()?.toLowerCase()
    if (!acceptedTypes.includes(ext)) {
      toast({ type: 'error', title: 'Invalid file type', message: `Accepted: ${acceptedTypes.join(', ')}` })
      return
    }

    if (selectedFile.size > maxSizeMB * 1024 * 1024) {
      toast({ type: 'error', title: 'File too large', message: `Maximum size: ${maxSizeMB}MB` })
      return
    }

    setFile(selectedFile)
    if (!metadata.title) {
      setMetadata(prev => ({ ...prev, title: selectedFile.name.replace(/\.[^/.]+$/, '') }))
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0])
    }
  }

  const removeFile = () => {
    setFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) {
      toast({ type: 'error', title: 'No file selected', message: 'Please select a manuscript image to upload' })
      return
    }

    setUploading(true)
    setProgress(0)

    // Simulate progress
    const progressTimer = setInterval(() => {
      setProgress(prev => Math.min(prev + 15, 90))
    }, 200)

    try {
      await onUpload(file, metadata)
      setProgress(100)
      toast({ type: 'success', title: 'Upload successful', message: 'Manuscript uploaded. Ready to process.' })
      setFile(null)
      setMetadata(prev => ({ ...prev, title: '', description: '', date_period: '' }))
      if (fileInputRef.current) fileInputRef.current.value = ''
    } catch (err) {
      toast({ type: 'error', title: 'Upload failed', message: err instanceof Error ? err.message : 'Unknown error' })
    } finally {
      clearInterval(progressTimer)
      setUploading(false)
      setProgress(0)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div
        className={clsx(
          'relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all duration-200',
          dragActive
            ? 'border-primary-500 bg-primary-500/5'
            : file
            ? 'border-green-500 bg-green-500/5'
            : 'border-dark-500 hover:border-primary-500'
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={acceptedTypes.join(',')}
          onChange={handleFileInputChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={disabled || uploading}
          aria-label="Choose manuscript image"
        />

        {file ? (
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3 p-4 bg-dark-700 rounded-xl w-full max-w-md">
              <FileText className="w-10 h-10 text-primary-500 flex-shrink-0" />
              <div className="flex-1 text-left min-w-0">
                <p className="font-medium text-white truncate">{file.name}</p>
                <p className="text-sm text-dark-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button
                type="button"
                onClick={removeFile}
                className="p-1 text-dark-400 hover:text-red-400 transition-colors"
                aria-label="Remove file"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <Button type="submit" variant="primary" loading={uploading} disabled={!metadata.title}>
              {uploading ? 'Uploading...' : 'Upload Manuscript'}
            </Button>
          </div>
        ) : (
          <>
            <Upload className="w-12 h-12 mx-auto text-dark-400" />
            <p className="mt-4 text-lg text-white">Drag & drop manuscript image here</p>
            <p className="mt-1 text-dark-400">or click to browse</p>
            <p className="mt-4 text-sm text-dark-500">
              Supports: {acceptedTypes.join(', ')} &bull; Max {maxSizeMB}MB
            </p>
          </>
        )}

        {uploading && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="w-10 h-10 mx-auto animate-spin text-primary-500 mb-3" />
              <p className="text-white font-medium">Uploading... {progress}%</p>
              <div className="mt-4 w-48 mx-auto">
                <div className="confidence-bar">
                  <div className="confidence-fill-high" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {file && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Manuscript Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Title"
              value={metadata.title}
              onChange={e => setMetadata(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter manuscript title"
              required
            />
            <select
              value={metadata.collection_source}
              onChange={e => setMetadata(prev => ({ ...prev, collection_source: e.target.value }))}
              className="input appearance-none bg-dark-700"
            >
              <option value="RRCOM Bhubaneswar">RRCOM Bhubaneswar</option>
              <option value="Odisha State Museum">Odisha State Museum</option>
              <option value="NAMAMI">National Mission for Manuscripts (NAMAMI)</option>
              <option value="Other">Other</option>
            </select>
            <select
              value={metadata.script}
              onChange={e => setMetadata(prev => ({ ...prev, script: e.target.value }))}
              className="input appearance-none bg-dark-700"
            >
              <option value="odia">Odia</option>
              <option value="devanagari">Devanagari</option>
              <option value="other">Other</option>
            </select>
            <Input
              label="Date / Period"
              value={metadata.date_period}
              onChange={e => setMetadata(prev => ({ ...prev, date_period: e.target.value }))}
              placeholder="e.g., 18th century, ~1750 CE"
            />
          </div>
          <Textarea
            label="Description / Notes"
            value={metadata.description}
            onChange={e => setMetadata(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Additional context, condition notes, etc."
            rows={3}
          />
        </div>
      )}
    </form>
  )
}
