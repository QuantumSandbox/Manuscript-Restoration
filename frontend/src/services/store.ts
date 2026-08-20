import type { Manuscript, Suggestion, Edit, DashboardStats, ProvenanceEvent, Version } from '../types'

// ── Seed data ───────────────────────────────────────────────────────────────

const SEED_MANUSCRIPTS: Manuscript[] = [
  {
    id: 1,
    title: 'Gita Govinda - Jayadeva',
    collection_source: 'RRCOM Bhubaneswar',
    script: 'odia',
    date_period: '13th century CE',
    description: 'Palm-leaf manuscript of Gita Govinda by poet Jayadeva, containing lyrical poems depicting the love of Radha and Krishna.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-11-15T09:30:00Z',
    updated_at: '2025-12-01T14:22:00Z',
    suggestion_count: 24,
    pending_count: 8,
  },
  {
    id: 2,
    title: 'Jagannath Temple Inscriptions',
    collection_source: 'Odisha State Museum',
    script: 'odia',
    date_period: '15th-16th century CE',
    description: 'Collection of copper plate inscriptions from the Jagannath Temple, Puri. Records royal patronage and temple rituals.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'reviewed',
    created_at: '2025-10-20T11:00:00Z',
    updated_at: '2025-12-05T16:45:00Z',
    suggestion_count: 18,
    pending_count: 0,
  },
  {
    id: 3,
    title: 'Sahaj Panji - folk tales',
    collection_source: 'NAMAMI',
    script: 'odia',
    date_period: '17th century CE',
    description: 'A collection of Odia folk tales and legends written in early modern Odia script on birch bark.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'uploaded',
    created_at: '2026-01-10T08:15:00Z',
    updated_at: '2026-01-10T08:15:00Z',
    suggestion_count: 0,
    pending_count: 0,
  },
  {
    id: 4,
    title: 'Charyapada manuscripts',
    collection_source: 'RRCOM Bhubaneswar',
    script: 'odia',
    date_period: '10th-12th century CE',
    description: 'Buddhist Tantric poems in proto-Odia (Old Odia). Among the earliest known Odia literary texts.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-09-05T10:00:00Z',
    updated_at: '2025-11-20T12:30:00Z',
    suggestion_count: 31,
    pending_count: 12,
  },
  {
    id: 5,
    title: 'Mahabharata - Aranya Parva',
    collection_source: 'Odisha State Museum',
    script: 'odia',
    date_period: '18th century CE',
    description: 'The Forest Book of Mahabharata transcribed in Odia script. Includes detailed marginal annotations.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2026-02-01T14:00:00Z',
    updated_at: '2026-02-15T09:10:00Z',
    suggestion_count: 42,
    pending_count: 15,
  },
  {
    id: 6,
    title: 'Bhagavata Purana - Skanda X',
    collection_source: 'NAMAMI',
    script: 'odia',
    date_period: '16th century CE',
    description: 'Tenth Canto of the Bhagavata Purana, describing the life of Lord Krishna. Richly illustrated with miniature paintings.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'processing',
    created_at: '2026-03-12T16:30:00Z',
    updated_at: '2026-03-12T16:30:00Z',
    suggestion_count: 0,
    pending_count: 0,
  },
  {
    id: 7,
    title: 'Ramayana - Yuddha Kanda',
    collection_source: 'RRCOM Bhubaneswar',
    script: 'odia',
    date_period: '14th century CE',
    description: 'The Battle Book of the Ramayana in classical Odia verse. Contains unique regional narrative variations.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-08-22T07:45:00Z',
    updated_at: '2025-12-10T11:00:00Z',
    suggestion_count: 19,
    pending_count: 3,
  },
  // Hindi (Devanagari) manuscripts
  {
    id: 8,
    title: 'Brahma Samhita',
    collection_source: 'Bhandarkar Oriental Research Institute',
    script: 'devanagari',
    date_period: '15th century CE',
    description: 'Sanskrit-Hindi theological text on Lord Krishna, written in Grantha-Devanagari mixed script. Contains elaborate cosmological descriptions.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-11-30T13:00:00Z',
    updated_at: '2025-12-18T08:45:00Z',
    suggestion_count: 36,
    pending_count: 9,
  },
  {
    id: 9,
    title: 'Tulsidas - Ramcharitamanas',
    collection_source: 'Nazarad Singh Trust Library',
    script: 'devanagari',
    date_period: '17th century CE',
    description: 'Hand-copied manuscript of Tulsidas\'s Ramcharitamanas. Shows typical wear patterns of used palm-leaf binding.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-10-12T15:30:00Z',
    updated_at: '2025-12-08T17:20:00Z',
    suggestion_count: 28,
    pending_count: 14,
  },
  {
    id: 10,
    title: 'Medieval Hindi Poetry - Panchali',
    collection_source: 'Rajasthan State Archives',
    script: 'devanagari',
    date_period: '16th century CE',
    description: 'Collection of folk poems in early Hindi (Madhya Dvina) script. Contains references to Rajput genealogies.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-12-01T10:00:00Z',
    updated_at: '2025-12-15T12:30:00Z',
    suggestion_count: 45,
    pending_count: 11,
  },
  // Sanskrit manuscripts (various scripts)
  {
    id: 11,
    title: 'Charaka Samhita',
    collection_source: 'Asiatic Society, Kolkata',
    script: 'devanagari',
    date_period: '12th century CE',
    description: 'Classical Ayurvedic text in Sanskrit. Palm-leaf manuscript with traditional Grantha-influenced Devanagari script.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-09-18T09:20:00Z',
    updated_at: '2025-11-30T14:10:00Z',
    suggestion_count: 52,
    pending_count: 18,
  },
  {
    id: 12,
    title: 'Kalidasa - Abhijnanasakuntalam',
    collection_source: 'Bhandarkar Oriental Research Institute',
    script: 'devanagari',
    date_period: '14th century CE',
    description: 'Sanskrit drama on palm leaves. Noted for its delicate calligraphy and marginalia by later commentators.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'reviewed',
    created_at: '2025-08-05T11:00:00Z',
    updated_at: '2025-12-20T09:30:00Z',
    suggestion_count: 39,
    pending_count: 0,
  },
  // Tamil manuscripts
  {
    id: 13,
    title: 'Tirukkural - Tiruvalluvar',
    collection_source: 'Centre for Heritage Studies, Chennai',
    script: 'tamil',
    date_period: '16th century CE',
    description: 'Palm-leaf manuscript of the Tamil ethical treatise. Contains 1330 couplets on virtue, wealth, and love.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-11-08T14:20:00Z',
    updated_at: '2025-12-12T16:40:00Z',
    suggestion_count: 47,
    pending_count: 13,
  },
  {
    id: 14,
    title: 'Tirumandaiyal - Shaiva Saint Verses',
    collection_source: 'Tamil University Library',
    script: 'tamil',
    date_period: '13th century CE',
    description: 'Medieval Tamil Shaivite poetry on palm leaves. Features distinctive Dravidian script characteristics with ornamental initial letters.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-10-15T10:30:00Z',
    updated_at: '2025-12-03T11:15:00Z',
    suggestion_count: 26,
    pending_count: 7,
  },
  {
    id: 15,
    title: 'Silappadikaram',
    collection_source: 'Government Oriental Manuscripts Library',
    script: 'tamil',
    date_period: '15th century CE',
    description: 'Epic Tamil literary work by Ilango Adigal. This palm-leaf copy shows significant fading on outer folios.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'processing',
    created_at: '2026-01-20T12:00:00Z',
    updated_at: '2026-01-20T12:00:00Z',
    suggestion_count: 0,
    pending_count: 0,
  },
  // Telugu manuscripts
  {
    id: 16,
    title: 'Manuchitrathulu - Telugu Translation',
    collection_source: 'Sri Venkateswara University',
    script: 'telugu',
    date_period: '17th century CE',
    description: 'Telugu adaptation of the Sanskrit treatise on statecraft and war. Written on palm leaves with characteristic Telugu letterforms.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-12-05T09:00:00Z',
    updated_at: '2025-12-22T14:30:00Z',
    suggestion_count: 33,
    pending_count: 21,
  },
  {
    id: 17,
    title: 'Vemana Satakam',
    collection_source: 'Andhra Pradesh State Archives',
    script: 'telugu',
    date_period: '16th century CE',
    description: 'Philosophical poems by the mystic poet Vemana. The manuscript shows water damage on bottom margins.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-11-25T16:00:00Z',
    updated_at: '2025-12-08T10:15:00Z',
    suggestion_count: 29,
    pending_count: 8,
  },
  // Malayalam manuscripts
  {
    id: 18,
    title: 'Mahabharata - Malayalam Version',
    collection_source: 'Kerala State Archives',
    script: 'malayalam',
    date_period: '15th century CE',
    description: 'Regional Malayalam retelling of the Mahabharata epic. Features rounded Grantha-Tamil influenced letterforms.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-09-30T11:45:00Z',
    updated_at: '2025-12-14T13:00:00Z',
    suggestion_count: 41,
    pending_count: 16,
  },
  {
    id: 19,
    title: 'Ramayana - Kamparamayanam',
    collection_source: 'University of Calicut',
    script: 'malayalam',
    date_period: '14th century CE',
    description: 'Classic Malayalam retelling of the Ramayana by poet Kambaramayanam. Notable for its poetic meters and complex compound characters.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-10-20T08:00:00Z',
    updated_at: '2025-12-10T15:30:00Z',
    suggestion_count: 35,
    pending_count: 12,
  },
  // Kannada manuscripts
  {
    id: 20,
    title: 'Karnataka Vikrama Caritra',
    collection_source: 'Mythic Society, Bangalore',
    script: 'kannada',
    date_period: '16th century CE',
    description: 'Folk tale collection in Kannada. The manuscript exhibits typical Kannada palm-leaf format with perforated edges.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-11-05T13:30:00Z',
    updated_at: '2025-12-18T16:00:00Z',
    suggestion_count: 27,
    pending_count: 10,
  },
  {
    id: 21,
    title: 'Vachana Sahitya - Basava',
    collection_source: 'Central Institute of Indian Languages',
    script: 'kannada',
    date_period: '12th century CE',
    description: 'Vachanas (prose poems) by the Virasaiva movement founders. Written in early Kannada script with distinctive Lingayata theological themes.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-09-14T10:00:00Z',
    updated_at: '2025-11-28T12:45:00Z',
    suggestion_count: 43,
    pending_count: 17,
  },
  {
    id: 22,
    title: 'Jain Agamas - Tattvartha Sutra',
    collection_source: 'Nirguna Mandir, Shravanabelagola',
    script: 'kannada',
    date_period: '14th century CE',
    description: 'Jain philosophical treatise. Palm-leaf manuscript with traditional Kannada Grantha hybrid script. Heavy wear on edges.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-12-03T07:30:00Z',
    updated_at: '2025-12-19T09:20:00Z',
    suggestion_count: 38,
    pending_count: 6,
  },
  // Bengali manuscripts
  {
    id: 23,
    title: 'Charyapada - Bengali Recension',
    collection_source: 'Bangiya Sahitya Parishat',
    script: 'bengali',
    date_period: '14th century CE',
    description: 'Early Bengali version of the Buddhist Charyagiti verses. Shows transitional script between ancient and modern Bengali forms.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-11-12T14:00:00Z',
    updated_at: '2025-12-15T11:30:00Z',
    suggestion_count: 30,
    pending_count: 9,
  },
  {
    id: 24,
    title: 'Mangal Kavyas - Kumardevir Badh Kavya',
    collection_source: 'Asiatic Society, Kolkata',
    script: 'bengali',
    date_period: '16th century CE',
    description: 'Medieval Bengali epic poetry. Palm-leaf with characteristic Bengali script flourishes. Water-stained corners.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-10-18T11:30:00Z',
    updated_at: '2025-12-09T14:00:00Z',
    suggestion_count: 34,
    pending_count: 14,
  },
  // Marathi manuscripts
  {
    id: 25,
    title: 'Sant Tukaram Abhangas',
    collection_source: 'Maharashtra Sahitya Parishad',
    script: 'devanagari',
    date_period: '17th century CE',
    description: 'Marathi devotional poetry by Sant Tukaram. Written in Modi script variant of Devanagari with unique ligatures.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-11-28T12:00:00Z',
    updated_at: '2025-12-20T08:30:00Z',
    suggestion_count: 42,
    pending_count: 18,
  },
  // Grantha manuscripts (Tamil Grantha script)
  {
    id: 26,
    title: 'Siddha Kunjikollata - Grantha',
    collection_source: 'Tamil Nadu State Archives',
    script: 'tamil_grantha',
    date_period: '15th century CE',
    description: 'Sanskrit-Tamil hybrid text using the Grantha script for Sanskrit portions. Highly valuable for script evolution studies.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-10-08T09:45:00Z',
    updated_at: '2025-12-06T13:20:00Z',
    suggestion_count: 37,
    pending_count: 11,
  },
  {
    id: 27,
    title: 'Shaiva Agamas - Tamil',
    collection_source: 'French Institute, Pondicherry',
    script: 'tamil_grantha',
    date_period: '13th century CE',
    description: 'Tantric Shaivite scriptures combining Tamil and Grantha scripts. The manuscript has delicate calligraphy requiring careful enhancement.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-11-30T10:30:00Z',
    updated_at: '2025-12-17T15:45:00Z',
    suggestion_count: 44,
    pending_count: 19,
  },
  // Assamese manuscript
  {
    id: 28,
    title: 'Ahom Buranjis - Chronicles',
    collection_source: 'Asam State Archives',
    script: 'assamese',
    date_period: '17th century CE',
    description: 'Court chronicles of the Ahom dynasty in early Assamese. Written on bark with distinctive script characteristics.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-12-08T14:30:00Z',
    updated_at: '2025-12-21T10:00:00Z',
    suggestion_count: 22,
    pending_count: 15,
  },
  // Gujarati manuscript
  {
    id: 29,
    title: 'Jain Prakrit Mahavarta',
    collection_source: 'Baroda State Archives',
    script: 'gujarati',
    date_period: '15th century CE',
    description: 'Jain religious text in Ardhamagadhi Prakrit with Gujarati adaptation. Notable for transitional script features between medieval and modern Gujarati.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-11-17T08:30:00Z',
    updated_at: '2025-12-12T17:15:00Z',
    suggestion_count: 25,
    pending_count: 10,
  },
  // Oriya/Pali hybrid
  {
    id: 30,
    title: 'Buddhist Pali Texts in Odia Script',
    collection_source: 'NAMAMI',
    script: 'pali_odia',
    date_period: '14th century CE',
    description: 'Pali Buddhist scriptures written in Odia script adaptations. Represents the spread of Pali canon to Eastern India.',
    original_image_path: '',
    enhanced_image_path: '',
    status: 'ready',
    created_at: '2025-10-25T15:30:00Z',
    updated_at: '2025-12-13T09:45:00Z',
    suggestion_count: 20,
    pending_count: 5,
  },
]

const SEED_SUGGESTIONS: Suggestion[] = [
  { id: 1, manuscript_id: 1, line_number: 2, character_position: 5, original_char: 'ବ', candidate_text: 'ବ', confidence: 0.92, source: 'language_model', corpus_reference: 'Gita Govinda - verse 1.2', image_patch_path: '', status: 'accepted', created_at: '2025-12-01T14:22:00Z' },
  { id: 2, manuscript_id: 1, line_number: 3, character_position: 12, original_char: 'ନ', candidate_text: 'ଣ', confidence: 0.78, source: 'corpus_match', corpus_reference: 'Temple Inscriptions corpus', image_patch_path: '', status: 'pending', created_at: '2025-12-01T14:22:00Z' },
  { id: 3, manuscript_id: 1, line_number: 5, character_position: 3, original_char: 'ର', candidate_text: 'ର୍ଷ', confidence: 0.65, source: 'language_model', corpus_reference: '', image_patch_path: '', status: 'pending', created_at: '2025-12-01T14:22:00Z' },
  { id: 4, manuscript_id: 1, line_number: 7, character_position: 0, original_char: 'ଜ', candidate_text: 'ଯ', confidence: 0.88, source: 'visual_similarity', corpus_reference: '', image_patch_path: '', status: 'accepted', created_at: '2025-12-01T14:22:00Z' },
  { id: 5, manuscript_id: 1, line_number: 8, character_position: 8, original_char: 'ମ', candidate_text: 'ମା', confidence: 0.41, source: 'language_model', corpus_reference: 'Bhagavata Purana reference', image_patch_path: '', status: 'rejected', created_at: '2025-12-01T14:22:00Z' },
  { id: 6, manuscript_id: 4, line_number: 1, character_position: 2, original_char: 'ଧ', candidate_text: 'ଧ୍ୟ', confidence: 0.73, source: 'corpus_match', corpus_reference: 'Charyapada - song 15', image_patch_path: '', status: 'pending', created_at: '2025-11-20T12:30:00Z' },
  { id: 7, manuscript_id: 4, line_number: 4, character_position: 6, original_char: 'ପ', candidate_text: 'ଫ', confidence: 0.56, source: 'language_model', corpus_reference: '', image_patch_path: '', status: 'pending', created_at: '2025-11-20T12:30:00Z' },
  { id: 8, manuscript_id: 5, line_number: 3, character_position: 1, original_char: 'କ', candidate_text: 'ଖ', confidence: 0.45, source: 'visual_similarity', corpus_reference: '', image_patch_path: '', status: 'pending', created_at: '2026-02-15T09:10:00Z' },
  { id: 9, manuscript_id: 5, line_number: 6, character_position: 10, original_char: 'ସ', candidate_text: 'ଶ', confidence: 0.82, source: 'corpus_match', corpus_reference: 'Mahabharata parallel', image_patch_path: '', status: 'pending', created_at: '2026-02-15T09:10:00Z' },
  { id: 10, manuscript_id: 5, line_number: 9, character_position: 4, original_char: 'ତ', candidate_text: 'ତ୍ଵ', confidence: 0.37, source: 'language_model', corpus_reference: '', image_patch_path: '', status: 'rejected', created_at: '2026-02-15T09:10:00Z' },
  { id: 11, manuscript_id: 7, line_number: 2, character_position: 7, original_char: 'ଲ', candidate_text: 'ଳ', confidence: 0.91, source: 'corpus_match', corpus_reference: 'Ramayana - Ayodhya Kanda parallel', image_patch_path: '', status: 'accepted', created_at: '2025-12-10T11:00:00Z' },
]

const SEED_EDITS: Edit[] = [
  { id: 1, suggestion_id: 1, manuscript_id: 1, action: 'accept', previous_value: 'ବ', final_value: 'ବ', reviewer_name: 'Dr. Priya Mohanty', comment: 'Confirmed from parallel manuscript', timestamp: '2025-12-01T14:30:00Z' },
  { id: 2, suggestion_id: 4, manuscript_id: 1, action: 'accept', previous_value: 'ଜ', final_value: 'ଯ', reviewer_name: 'Dr. Priya Mohanty', comment: '', timestamp: '2025-12-02T09:15:00Z' },
  { id: 3, suggestion_id: 5, manuscript_id: 1, action: 'reject', previous_value: 'ମ', final_value: '', reviewer_name: 'Dr. Priya Mohanty', comment: 'Confidence too low, context unclear', timestamp: '2025-12-02T09:20:00Z' },
  { id: 4, suggestion_id: null, manuscript_id: 1, action: 'manual_edit', previous_value: 'ଓ', final_value: 'ଓଡ଼ିଆ', reviewer_name: 'Dr. Priya Mohanty', comment: 'Corrected compound character', timestamp: '2025-12-03T11:00:00Z' },
  { id: 5, suggestion_id: 11, manuscript_id: 7, action: 'accept', previous_value: 'ଲ', final_value: 'ଳ', reviewer_name: 'Dr. Priya Mohanty', comment: 'Verified with regional variant', timestamp: '2025-12-10T11:15:00Z' },
]

const SEED_PROVENANCE: ProvenanceEvent[] = [
  { type: 'upload', title: 'Manuscript uploaded', description: 'Original scan uploaded to the platform', timestamp: '2025-11-15T09:30:00Z', actor: 'Dr. Priya Mohanty', details: 'File: gita_govinda_folio_12.tiff (45.2 MB)' },
  { type: 'version', title: 'Enhancement v1', description: 'Image enhancement pipeline applied', timestamp: '2025-11-20T10:00:00Z', actor: 'System', details: 'CLAHE + denoising applied. Resolution: 4800x3200' },
  { type: 'edit', title: 'AI suggestions generated', description: 'OCR analysis produced 24 character suggestions', timestamp: '2025-12-01T14:22:00Z', actor: 'AI Engine v2.1', details: 'Language model + visual similarity + corpus matching', action: 'modify' },
  { type: 'edit', title: 'Scholar review started', description: 'Dr. Priya Mohanty began reviewing suggestions', timestamp: '2025-12-01T14:30:00Z', actor: 'Dr. Priya Mohanty', details: 'Accepted 1, Rejected 1 so far', action: 'accept' },
]

const SEED_VERSIONS: Version[] = [
  { id: 1, manuscript_id: 1, version_number: 1, transcription_snapshot: 'ଜୟ ଜୟ ଜଗନ୍ନାଥ ଦେବ\nନମସ୍କାର ବନ୍ଦେ ଶ୍ରୀ କୃଷ୍ଣ\nଚୈତନ୍ୟ ରୂପମ୍ ପରମ୍ ବ୍ରହ୍ମ\nରାଧା ସାଥେ ମୁଁ ବନ୍ଦେ', image_path: '', created_by: 'System', created_at: '2025-12-01T14:22:00Z' },
  { id: 2, manuscript_id: 1, version_number: 2, transcription_snapshot: 'ଜୟ ଜୟ ଜଗନ୍ନାଥ ଦେବ\nନମସ୍କାର ବନ୍ଦେ ଶ୍ରୀ କୃଷ୍ଣ\nଚୈତନ୍ୟ ରୂପମ୍ ପରମ୍ ବ୍ରହ୍ମ\nରାଧା ସାଥେ ମୁଁ ବନ୍ଦେ', image_path: '', created_by: 'Dr. Priya Mohanty', created_at: '2025-12-03T11:00:00Z' },
]

// ── Helpers ─────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'manuscript_restore_store'

interface StoreData {
  manuscripts: Manuscript[]
  suggestions: Suggestion[]
  edits: Edit[]
  nextManuscriptId: number
  nextSuggestionId: number
  nextEditId: number
}

function loadStore(): StoreData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  // Initialise with seed data
  const initial: StoreData = {
    manuscripts: SEED_MANUSCRIPTS,
    suggestions: SEED_SUGGESTIONS,
    edits: SEED_EDITS,
    nextManuscriptId: 100,
    nextSuggestionId: 100,
    nextEditId: 100,
  }
  saveStore(initial)
  return initial
}

function saveStore(data: StoreData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function getStore(): StoreData {
  return loadStore()
}

function updateStore(fn: (draft: StoreData) => void) {
  const data = loadStore()
  fn(data)
  saveStore(data)
}

// ── Public API (mirrors the old api.* surface) ──────────────────────────────

export const store = {
  manuscripts: {
    list(): Manuscript[] {
      return getStore().manuscripts
    },

    get(id: number): Manuscript | undefined {
      return getStore().manuscripts.find(m => m.id === id)
    },

    create(data: { title: string; collection_source: string; script: string; date_period: string; description: string; file?: File }): Manuscript {
      let manuscript: Manuscript = {} as Manuscript
      updateStore(draft => {
        manuscript = {
          id: draft.nextManuscriptId++,
          title: data.title,
          collection_source: data.collection_source,
          script: data.script,
          date_period: data.date_period,
          description: data.description,
          original_image_path: data.file ? URL.createObjectURL(data.file) : '',
          enhanced_image_path: '',
          status: 'uploaded',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          suggestion_count: 0,
          pending_count: 0,
        }
        draft.manuscripts.unshift(manuscript)
      })
      return manuscript
    },

    update(id: number, patch: Partial<Manuscript>) {
      updateStore(draft => {
        const ms = draft.manuscripts.find(m => m.id === id)
        if (ms) Object.assign(ms, patch, { updated_at: new Date().toISOString() })
      })
    },

    remove(id: number) {
      updateStore(draft => {
        draft.manuscripts = draft.manuscripts.filter(m => m.id !== id)
      })
    },
  },

  suggestions: {
    list(manuscriptId?: number, status?: string): Suggestion[] {
      let items = getStore().suggestions
      if (manuscriptId != null) items = items.filter(s => s.manuscript_id === manuscriptId)
      if (status) items = items.filter(s => s.status === status)
      return items
    },

    accept(id: number) {
      updateStore(draft => {
        const s = draft.suggestions.find(x => x.id === id)
        if (s) {
          s.status = 'accepted'
          const ms = draft.manuscripts.find(m => m.id === s.manuscript_id)
          if (ms) { ms.pending_count = Math.max(0, ms.pending_count - 1); ms.updated_at = new Date().toISOString() }
        }
      })
    },

    reject(id: number) {
      updateStore(draft => {
        const s = draft.suggestions.find(x => x.id === id)
        if (s) {
          s.status = 'rejected'
          const ms = draft.manuscripts.find(m => m.id === s.manuscript_id)
          if (ms) { ms.pending_count = Math.max(0, ms.pending_count - 1); ms.updated_at = new Date().toISOString() }
        }
      })
    },

    edit(id: number, newValue: string) {
      updateStore(draft => {
        const s = draft.suggestions.find(x => x.id === id)
        if (s) {
          s.status = 'modified'
          s.candidate_text = newValue
          const ms = draft.manuscripts.find(m => m.id === s.manuscript_id)
          if (ms) { ms.pending_count = Math.max(0, ms.pending_count - 1); ms.updated_at = new Date().toISOString() }
        }
      })
    },
  },

  dashboard: {
    get(): DashboardStats {
      const data = getStore()
      const allSuggestions = data.suggestions
      return {
        total_manuscripts: data.manuscripts.length,
        pending_suggestions: allSuggestions.filter(s => s.status === 'pending').length,
        accepted_suggestions: allSuggestions.filter(s => s.status === 'accepted').length,
        rejected_suggestions: allSuggestions.filter(s => s.status === 'rejected').length,
        recent_activity: [...data.edits].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 10),
        manuscripts_needing_review: data.manuscripts.filter(m => m.pending_count > 0),
      }
    },
  },

  provenance: {
    get(_manuscriptId: number): { timeline: ProvenanceEvent[]; total_events: number } {
      return { timeline: SEED_PROVENANCE, total_events: SEED_PROVENANCE.length }
    },

    versions(_manuscriptId: number): Version[] {
      return SEED_VERSIONS
    },
  },

  /** Reset store to seed data (for dev/debug) */
  reset() {
    localStorage.removeItem(STORAGE_KEY)
  },
}
