import { Routes, Route } from 'react-router-dom'
import { ToastProvider } from './components/ui/Toast'
import { ThemeProvider } from './hooks/useTheme'
import { MainLayout } from './components/layout/MainLayout'
import { Dashboard } from './pages/Dashboard'
import { ManuscriptsList } from './pages/ManuscriptsList'
import { ManuscriptReview } from './pages/ManuscriptReview'
import { UploadManuscript } from './pages/UploadManuscript'
import { ProvenanceHistory } from './pages/ProvenanceHistory'
import { Corpus } from './pages/Corpus'
import { Settings } from './pages/Settings'

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="manuscripts" element={<ManuscriptsList />} />
            <Route path="manuscripts/:id" element={<ManuscriptReview />} />
            <Route path="manuscripts/:id/provenance" element={<ProvenanceHistory />} />
            <Route path="upload" element={<UploadManuscript />} />
            <Route path="corpus" element={<Corpus />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </ToastProvider>
    </ThemeProvider>
  )
}

export default App
