import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, RotateCcw, Download, Copy, Check, X, Edit, Layers, Eye, EyeOff, Loader2, AlertTriangle } from 'lucide-react'
import { clsx } from 'clsx'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge, ConfidenceBadge } from '../components/ui/Badge'
import { Modal, ConfirmDialog } from '../components/ui/Modal'
import { Spinner, SpinnerOverlay } from '../components/ui/Spinner'
import { ImageViewer, ImagePatch } from '../components/manuscript/ImageViewer'
import { TextPanel } from '../components/manuscript/TextPanel'
import { SuggestionCard } from '../components/manuscript/SuggestionCard'
import { api, Manuscript, Suggestion, ProcessResponse } from '../services/api'
import { useToast } from '../components/ui/Toast'

type ViewMode = 'original' | 'enhanced' | 'comparison' | 'transcription'

export function ManuscriptReview() {
  const { id } = useParams<{ id: string }>()
  const manuscriptId = parseInt(id || '0')
  const { toast } = useToast()

  const [manuscript, setManuscript] = useState<Manuscript | null>(null)
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [viewMode, setViewMode] = useState<ViewMode>('enhanced')
  const [showHeatmap, setShowHeatmap] = useState(false)
  const [selectedChar, setSelectedChar] = useState<{ line: number; position: number; suggestions: any[] } | null>(null)
  const [showSuggestionDetail, setShowSuggestionDetail] = useState(false)
  const [transcriptionLines, setTranscriptionLines] = useState<{ lineNumber: number; text: string; highlights: any[] }[]>([])
  const [confirmAction, setConfirmAction] = useState<{ type: 'process' | 'accept' | 'reject' | 'delete'; id?: number } | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ms, sug, trans] = await Promise.all([
          api.manuscripts.get(manuscriptId),
          api.manuscripts.suggestions(manuscriptId),
          api.manuscripts.transcription(manuscriptId),
        ])
        setManuscript(ms)
        setSuggestions(sug)
        setTranscriptionLines(parseTranscription(trans.transcription, sug))
      } catch (err) {
        toast({ type: 'error', title: 'Failed to load manuscript', message: err instanceof Error ? err.message : 'Unknown error' })
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [manuscriptId])

  const parseTranscription = (text: string, suggestions: Suggestion[]) => {
    const lines = text.split('\n')
    return lines.map((line, lineIdx) => {
      const lineSuggestions = suggestions.filter(s => s.line_number === lineIdx)
      const highlights = lineSuggestions.map(s => ({
        position: s.character_position,
        char: s.original_char,
        confidence: s.confidence,
        suggestions: s,
      }))
      return { lineNumber: lineIdx, text: line, highlights }
    })
  }

  const handleProcess = async () => {
    setProcessing(true)
    try {
      await api.manuscripts.process(manuscriptId)
      toast({ type: 'success', title: 'Processing complete', message: 'Manuscript has been enhanced and analyzed' })
      const [ms, sug, trans] = await Promise.all([
        api.manuscripts.get(manuscriptId),
        api.manuscripts.suggestions(manuscriptId),
        api.manuscripts.transcription(manuscriptId),
      ])
      setManuscript(ms)
      setSuggestions(sug)
      setTranscriptionLines(parseTranscription(trans.transcription, sug))
    } catch (err) {
      toast({ type: 'error', title: 'Processing failed', message: err instanceof Error ? err.message : 'Unknown error' })
    } finally {
      setProcessing(false)
    }
  }

  const handleAccept = async (suggestionId: number) => {
    try {
      await api.suggestions.accept(suggestionId, { action: 'accept', final_value: '', reviewer_name: 'Scholar', comment: '' })
      toast({ type: 'success', title: 'Accepted', message: 'Suggestion accepted' })
      setSuggestions(prev => prev.map(s => s.id === suggestionId ? { ...s, status: 'accepted' } : s))
      setSelectedChar(null)
    } catch (err) {
      toast({ type: 'error', title: 'Failed to accept', message: err instanceof Error ? err.message : 'Unknown error' })
    }
  }

  const handleReject = async (suggestionId: number) => {
    try {
      await api.suggestions.reject(suggestionId, { action: 'reject', reviewer_name: 'Scholar', comment: '' })
      toast({ type: 'success', title: 'Rejected', message: 'Suggestion rejected' })
      setSuggestions(prev => prev.map(s => s.id === suggestionId ? { ...s, status: 'rejected' } : s))
      setSelectedChar(null)
    } catch (err) {
      toast({ type: 'error', title: 'Failed to reject', message: err instanceof Error ? err.message : 'Unknown error' })
    }
  }

  const handleEdit = async (suggestionId: number, value: string) => {
    try {
      await api.suggestions.edit(suggestionId, { action: 'modify', final_value: value, reviewer_name: 'Scholar', comment: '' })
      toast({ type: 'success', title: 'Updated', message: 'Suggestion updated' })
      setSuggestions(prev => prev.map(s => s.id === suggestionId ? { ...s, status: 'modified', candidate_text: value } : s))
      setSelectedChar(null)
    } catch (err) {
      toast({ type: 'error', title: 'Failed to update', message: err instanceof Error ? err.message : 'Unknown error' })
    }
  }

  const handleCharClick = (line: number, position: number, suggestions: any[]) => {
    setSelectedChar({ line, position, suggestions })
    setShowSuggestionDetail(true)
  }

  const pendingCount = suggestions.filter(s => s.status === 'pending').length

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <SpinnerOverlay />
      </div>
    )
  }

  if (!manuscript) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <AlertTriangle className="w-16 h-16 mx-auto text-red-400 mb-4" />
          <h2 className="text-xl font-semibold text-white mb-2">Manuscript not found</h2>
          <Button variant="primary" asChild className="mt-4">
            <Link to="/manuscripts"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Manuscripts</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  const imageSrc = viewMode === 'original' ? manuscript.original_image_path : manuscript.enhanced_image_path
  const imageAlt = `${manuscript.title} - ${viewMode}`

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-4">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/manuscripts"><ArrowLeft className="w-4 h-4" /> Back</Link>
          </Button>
          <div>
            <h1 className="text-xl font-bold text-white">{manuscript.title}</h1>
            <p className="text-dark-400 text-sm">{manuscript.collection_source} &bull; {manuscript.script}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {manuscript.status !== 'ready' && manuscript.status !== 'reviewed' && (
            <Button variant="primary" loading={processing} onClick={handleProcess} disabled={processing}>
              <RotateCcw className="w-4 h-4" /> Process
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={() => {}}>
            <Download className="w-4 h-4" /> Export
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-[55%] flex flex-col min-w-0">
          <div className="flex items-center justify-between border-b border-dark-600 px-4 py-2">
            <div className="flex gap-1 bg-dark-700 rounded-lg p-1">
              {(['original', 'enhanced', 'comparison', 'transcription'] as ViewMode[]).map(mode => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={clsx(
                    'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                    viewMode === mode
                      ? 'bg-primary-500 text-white'
                      : 'text-dark-300 hover:text-white hover:bg-dark-600'
                  )}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-sm text-dark-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showHeatmap}
                  onChange={e => setShowHeatmap(e.target.checked)}
                  className="w-4 h-4 accent-primary-500 rounded border-dark-500"
                />
                Confidence Heatmap
              </label>
            </div>
          </div>

          <div className="flex-1 relative min-h-0">
            {viewMode === 'transcription' ? (
              <div className="h-full overflow-y-auto p-4 font-odia text-lg leading-loose text-white">
                {transcriptionLines.map(line => (
                  <div key={line.lineNumber} className="py-1">
                    <span className="text-dark-400 mr-3 font-mono w-8 text-right inline-block">{line.lineNumber + 1}</span>
                    {line.text.split('').map((char, idx) => {
                      const highlight = line.highlights.find(h => h.position === idx)
                      if (highlight) {
                        const confClass = highlight.confidence >= 0.8 ? 'text-green-400' :
                                          highlight.confidence >= 0.5 ? 'text-yellow-400' : 'text-red-400'
                        return (
                          <span
                            key={idx}
                            className={clsx('cursor-pointer px-0.5 rounded transition-colors', confClass, highlight.confidence < 0.8 && 'underline underline-offset-2 decoration-dotted')}
                            onClick={() => handleCharClick(line.lineNumber, idx, [highlight.suggestions])}
                          >
                            {char}
                          </span>
                        )
                      }
                      return <span key={idx}>{char}</span>
                    })}
                  </div>
                ))}
              </div>
            ) : (
              <ImageViewer
                src={imageSrc || ''}
                alt={imageAlt}
                showHeatmap={showHeatmap}
                onRegionClick={() => {}}
              />
            )}

            {selectedChar && (
              <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:bottom-auto md:top-4 md:w-80">
                <Card className="animate-slide-up">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-white">Suggestion Details</h3>
                      <button onClick={() => { setSelectedChar(null); setShowSuggestionDetail(false) }} className="text-dark-400 hover:text-white">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-16 rounded-lg bg-dark-700 flex items-center justify-center text-3xl font-odia text-white">
                        {selectedChar.suggestions[0]?.candidate_text || selectedChar.suggestions[0]?.text}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-dark-400">Line {selectedChar.line + 1}, Position {selectedChar.position + 1}</p>
                        <ConfidenceBadge confidence={selectedChar.suggestions[0]?.confidence || 0} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      {selectedChar.suggestions.map((sug, i) => (
                        <div key={i} className="p-3 bg-dark-700 rounded-lg border border-dark-600">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-odia text-xl font-medium text-white">{sug.candidate_text || sug.text}</span>
                            <ConfidenceBadge confidence={sug.confidence} />
                          </div>
                          <div className="confidence-bar mb-2">
                            <div className={clsx(
                              'confidence-fill',
                              sug.confidence >= 0.8 ? 'confidence-fill-high' :
                              sug.confidence >= 0.5 ? 'confidence-fill-medium' : 'confidence-fill-low'
                            )} style={{ width: `${sug.confidence * 100}%` }} />
                          </div>
                          <div className="flex items-center gap-2 text-xs text-dark-400">
                            <Badge variant="info" className="flex items-center gap-1">
                              {sug.source === 'language_model' && <span className="w-3 h-3" />}
                              {sug.source || 'AI prediction'}
                            </Badge>
                            {sug.corpus_reference && (
                              <span className="flex items-center gap-1 text-primary-400">
                                <span className="w-3 h-3" /> Corpus match
                              </span>
                            )}
                          </div>
                          {sug.corpus_reference && (
                            <p className="mt-2 text-sm text-dark-300">{sug.corpus_reference}</p>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-dark-600">
                      <Button variant="success" size="sm" className="flex-1" onClick={() => handleAccept(selectedChar.suggestions[0]?.id)}>
                        <Check className="w-4 h-4 mr-1" /> Accept
                      </Button>
                      <Button variant="danger" size="sm" className="flex-1" onClick={() => handleReject(selectedChar.suggestions[0]?.id)}>
                        <X className="w-4 h-4 mr-1" /> Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>

        <div className="w-[45%] flex flex-col min-w-0 border-l border-dark-600">
          <div className="p-4 border-b border-dark-600">
            <h2 className="font-semibold text-white">AI Suggestions ({pendingCount} pending)</h2>
          </div>

          <div className="flex-1 overflow-y-auto">
            {suggestions.length === 0 ? (
              <div className="p-8 text-center text-dark-400">
                <Loader2 className="w-12 h-12 mx-auto text-primary-500 mb-3 animate-spin" />
                <p>Process the manuscript to generate suggestions</p>
              </div>
            ) : (
              <div className="p-4 space-y-3">
                {suggestions
                  .filter(s => s.status === 'pending')
                  .map(sug => (
                    <SuggestionCard
                      key={sug.id}
                      suggestion={{
                        id: sug.id,
                        original_char: sug.original_char,
                        candidate_text: sug.candidate_text,
                        confidence: sug.confidence,
                        source: sug.source,
                        corpus_reference: sug.corpus_reference,
                        image_patch_path: sug.image_patch_path || '',
                        status: sug.status,
                      }}
                      onAccept={handleAccept}
                      onReject={handleReject}
                      onEdit={handleEdit}
                    />
                  ))}
                {suggestions.filter(s => s.status !== 'pending').length > 0 && (
                  <details className="group">
                    <summary className="flex items-center justify-between p-3 bg-dark-700/50 rounded-lg cursor-pointer text-dark-400">
                      <span>Processed Suggestions ({suggestions.filter(s => s.status !== 'pending').length})</span>
                      <span className="text-primary-400">▼</span>
                    </summary>
                    <div className="p-3 space-y-2">
                      {suggestions.filter(s => s.status !== 'pending').map(sug => (
                        <SuggestionCard
                          key={sug.id}
                          suggestion={{
                            id: sug.id,
                            original_char: sug.original_char,
                            candidate_text: sug.candidate_text,
                            confidence: sug.confidence,
                            source: sug.source,
                            corpus_reference: sug.corpus_reference,
                            image_patch_path: sug.image_patch_path || '',
                            status: sug.status,
                          }}
                          onAccept={handleAccept}
                          onReject={handleReject}
                          onEdit={handleEdit}
                        />
                      ))}
                    </div>
                  </details>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={!!confirmAction}
        onClose={() => setConfirmAction(null)}
        onConfirm={() => {
          if (confirmAction?.type === 'process') handleProcess()
          setConfirmAction(null)
        }}
        title={confirmAction?.type === 'process' ? 'Process Manuscript' : 'Confirm Action'}
        message={confirmAction?.type === 'process'
          ? 'This will run the enhancement pipeline and AI analysis. Continue?'
          : 'Are you sure?'}
        confirmText={confirmAction?.type === 'process' ? 'Process' : 'Confirm'}
      />
    </div>
  )
}