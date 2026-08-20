import { clsx } from 'clsx'
import { Badge, ConfidenceBadge } from '../ui/Badge'

interface TextLineProps {
  lineNumber: number
  text: string
  highlights: { position: number; char: string; confidence: number; suggestions: any[] }[]
  onCharClick: (line: number, position: number, suggestions: any[]) => void
  fontSize?: number
}

export function TextLine({ lineNumber, text, highlights, onCharClick, fontSize = 18 }: TextLineProps) {
  const chars = text.split('')

  return (
    <div className="py-1 px-2 rounded-lg hover:bg-dark-700 transition-colors" style={{ fontSize: `${fontSize}px` }}>
      <span className="text-dark-400 mr-3 font-mono w-8 text-right select-none">{lineNumber + 1}</span>
      <span className="font-odia select-none" style={{ lineHeight: 1.8 }}>
        {chars.map((char, idx) => {
          const highlight = highlights.find(h => h.position === idx)
          if (highlight) {
            const confClass = highlight.confidence >= 0.8 ? 'text-green-400' :
                              highlight.confidence >= 0.5 ? 'text-yellow-400' : 'text-red-400'
            return (
              <span
                key={idx}
                className={clsx(
                  'inline-block px-0.5 rounded cursor-pointer transition-colors',
                  'hover:bg-dark-600',
                  confClass,
                  highlight.confidence < 0.8 && 'underline underline-offset-2 decoration-dotted'
                )}
                onClick={() => onCharClick(lineNumber, idx, highlight.suggestions)}
                title={`Confidence: ${Math.round(highlight.confidence * 100)}%`}
                style={{ fontFamily: 'inherit' }}
              >
                {char}
              </span>
            )
          }
          return <span key={idx} className="text-white" style={{ fontFamily: 'inherit' }}>{char}</span>
        })}
      </span>
    </div>
  )
}

interface TextPanelProps {
  lines: { lineNumber: number; text: string; highlights: any[] }[]
  selectedChar: { line: number; position: number; suggestions: any[] } | null
  onCharClick: (line: number, position: number, suggestions: any[]) => void
  fontSize?: number
}

export function TextPanel({ lines, selectedChar, onCharClick, fontSize = 18 }: TextPanelProps) {
  return (
    <div className="flex-1 overflow-y-auto space-y-1">
      <div className="mb-4 p-3 bg-dark-700/50 rounded-lg border border-dark-600">
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-green-900/30 text-green-400 rounded text-xs">
            <span className="w-2 h-2 rounded-full bg-green-400" /> High confidence (&gt;80%)
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-yellow-900/30 text-yellow-400 rounded text-xs">
            <span className="w-2 h-2 rounded-full bg-yellow-400" /> Medium (50-80%)
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-red-900/30 text-red-400 rounded text-xs">
            <span className="w-2 h-2 rounded-full bg-red-400" /> Low (&lt;50%)
          </span>
        </div>
      </div>

      {lines.map(line => (
        <TextLine
          key={line.lineNumber}
          lineNumber={line.lineNumber}
          text={line.text}
          highlights={line.highlights}
          onCharClick={onCharClick}
          fontSize={fontSize}
        />
      ))}

      {lines.length === 0 && (
        <div className="text-center py-12 text-dark-400">
          <p>No transcription available</p>
          <p className="text-sm mt-1">Process the manuscript to generate text</p>
        </div>
      )}
    </div>
  )
}