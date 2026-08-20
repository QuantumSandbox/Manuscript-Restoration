import { useState } from 'react'
import { Check, X, Edit, ExternalLink, Brain, Image, BookOpen } from 'lucide-react'
import { clsx } from 'clsx'
import { Button } from '../ui'
import { Badge, ConfidenceBadge } from '../ui/Badge'

interface SuggestionCardProps {
  suggestion: {
    id: number
    original_char: string
    candidate_text: string
    confidence: number
    source: string
    corpus_reference: string
    image_patch_path?: string
    status: string
  }
  onAccept: (id: number) => void
  onReject: (id: number) => void
  onEdit: (id: number, value: string) => void
}

const sourceIcons = {
  language_model: Brain,
  visual_similarity: Image,
  corpus_match: BookOpen,
}

export function SuggestionCard({ suggestion, onAccept, onReject, onEdit }: SuggestionCardProps) {
  const [editing, setEditing] = useState(false)
  const [editValue, setEditValue] = useState(suggestion.candidate_text)
  const SourceIcon = sourceIcons[suggestion.source as keyof typeof sourceIcons] || Brain

  const confClass = suggestion.confidence >= 0.8 ? 'confidence-fill-high' :
                    suggestion.confidence >= 0.5 ? 'confidence-fill-medium' : 'confidence-fill-low'

  return (
    <div className={clsx(
      'card p-4 transition-all',
      suggestion.status === 'accepted' && 'border-green-500/50 bg-green-900/10',
      suggestion.status === 'rejected' && 'border-red-500/50 bg-red-900/10 opacity-60',
      suggestion.status === 'modified' && 'border-blue-500/50 bg-blue-900/10'
    )}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-dark-700 flex items-center justify-center text-2xl font-odia text-white">
          {suggestion.candidate_text}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-odia text-2xl font-medium text-white">{suggestion.candidate_text}</span>
            <ConfidenceBadge confidence={suggestion.confidence} />
            <Badge variant="info" className="flex items-center gap-1">
              <SourceIcon className="w-3 h-3" />
              {suggestion.source.replace('_', ' ')}
            </Badge>
            {suggestion.status !== 'pending' && (
              <Badge variant={suggestion.status === 'accepted' ? 'success' : suggestion.status === 'rejected' ? 'danger' : 'info'}>
                {suggestion.status}
              </Badge>
            )}
          </div>

          <div className="confidence-bar mb-3">
            <div className={`${confClass}`} style={{ width: `${suggestion.confidence * 100}%` }} />
          </div>

          {suggestion.corpus_reference && (
            <div className="mb-3 p-3 bg-dark-700 rounded-lg border border-dark-600 text-sm text-dark-300">
              <span className="flex items-center gap-1 text-primary-400 mb-1">
                <BookOpen className="w-3 h-3" />
                Corpus Reference:
              </span>
              <p>{suggestion.corpus_reference}</p>
            </div>
          )}

          {suggestion.image_patch_path && (
            <div className="mb-3">
              <img src={suggestion.image_patch_path} alt="Character patch" className="w-20 h-20 object-contain bg-dark-700 rounded border border-dark-600" />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {suggestion.status === 'pending' && !editing && (
            <>
              <Button variant="success" size="sm" className="w-full" onClick={() => onAccept(suggestion.id)}>
                <Check className="w-4 h-4" /> Accept
              </Button>
              <Button variant="danger" size="sm" className="w-full" onClick={() => onReject(suggestion.id)}>
                <X className="w-4 h-4" /> Reject
              </Button>
              <Button variant="outline" size="sm" className="w-full" onClick={() => setEditing(true)}>
                <Edit className="w-4 h-4" /> Edit
              </Button>
            </>
          )}

          {editing && (
            <div className="flex flex-col gap-2 w-full">
              <input
                type="text"
                value={editValue}
                onChange={e => setEditValue(e.target.value)}
                className="input text-center font-odia text-xl"
                maxLength={1}
                autoFocus
              />
              <div className="flex gap-2">
                <Button variant="primary" size="sm" className="flex-1" onClick={() => { onEdit(suggestion.id, editValue); setEditing(false) }}>
                  Save
                </Button>
                <Button variant="ghost" size="sm" className="flex-1" onClick={() => { setEditValue(suggestion.candidate_text); setEditing(false) }}>
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {suggestion.status !== 'pending' && (
            <Badge variant="default" className="text-center">
              {suggestion.status.charAt(0).toUpperCase() + suggestion.status.slice(1)}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}