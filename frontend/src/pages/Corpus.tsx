import { useState } from 'react'
import { Search, BookOpen, Filter, Download, Plus } from 'lucide-react'
import { clsx } from 'clsx'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { useToast } from '../components/ui/Toast'

interface CorpusEntry {
  word: string
  meaning: string
  source: string
  frequency: number
}

const initialCorpus: CorpusEntry[] = [
  // ── Deity names & honorifics ────────────────────────────────────────────
  { word: 'ଶ୍ରୀ', meaning: 'Honorific prefix, commonly used before deity names', source: 'Odia Reference Corpus', frequency: 1247 },
  { word: 'ଜଗନ୍ନାଥ', meaning: 'Lord of the Universe (Jagannath deity name)', source: 'Temple Inscriptions', frequency: 2156 },
  { word: 'ଗୋବିନ୍ଦ', meaning: 'Another name for Krishna/Vishnu', source: 'Bhagavata Purana', frequency: 1534 },
  { word: 'କୃଷ୍ଣ', meaning: 'Lord Krishna', source: 'Mahabharata', frequency: 3421 },
  { word: 'ରାମ', meaning: 'Lord Rama', source: 'Ramayana', frequency: 2876 },
  { word: 'ହରି', meaning: 'Lord Vishnu', source: 'Vishnu Sahasranama', frequency: 1987 },
  { word: 'ଶିବ', meaning: 'Lord Shiva', source: 'Shiva Purana', frequency: 2234 },
  { word: 'ପାର୍ବତୀ', meaning: 'Goddess Parvati', source: 'Devi Bhagavata', frequency: 1123 },
  { word: 'ଗଣେଶ', meaning: 'Lord Ganesha', source: 'Ganesha Purana', frequency: 987 },
  { word: 'ସୂର୍ଯ୍ୟ', meaning: 'Sun deity', source: 'Surya Siddhanta', frequency: 756 },
  { word: 'ଚନ୍ଦ୍ର', meaning: 'Moon deity', source: 'Chandra Siddhanta', frequency: 654 },
  { word: 'ଦେବୀ', meaning: 'Goddess (generic)', source: 'Devi Mahatmya', frequency: 1432 },
  { word: 'ଲକ୍ଷ୍ମୀ', meaning: 'Goddess of Wealth', source: 'Lakshmi Purana', frequency: 1345 },
  { word: 'ସରସ୍ଵତୀ', meaning: 'Goddess of Knowledge', source: 'Saraswati Vandana', frequency: 678 },
  { word: 'ବ୍ରହ୍ମା', meaning: 'Lord Brahma, the Creator', source: 'Brahma Purana', frequency: 890 },

  // ── Gita Govinda ────────────────────────────────────────────────────────
  { word: 'ବନ୍ଦେ', meaning: 'I bow to / I praise', source: 'Gita Govinda', frequency: 892 },
  { word: 'ରାଧା', meaning: 'Radha, beloved of Krishna', source: 'Gita Govinda', frequency: 1102 },
  { word: 'ଚୈତନ୍ୟ', meaning: 'Consciousness / awareness', source: 'Gita Govinda', frequency: 345 },
  { word: 'ପ୍ରେମ', meaning: 'Divine love', source: 'Gita Govinda', frequency: 765 },
  { word: 'ମାଧବ', meaning: 'Another name for Krishna', source: 'Gita Govinda', frequency: 543 },
  { word: 'ସୁନ୍ଦର', meaning: 'Beautiful / handsome', source: 'Gita Govinda', frequency: 923 },
  { word: 'ନୃତ୍ୟ', meaning: 'Dance (referring to Raas Leela)', source: 'Gita Govinda', frequency: 412 },
  { word: 'ବେଣୁ', meaning: 'Flute of Krishna', source: 'Gita Govinda', frequency: 287 },

  // ── Charyapada (proto-Odia Buddhist poems) ──────────────────────────────
  { word: 'ଧରା', meaning: 'Earth / ground', source: 'Charyapada', frequency: 456 },
  { word: 'ମନ', meaning: 'Mind / heart', source: 'Charyapada', frequency: 1876 },
  { word: 'ଶୂନ୍ୟ', meaning: 'Emptiness / void (Buddhist concept)', source: 'Charyapada', frequency: 321 },
  { word: 'ବୁଦ୍ଧ', meaning: 'Buddha / the enlightened one', source: 'Charyapada', frequency: 1567 },
  { word: 'ଧ୍ୟାନ', meaning: 'Meditation / contemplation', source: 'Charyapada', frequency: 678 },
  { word: 'କରୁଣା', meaning: 'Compassion', source: 'Charyapada', frequency: 543 },
  { word: 'ମୁକ୍ତି', meaning: 'Liberation / freedom from cycle', source: 'Charyapada', frequency: 890 },
  { word: 'ପ୍ରଜ୍ଞା', meaning: 'Wisdom / insight', source: 'Charyapada', frequency: 234 },

  // ── Temple architecture & inscriptions ───────────────────────────────────
  { word: 'ମନ୍ଦିର', meaning: 'Temple', source: 'Temple Architecture Texts', frequency: 876 },
  { word: 'ପୂଜା', meaning: 'Worship / ritual', source: 'Agama Texts', frequency: 1654 },
  { word: 'ଯଜ୍ଞ', meaning: 'Sacred fire ritual / sacrifice', source: 'Temple Inscriptions', frequency: 432 },
  { word: 'ପ୍ରାସାଦ', meaning: 'Palace / temple structure', source: 'Temple Architecture Texts', frequency: 567 },
  { word: 'ଗର୍ଭଗୃହ', meaning: 'Sanctum sanctorum (innermost chamber)', source: 'Temple Architecture Texts', frequency: 345 },
  { word: 'ଶିଖର', meaning: 'Pinnacle / tower of temple', source: 'Temple Architecture Texts', frequency: 234 },
  { word: 'ନାଟଶାଳା', meaning: 'Dance hall in temple complex', source: 'Temple Inscriptions', frequency: 178 },
  { word: 'ଭୋଗ', meaning: 'Offering of food to deity', source: 'Agama Texts', frequency: 789 },
  { word: 'ଆରତୀ', meaning: 'Lamp-offering ceremony', source: 'Agama Texts', frequency: 654 },
  { word: 'ପ୍ରସାଦ', meaning: 'Blessed food offering', source: 'Agama Texts', frequency: 1234 },

  // ── Mahabharata ─────────────────────────────────────────────────────────
  { word: 'ଧର୍ମ', meaning: 'Righteousness / duty', source: 'Mahabharata', frequency: 3456 },
  { word: 'ଯୁଧିଷ୍ଠିର', meaning: 'Yudhishthira, eldest Pandava', source: 'Mahabharata', frequency: 1567 },
  { word: 'ଭୀମ', meaning: 'Bhima, second Pandava', source: 'Mahabharata', frequency: 1234 },
  { word: 'ଅର୍ଜୁନ', meaning: 'Arjuna, third Pandava', source: 'Mahabharata', frequency: 2345 },
  { word: 'ଦୁର୍ଯ୍ୟୋଧନ', meaning: 'Duryodhana, leader of Kauravas', source: 'Mahabharata', frequency: 1876 },
  { word: 'କୁରୁ', meaning: 'Kuru dynasty / Kaurava lineage', source: 'Mahabharata', frequency: 2100 },
  { word: 'ପାଞ୍ଚାଳ', meaning: 'Five Pandavas', source: 'Mahabharata', frequency: 876 },
  { word: 'ଭାଗବତ', meaning: 'Bhagavata / devotee of God', source: 'Bhagavata Purana', frequency: 1543 },

  // ── Ramayana ────────────────────────────────────────────────────────────
  { word: 'ସୀତା', meaning: 'Sita, wife of Lord Rama', source: 'Ramayana', frequency: 2345 },
  { word: 'ଲକ୍ଷ୍ମଣ', meaning: 'Lakshmana, brother of Rama', source: 'Ramayana', frequency: 1678 },
  { word: 'ହନୁମାନ', meaning: 'Hanuman, monkey god', source: 'Ramayana', frequency: 1890 },
  { word: 'ରାବଣ', meaning: 'Ravana, demon king of Lanka', source: 'Ramayana', frequency: 1567 },
  { word: 'ଅୟୋଧ୍ୟା', meaning: 'Ayodhya, birthplace of Rama', source: 'Ramayana', frequency: 1234 },
  { word: 'ଲଙ୍କା', meaning: 'Lanka, kingdom of Ravana', source: 'Ramayana', frequency: 987 },
  { word: 'ବାନର', meaning: 'Monkey (referring to Vanara army)', source: 'Ramayana', frequency: 765 },

  // ── Odia literature & poetry ────────────────────────────────────────────
  { word: 'ଓଡ଼ିଆ', meaning: 'Odia language / people of Odisha', source: 'Odia Reference Corpus', frequency: 4567 },
  { word: 'ଜଗନ୍ନାଥ', meaning: 'Jagannath (Lord of the Universe)', source: 'Jagannath Culture', frequency: 5678 },
  { word: 'ପୁରୀ', meaning: 'Puri (sacred city of Jagannath)', source: 'Jagannath Culture', frequency: 2345 },
  { word: 'ରଥଯାତ୍ରା', meaning: 'Rath Yatra (chariot festival)', source: 'Jagannath Culture', frequency: 1567 },
  { word: 'ଚନ୍ଦନ', meaning: 'Sandalwood (used in worship)', source: 'Odia Reference Corpus', frequency: 876 },
  { word: 'ତୁଳସୀ', meaning: 'Holy basil (sacred plant)', source: 'Odia Reference Corpus', frequency: 654 },
  { word: 'ଗଙ୍ଗା', meaning: 'River Ganges', source: 'Odia Reference Corpus', frequency: 1234 },
  { word: 'ଯୁଗ', meaning: 'Cosmic age / era', source: 'Odia Reference Corpus', frequency: 567 },

  // ── Nature & geography ──────────────────────────────────────────────────
  { word: 'ନୀଳଗିରି', meaning: 'Blue mountains (Nilgiri)', source: 'Odia Geography Texts', frequency: 234 },
  { word: 'ମହାନଦୀ', meaning: 'Mahanadi (Great River)', source: 'Odia Geography Texts', frequency: 876 },
  { word: 'ଚିଲିକା', meaning: 'Chilika Lake', source: 'Odia Geography Texts', frequency: 543 },
  { word: 'ବିନ୍ଧ୍ୟ', meaning: 'Vindhya mountains', source: 'Odia Geography Texts', frequency: 321 },
  { word: 'କୁମାର', meaning: 'Prince / young one', source: 'Odia Reference Corpus', frequency: 678 },
  { word: 'ନଦୀ', meaning: 'River', source: 'Odia Reference Corpus', frequency: 1456 },
  { word: 'ପର୍ବତ', meaning: 'Mountain', source: 'Odia Reference Corpus', frequency: 890 },
  { word: 'ବନ', meaning: 'Forest', source: 'Odia Reference Corpus', frequency: 1234 },

  // ── Ritual & spiritual terms ────────────────────────────────────────────
  { word: 'ମନ୍ତ୍ର', meaning: 'Sacred chant / incantation', source: 'Agama Texts', frequency: 2345 },
  { word: 'ତନ୍ତ୍ର', meaning: 'Tantric practice', source: 'Charyapada', frequency: 345 },
  { word: 'ଯୋଗ', meaning: 'Yoga / spiritual union', source: 'Odia Reference Corpus', frequency: 876 },
  { word: 'କର୍ମ', meaning: 'Action / deed (karma)', source: 'Odia Reference Corpus', frequency: 1567 },
  { word: 'ମୋକ୍ଷ', meaning: 'Liberation / spiritual freedom', source: 'Odia Reference Corpus', frequency: 456 },
  { word: 'ଭକ୍ତି', meaning: 'Devotion / faith', source: 'Odia Reference Corpus', frequency: 2345 },
  { word: 'ସତ୍ୟ', meaning: 'Truth / reality', source: 'Odia Reference Corpus', frequency: 1678 },
  { word: 'ଅହିଂସା', meaning: 'Non-violence', source: 'Odia Reference Corpus', frequency: 345 },

  // ── Time & calendar ─────────────────────────────────────────────────────
  { word: 'କାଳ', meaning: 'Time / cosmic cycle', source: 'Odia Reference Corpus', frequency: 987 },
  { word: 'ଯୁଗ', meaning: 'Cosmic era (Satya, Treta, etc.)', source: 'Odia Reference Corpus', frequency: 567 },
  { word: 'ମାସ', meaning: 'Month', source: 'Odia Reference Corpus', frequency: 1234 },
  { word: 'ତିଥି', meaning: 'Lunar day (in Hindu calendar)', source: 'Odia Reference Corpus', frequency: 432 },
  { word: 'ନକ୍ଷତ୍ର', meaning: 'Star / lunar mansion', source: 'Odia Reference Corpus', frequency: 234 },
]

export function Corpus() {
  const { toast } = useToast()
  const [corpus, setCorpus] = useState<CorpusEntry[]>(initialCorpus)
  const [search, setSearch] = useState('')
  const [selectedEntry, setSelectedEntry] = useState<CorpusEntry | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newEntry, setNewEntry] = useState({ word: '', meaning: '', source: '' })

  const filtered = corpus.filter(entry =>
    entry.word.toLowerCase().includes(search.toLowerCase()) ||
    entry.meaning.toLowerCase().includes(search.toLowerCase()) ||
    entry.source.toLowerCase().includes(search.toLowerCase())
  )

  const uniqueSources = [...new Set(corpus.map(e => e.source))].sort()

  const handleAddEntry = () => {
    if (!newEntry.word.trim()) {
      toast({ type: 'error', title: 'Word required', message: 'Please enter an Odia word' })
      return
    }
    const entry: CorpusEntry = { word: newEntry.word.trim(), meaning: newEntry.meaning.trim(), source: newEntry.source.trim() || 'User added', frequency: 1 }
    setCorpus(prev => [entry, ...prev])
    setNewEntry({ word: '', meaning: '', source: '' })
    setShowAddModal(false)
    toast({ type: 'success', title: 'Entry added', message: `"${entry.word}" added to corpus` })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Reference Corpus</h1>
          <p className="text-dark-400 mt-1">{corpus.length} entries from Odia manuscripts and inscriptions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Download className="w-4 h-4" /> Export</Button>
          <Button variant="primary" onClick={() => setShowAddModal(true)}><Plus className="w-4 h-4" /> Add Entry</Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <input
                type="search"
                placeholder="Search corpus..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input pl-10"
              />
            </div>
            <select className="input appearance-none bg-dark-700 w-auto">
              <option value="">All Sources ({uniqueSources.length})</option>
              {uniqueSources.map(src => (
                <option key={src} value={src}>{src}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-600 bg-dark-700/50">
                  <th className="px-6 py-3 text-left text-sm font-medium text-dark-300">Word</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-dark-300">Meaning</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-dark-300">Source</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-dark-300">Frequency</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-dark-300">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-600">
                {filtered.map((entry, i) => (
                  <tr key={i} className="hover:bg-dark-700/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-odia text-lg font-medium text-white">{entry.word}</span>
                    </td>
                    <td className="px-6 py-4 text-dark-300 max-w-xs truncate">{entry.meaning}</td>
                    <td className="px-6 py-4">
                      <Badge variant="info">{entry.source}</Badge>
                    </td>
                    <td className="px-6 py-4 text-dark-400 font-mono">{entry.frequency.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <Button variant="ghost" size="sm" onClick={() => setSelectedEntry(entry)}>
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="p-12 text-center text-dark-400">
              <BookOpen className="w-12 h-12 mx-auto mb-3 text-dark-500" />
              <p>No entries match your search</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={!!selectedEntry} onClose={() => setSelectedEntry(null)} title="Corpus Entry Details" size="md">
        {selectedEntry && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-dark-700 rounded-lg">
              <span className="font-odia text-4xl text-primary-500">{selectedEntry.word}</span>
              <div>
                <p className="text-sm text-dark-400">Source: {selectedEntry.source}</p>
                <p className="text-sm text-dark-400">Frequency: {selectedEntry.frequency.toLocaleString()}</p>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-white mb-2">Meaning</h4>
              <p className="text-dark-300">{selectedEntry.meaning}</p>
            </div>
            <div className="pt-4 border-t border-dark-600 flex justify-end">
              <Button variant="secondary" onClick={() => setSelectedEntry(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Corpus Entry" size="md">
        <div className="space-y-4">
          <Input label="Word (Odia)" value={newEntry.word} onChange={e => setNewEntry({ ...newEntry, word: e.target.value })} placeholder="ଶ୍ରୀ" required />
          <Input label="Source" value={newEntry.source} onChange={e => setNewEntry({ ...newEntry, source: e.target.value })} placeholder="e.g., Gita Govinda, Temple Inscriptions" />
          <div>
            <label className="label">Meaning</label>
            <textarea
              value={newEntry.meaning}
              onChange={e => setNewEntry({ ...newEntry, meaning: e.target.value })}
              placeholder="English translation / explanation"
              className="input resize-y"
              rows={3}
            />
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t border-dark-600">
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleAddEntry}>Add Entry</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
