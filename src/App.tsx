import { useState, useEffect } from 'react'
import { Moon, Sun, FileText, Image, Music, Shield, Lock, Unlock } from 'lucide-react'
import TextObfuscator from './components/TextObfuscator'
import ImageObfuscator from './components/ImageObfuscator'
import AudioObfuscator from './components/AudioObfuscator'
import BatchProcessor from './components/BatchProcessor'

type Tab = 'text' | 'image' | 'audio' | 'batch'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [activeTab, setActiveTab] = useState<Tab>('text')

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const tabs = [
    { id: 'text' as Tab, label: 'Text', icon: FileText },
    { id: 'image' as Tab, label: 'Image', icon: Image },
    { id: 'audio' as Tab, label: 'Audio', icon: Music },
    { id: 'batch' as Tab, label: 'Batch', icon: Shield },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-dark-950 dark:via-dark-900 dark:to-indigo-950 transition-colors duration-300">
      {/* Header */}
      <header className="glass border-b border-gray-200/50 dark:border-dark-700/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-xl shadow-lg shadow-primary-600/30">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">
                  Data Poisoning Lab
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Reversible Data Obfuscation Suite
                </p>
              </div>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 rounded-xl bg-gray-100 dark:bg-dark-800 hover:bg-gray-200 dark:hover:bg-dark-700 transition-all duration-200 transform hover:scale-110"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-600" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex space-x-2 p-2 glass rounded-xl mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 transform ${
                  activeTab === tab.id
                    ? 'tab-active'
                    : 'tab-inactive'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="animate-fade-in">
          {activeTab === 'text' && <TextObfuscator />}
          {activeTab === 'image' && <ImageObfuscator />}
          {activeTab === 'audio' && <AudioObfuscator />}
          {activeTab === 'batch' && <BatchProcessor />}
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-8 mt-12">
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <Lock className="w-4 h-4" />
              <span>All processing happens locally on your machine</span>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              v1.0.0
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
