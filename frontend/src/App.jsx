import React, { useState, useEffect } from 'react'
import { BookOpen, Upload, MessageCircle, BarChart3, Brain, Zap } from 'lucide-react'
import axios from 'axios'

function App() {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [apiStatus, setApiStatus] = useState('checking')
  const [file, setFile] = useState(null)

  // Check API health on component mount
  useEffect(() => {
    checkApiHealth()
  }, [])

  const checkApiHealth = async () => {
    try {
      const response = await axios.get('/api/health')
      setApiStatus('healthy')
      console.log('API Status:', response.data)
    } catch (error) {
      setApiStatus('error')
      console.error('API Health Check Failed:', error)
    }
  }

  const handleQuery = async (e) => {
    e.preventDefault()
    if (!query.trim()) return

    setLoading(true)
    try {
      const response = await axios.post('/api/query', {
        query: query,
        top_k: 5,
        difficulty: 'beginner'
      })
      setResponse(response.data.answer)
    } catch (error) {
      setResponse('Error: Unable to process your query. Please check if the backend is running.')
      console.error('Query Error:', error)
    }
    setLoading(false)
  }

  const handleFileUpload = async (e) => {
    const selectedFile = e.target.files[0]
    if (!selectedFile) return

    setFile(selectedFile)
    const formData = new FormData()
    formData.append('file', selectedFile)

    try {
      const response = await axios.post('/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      console.log('Upload Response:', response.data)
      alert(`File "${selectedFile.name}" uploaded successfully!`)
    } catch (error) {
      console.error('Upload Error:', error)
      alert('Upload failed. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-indigo-600" />
              <h1 className="text-2xl font-bold text-gray-900">AITutor</h1>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`h-3 w-3 rounded-full ${
                apiStatus === 'healthy' ? 'bg-green-500' : 
                apiStatus === 'error' ? 'bg-red-500' : 'bg-yellow-500'
              }`}></div>
              <span className="text-sm text-gray-600">
                API {apiStatus === 'healthy' ? 'Connected' : apiStatus === 'error' ? 'Disconnected' : 'Checking...'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Your AI Learning Companion
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload documents, ask questions, and get personalized explanations. 
            Currently in Phase 1 - Basic scaffold with stub responses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Query Interface */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center space-x-2 mb-4">
                <MessageCircle className="h-5 w-5 text-indigo-600" />
                <h3 className="text-lg font-semibold text-gray-900">Ask a Question</h3>
              </div>
              
              <form onSubmit={handleQuery} className="space-y-4">
                <div>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Teach me about..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="h-4 w-4" />
                      <span>Ask AITutor</span>
                    </>
                  )}
                </button>
              </form>

              {/* Response Section */}
              {response && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Response:</h4>
                  <p className="text-gray-700">{response}</p>
                </div>
              )}
            </div>

            {/* Document Upload */}
            <div className="bg-white rounded-lg shadow-md p-6 mt-6">
              <div className="flex items-center space-x-2 mb-4">
                <Upload className="h-5 w-5 text-indigo-600" />
                <h3 className="text-lg font-semibold text-gray-900">Upload Document</h3>
              </div>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <input
                  type="file"
                  onChange={handleFileUpload}
                  accept=".txt,.pdf,.md"
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center space-y-2"
                >
                  <BookOpen className="h-8 w-8 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    Click to upload .txt, .pdf, or .md files
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Sidebar - Dashboard */}
          <div className="space-y-6">
            {/* Progress Dashboard */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center space-x-2 mb-4">
                <BarChart3 className="h-5 w-5 text-indigo-600" />
                <h3 className="text-lg font-semibold text-gray-900">Progress Dashboard</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Topics Studied</span>
                  <span className="font-semibold">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Quizzes Completed</span>
                  <span className="font-semibold">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Average Score</span>
                  <span className="font-semibold">0%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Streak Days</span>
                  <span className="font-semibold">0</span>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                <p className="text-xs text-yellow-800">
                  📊 Progress tracking will be implemented in Phase 4
                </p>
              </div>
            </div>

            {/* Available Subjects */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Subjects</h3>
              <div className="space-y-2">
                {['Mathematics', 'Science', 'History', 'Literature'].map((subject) => (
                  <div key={subject} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm text-gray-700">{subject}</span>
                    <span className="text-xs text-gray-500">0 docs</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-800">
                  📚 Subject indexing will be implemented in Phase 2
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
