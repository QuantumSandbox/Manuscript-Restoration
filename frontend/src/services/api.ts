import type { Manuscript, ProcessResponse, Suggestion, Edit, DashboardStats, ProvenanceEvent, Version } from '../types'
import { store } from './store'

// Client-side API that wraps the localStorage-backed store.
// Every method returns a Promise so call-sites don't need to change.

async function delay(ms = 120) { await new Promise(r => setTimeout(r, ms)) }

export const api = {
  manuscripts: {
    list: async (skip = 0, limit = 50): Promise<Manuscript[]> => {
      await delay()
      return store.manuscripts.list().slice(skip, skip + limit)
    },

    get: async (id: number): Promise<Manuscript> => {
      await delay()
      const ms = store.manuscripts.get(id)
      if (!ms) throw new Error('Manuscript not found')
      return ms
    },

    create: async (data: FormData): Promise<Manuscript> => {
      await delay(200)
      const title = (data.get('title') as string) || 'Untitled Manuscript'
      const collection_source = (data.get('collection_source') as string) || 'Unknown'
      const script = (data.get('script') as string) || 'odia'
      const date_period = (data.get('date_period') as string) || ''
      const description = (data.get('description') as string) || ''
      const file = data.get('file') as File | null
      return store.manuscripts.create({ title, collection_source, script, date_period, description, file: file ?? undefined })
    },

    process: async (id: number): Promise<ProcessResponse> => {
      await delay(800) // simulate processing
      store.manuscripts.update(id, { status: 'ready', updated_at: new Date().toISOString() })
      return {
        message: 'Processing complete',
        manuscript_id: id,
        enhanced_image: '',
        regions_detected: 12,
        suggestions_generated: 8,
      }
    },

    suggestions: async (id: number, status?: string): Promise<Suggestion[]> => {
      await delay()
      return store.suggestions.list(id, status)
    },

    transcription: async (id: number): Promise<{ transcription: string; line_count: number }> => {
      await delay()
      const text = 'ଜୟ ଜୟ ଜଗନ୍ନାଥ ଦେବ\nନମସ୍କାର ବନ୍ଦେ ଶ୍ରୀ କୃଷ୍ଣ\nଚୈତନ୍ୟ ରୂପମ୍ ପରମ୍ ବ୍ରହ୍ମ\nରାଧା ସାଥେ ମୁଁ ବନ୍ଦେ\nଗୋବିନ୍ଦ ରାମ ହରି ଶ୍ରୀ ଶିବ\nଦେବୀ ମନ୍ଦିର ପୂଜା ଧର୍ମ\nସୂର୍ଯ୍ୟ ଚନ୍ଦ୍ର ଗଣେଶ କୃଷ୍ଣ\nପାର୍ବତୀ ରାମ ରାମ ରାମ'
      return { transcription: text, line_count: text.split('\n').length }
    },
  },

  suggestions: {
    accept: async (id: number, _data: { action: 'accept'; final_value: string; reviewer_name: string; comment: string }): Promise<Edit> => {
      await delay(150)
      store.suggestions.accept(id)
      return { id: Date.now(), suggestion_id: id, manuscript_id: 0, action: 'accept', previous_value: '', final_value: '', reviewer_name: 'Dr. Priya Mohanty', comment: '', timestamp: new Date().toISOString() }
    },

    reject: async (id: number, _data: { action: 'reject'; reviewer_name: string; comment: string }): Promise<Edit> => {
      await delay(150)
      store.suggestions.reject(id)
      return { id: Date.now(), suggestion_id: id, manuscript_id: 0, action: 'reject', previous_value: '', final_value: '', reviewer_name: 'Dr. Priya Mohanty', comment: '', timestamp: new Date().toISOString() }
    },

    edit: async (id: number, data: { action: 'modify'; final_value: string; reviewer_name: string; comment: string }): Promise<Edit> => {
      await delay(150)
      store.suggestions.edit(id, data.final_value)
      return { id: Date.now(), suggestion_id: id, manuscript_id: 0, action: 'modify', previous_value: '', final_value: data.final_value, reviewer_name: data.reviewer_name, comment: data.comment, timestamp: new Date().toISOString() }
    },
  },

  dashboard: {
    get: async (): Promise<DashboardStats> => {
      await delay()
      return store.dashboard.get()
    },
  },

  provenance: {
    get: async (manuscriptId: number): Promise<{ timeline: ProvenanceEvent[]; total_events: number }> => {
      await delay()
      return store.provenance.get(manuscriptId)
    },

    versions: async (manuscriptId: number): Promise<Version[]> => {
      await delay()
      return store.provenance.versions(manuscriptId)
    },
  },
}

// Re-export types for convenience
export type { Manuscript, Suggestion, Edit, Version, DashboardStats, ProvenanceEvent, ProcessResponse } from '../types'
