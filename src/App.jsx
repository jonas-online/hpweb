import { Waves } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <Waves className="w-16 h-16 text-blue-500" />
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Hello World
        </h1>
        <p className="text-xl text-gray-600">
          Pool Heat Pump Landing Page
        </p>
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500">
          <span>Built with Vite + React 18 + Tailwind CSS</span>
        </div>
      </div>
    </div>
  )
}

export default App
