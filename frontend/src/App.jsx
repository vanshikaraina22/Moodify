import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import ChatInterface from './components/ChatInterface'
import MoodResult from './components/MoodResult'
import './App.css'
import { useEffect, useRef } from 'react'
import { initStarfield } from './utils/starfield'

function App() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!canvasRef.current) return
    const cleanup = initStarfield(canvasRef.current)
    return cleanup
  }, [])

  return (
    <Router>
      <div className="App h-[100vh] bg-black relative">
        {/* Global starfield background canvas */}
        <canvas id="starfield" ref={canvasRef} className="fixed inset-0 w-full h-full z-0" />
        <div className="relative z-10 h-full">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/chat" element={<ChatInterface />} />
          <Route path="/result" element={<MoodResult />} />
        </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App
