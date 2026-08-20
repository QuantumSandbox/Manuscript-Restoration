import { useState, useRef, useEffect } from 'react'
import { Search, Maximize2, Minimize2, RotateCcw, Layers, Eye, EyeOff } from 'lucide-react'
import { clsx } from 'clsx'
import { Button } from '../ui'

interface ImageViewerProps {
  src: string
  alt: string
  showHeatmap?: boolean
  onRegionClick?: (x: number, y: number) => void
}

export function ImageViewer({ src, alt, showHeatmap = false, onRegionClick }: ImageViewerProps) {
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  const zoomIn = () => setScale(s => Math.min(s * 1.2, 5))
  const zoomOut = () => setScale(s => Math.max(s / 1.2, 0.25))
  const resetView = () => { setScale(1); setPosition({ x: 0, y: 0 }) }
  const fitToContainer = () => {
    if (!containerRef.current || !imgRef.current) return
    const container = containerRef.current
    const img = imgRef.current
    const scaleX = container.clientWidth / img.naturalWidth
    const scaleY = container.clientHeight / img.naturalHeight
    setScale(Math.min(scaleX, scaleY) * 0.9)
    setPosition({ x: 0, y: 0 })
  }

  useEffect(() => { fitToContainer() }, [src])

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    setScale(s => Math.min(Math.max(s * delta, 0.25), 5))
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return
    setIsDragging(true)
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    setPosition({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y })
  }

  const handleMouseUp = () => setIsDragging(false)

  const handleClick = (e: React.MouseEvent) => {
    if (onRegionClick && imgRef.current) {
      const rect = imgRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / scale - position.x / scale
      const y = (e.clientY - rect.top) / scale - position.y / scale
      onRegionClick(x, y)
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative bg-dark-900 rounded-xl overflow-hidden border border-dark-600"
      style={{ aspectRatio: '4/3' }}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          className="max-w-full max-h-full object-contain"
          draggable={false}
          onClick={handleClick}
        />
        {showHeatmap && (
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-yellow-500/10 to-green-500/20 pointer-events-none" />
        )}
      </div>

      <div className="absolute bottom-3 right-3 flex items-center gap-1 p-2 bg-dark-800/90 backdrop-blur rounded-lg border border-dark-600">
        <Button variant="ghost" size="sm" onClick={zoomOut} aria-label="Zoom out"><Search className="w-4 h-4" /></Button>
        <Button variant="ghost" size="sm" onClick={zoomIn} aria-label="Zoom in"><Maximize2 className="w-4 h-4" /></Button>
        <Button variant="ghost" size="sm" onClick={fitToContainer} aria-label="Fit to screen"><Minimize2 className="w-4 h-4" /></Button>
        <Button variant="ghost" size="sm" onClick={resetView} aria-label="Reset view"><RotateCcw className="w-4 h-4" /></Button>
      </div>

      <div className="absolute top-3 right-3 flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={() => {}} aria-label="Toggle layers">
          <Layers className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" onClick={() => {}} aria-label={showHeatmap ? 'Hide heatmap' : 'Show heatmap'}>
          {showHeatmap ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </Button>
      </div>
    </div>
  )
}

interface ImagePatchProps {
  src: string
  alt: string
}

export function ImagePatch({ src, alt }: ImagePatchProps) {
  return (
    <div className="bg-dark-900 rounded-lg border border-dark-600 p-2 aspect-square relative">
      <img src={src} alt={alt} className="w-full h-full object-contain" />
    </div>
  )
}