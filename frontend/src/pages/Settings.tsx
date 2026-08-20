import { useState } from 'react'
import { User, Bell, Shield, Palette, Database, Download, Upload, Save, RotateCcw } from 'lucide-react'
import { clsx } from 'clsx'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { useToast } from '../components/ui/Toast'

export function Settings() {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'security' | 'appearance' | 'data'>('profile')
  const [showExportModal, setShowExportModal] = useState(false)
  const [exportFormat, setExportFormat] = useState<'json' | 'tei' | 'csv'>('json')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'data', label: 'Data & Export', icon: Database },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-dark-400 mt-1">Manage your account and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <Card className="lg:w-64 flex-shrink-0">
          <CardContent className="p-2">
            <nav className="space-y-1" aria-label="Settings tabs">
              {tabs.map(tab => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={clsx(
                      'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary-500/10 text-primary-400 border-l-4 border-primary-500 pl-2'
                        : 'text-dark-300 hover:text-white hover:bg-dark-700'
                    )}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {tab.label}
                  </button>
                )
              })}
            </nav>
          </CardContent>
        </Card>

        <div className="flex-1">
          {activeTab === 'profile' && (
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-white">Profile</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-primary-500/20 flex items-center justify-center">
                    <User className="w-10 h-10 text-primary-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white">Dr. Priya Mohanty</h3>
                    <p className="text-dark-400">Senior Scholar</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-dark-600">
                  <Input label="Full Name" defaultValue="Dr. Priya Mohanty" />
                  <Input label="Email" type="email" defaultValue="priya.mohanty@university.edu" />
                  <Input label="Institution" defaultValue="Utkal University" />
                  <Input label="Department" defaultValue="Department of Manuscript Studies" />
                  <Input label="ORCID" placeholder="0000-0000-0000-0000" />
                  <Input label="Research Focus" placeholder="Palm-leaf manuscripts, Odia epigraphy" />
                </div>
                <div className="pt-4 border-t border-dark-600 flex justify-end">
                  <Button variant="primary"><Save className="w-4 h-4 mr-2" /> Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-white">Notifications</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { id: 'email_suggestions', label: 'Email notifications for new suggestions', default: true },
                    { id: 'email_processing', label: 'Email when manuscript processing completes', default: true },
                    { id: 'in_app_review', label: 'In-app notifications for review requests', default: true },
                    { id: 'weekly_digest', label: 'Weekly digest of project activity', default: false },
                    { id: 'mentions', label: 'Notify when mentioned in comments', default: true },
                  ].map(item => (
                    <label key={item.id} className="flex items-center justify-between p-3 bg-dark-700/50 rounded-lg cursor-pointer hover:bg-dark-700 transition-colors">
                      <div>
                        <p className="font-medium text-white">{item.label}</p>
                        <p className="text-sm text-dark-400">Receive notifications via email and in-app</p>
                      </div>
                      <input
                        type="checkbox"
                        defaultChecked={item.default}
                        className="w-5 h-5 accent-primary-500 rounded border-dark-500"
                      />
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-white">Security</h2>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium text-white mb-3">Change Password</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label="Current Password" type="password" />
                    <Input label="New Password" type="password" />
                    <Input label="Confirm New Password" type="password" />
                  </div>
                  <Button variant="primary" className="mt-4"><Save className="w-4 h-4 mr-2" /> Update Password</Button>
                </div>
                <div className="pt-6 border-t border-dark-600">
                  <h3 className="font-medium text-white mb-3">Two-Factor Authentication</h3>
                  <div className="flex items-center justify-between p-3 bg-dark-700/50 rounded-lg">
                    <div>
                      <p className="font-medium text-white">Authenticator App</p>
                      <p className="text-sm text-dark-400">Add an extra layer of security</p>
                    </div>
                    <Badge variant="warning">Not Enabled</Badge>
                  </div>
                  <Button variant="outline" className="mt-4"><Shield className="w-4 h-4 mr-2" /> Enable 2FA</Button>
                </div>
                <div className="pt-6 border-t border-dark-600">
                  <h3 className="font-medium text-white mb-3">Active Sessions</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-dark-700/50 rounded-lg">
                      <div>
                        <p className="font-medium text-white">Current Session</p>
                        <p className="text-sm text-dark-400">Chrome on Windows • Active now</p>
                      </div>
                      <Badge variant="success">Current</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-dark-700/50 rounded-lg">
                      <div>
                        <p className="font-medium text-white">Mobile App</p>
                        <p className="text-sm text-dark-400">iOS • Last active 2 hours ago</p>
                      </div>
                      <Button variant="ghost" size="sm">Revoke</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'appearance' && (
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-white">Appearance</h2>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium text-white mb-3">Theme</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {['Dark', 'Light', 'System'].map(theme => (
                      <button
                        key={theme}
                        className={clsx(
                          'p-4 rounded-xl border-2 transition-all',
                          theme === 'Dark'
                            ? 'border-primary-500 bg-primary-500/10'
                            : 'border-dark-600 hover:border-dark-500'
                        )}
                      >
                        <div className={clsx('w-full h-20 rounded-lg flex items-center justify-center font-medium',
                          theme === 'Dark' ? 'bg-dark-800 text-white' :
                          theme === 'Light' ? 'bg-white text-dark-900' :
                          'bg-gradient-to-r from-dark-800 to-white text-white'
                        )}>
                          {theme}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pt-6 border-t border-dark-600">
                  <h3 className="font-medium text-white mb-3">Font Size</h3>
                  <div className="flex items-center gap-4">
                    <input type="range" min="14" max="24" defaultValue={18} className="flex-1 accent-primary-500" />
                    <span className="text-dark-400 font-mono">18px</span>
                  </div>
                </div>
                <div className="pt-6 border-t border-dark-600">
                  <h3 className="font-medium text-white mb-3">Language</h3>
                  <select className="input appearance-none bg-dark-700 w-auto">
                    <option>English</option>
                    <option>Odia (ଓଡ଼ିଆ)</option>
                    <option>Hindi (हिन्दी)</option>
                    <option>Sanskrit (संस्कृतम्)</option>
                  </select>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'data' && (
            <Card>
              <CardHeader className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Data & Export</h2>
                <Button variant="outline" onClick={() => setShowExportModal(true)}>
                  <Download className="w-4 h-4 mr-2" /> Export Data
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium text-white mb-3">Export Options</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { id: 'manuscripts', label: 'Manuscripts', desc: 'All manuscript records and metadata', icon: Database },
                      { id: 'suggestions', label: 'Suggestions', desc: 'AI suggestions and scholar decisions', icon: RotateCcw },
                      { id: 'provenance', label: 'Provenance', desc: 'Complete audit trail and version history', icon: Shield },
                    ].map(item => (
                      <div key={item.id} className="p-4 bg-dark-700/50 rounded-lg border border-dark-600">
                        <div className="flex items-center gap-3 mb-2">
                          <item.icon className="w-6 h-6 text-primary-400" />
                          <h4 className="font-medium text-white">{item.label}</h4>
                        </div>
                        <p className="text-sm text-dark-400">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-6 border-t border-dark-600">
                  <h3 className="font-medium text-white mb-3">Import Data</h3>
                  <label className="block p-4 bg-dark-700/50 rounded-lg border border-dark-600 border-dashed text-center cursor-pointer hover:border-primary-500/50 transition-colors">
                    <Upload className="w-10 h-10 mx-auto text-dark-400 mb-2" />
                    <p className="text-dark-300">Drag & drop or click to import JSON/CSV data</p>
                    <input type="file" accept=".json,.csv" className="hidden" onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) { toast({ type: 'success', title: 'Import started', message: `Importing ${file.name}...` }) }
                    }} />
                  </label>
                </div>
              </CardContent>
            </Card>
          )}

          <Modal isOpen={showExportModal} onClose={() => setShowExportModal(false)} title="Export Data" size="md">
            <div className="space-y-4">
              <p className="text-dark-300">Choose export format and data to include</p>
              <div className="space-y-2">
                {['json', 'tei', 'csv'].map(fmt => (
                  <label key={fmt} className="flex items-center gap-3 p-3 bg-dark-700/50 rounded-lg cursor-pointer hover:bg-dark-700 transition-colors">
                    <input
                      type="radio"
                      name="exportFormat"
                      value={fmt}
                      checked={exportFormat === fmt}
                      onChange={() => setExportFormat(fmt as any)}
                      className="w-4 h-4 accent-primary-500"
                    />
                    <div>
                      <p className="font-medium text-white capitalize">{fmt}</p>
                      <p className="text-sm text-dark-400">
                        {fmt === 'json' && 'Complete data with all metadata'}
                        {fmt === 'tei' && 'TEI-XML for digital humanities standards'}
                        {fmt === 'csv' && 'Spreadsheet-compatible tabular data'}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t border-dark-600">
                <Button variant="secondary" onClick={() => setShowExportModal(false)}>Cancel</Button>
                <Button variant="primary" onClick={() => { toast({ type: 'success', title: 'Export started', message: `Downloading ${exportFormat.toUpperCase()}...` }); setShowExportModal(false) }}>
                  <Download className="w-4 h-4 mr-2" /> Export
                </Button>
              </div>
            </div>
          </Modal>
        </div>
      </div>
    </div>
  )
}