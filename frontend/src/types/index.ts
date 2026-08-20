export interface Manuscript {
  id: number
  title: string
  collection_source: string
  script: string
  date_period: string
  description: string
  original_image_path: string
  enhanced_image_path: string
  status: string
  created_at: string
  updated_at: string
  suggestion_count: number
  pending_count: number
}

export interface Suggestion {
  id: number
  manuscript_id: number
  line_number: number
  character_position: number
  original_char: string
  candidate_text: string
  confidence: number
  source: string
  corpus_reference: string
  image_patch_path: string
  status: string
  created_at: string
}

export interface Edit {
  id: number
  suggestion_id: number | null
  manuscript_id: number
  action: 'accept' | 'reject' | 'modify' | 'manual_edit'
  previous_value: string
  final_value: string
  reviewer_name: string
  comment: string
  timestamp: string
}

export interface Version {
  id: number
  manuscript_id: number
  version_number: number
  transcription_snapshot: string
  image_path: string
  created_by: string
  created_at: string
}

export interface DashboardStats {
  total_manuscripts: number
  pending_suggestions: number
  accepted_suggestions: number
  rejected_suggestions: number
  recent_activity: Edit[]
  manuscripts_needing_review: Manuscript[]
}

export interface ProvenanceEvent {
  type: 'upload' | 'version' | 'edit'
  title: string
  description: string
  timestamp: string
  actor: string
  details: string
  action?: string
}

export interface ProcessResponse {
  message: string
  manuscript_id: number
  enhanced_image: string
  regions_detected: number
  suggestions_generated: number
}