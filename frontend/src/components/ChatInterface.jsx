import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MoodChatbox from './MoodChatbox'
import Starfield from './Starfield'

const ChatInterface = () => {
  const navigate = useNavigate()
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(true)

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      setMessages([...messages, { text: inputMessage, sender: 'user' }])
      setInputMessage('')
      // For now, just navigate to result after sending a message
      setTimeout(() => navigate('/result'), 1000)
    }
  }

  return (
    <div className="relative h-screen w-screen bg-transparent flex items-stretch justify-center overflow-hidden">
      {/* Starfield is global via App.jsx canvas */}

      {/* Centered responsive chat container */}
      <div className="relative w-full md:w-[70%] lg:w-[65%] xl:w-[60%] 2xl:w-[50%] h-screen flex flex-col pt-24">
        {/* Header area (controls only) */}
        <div className="px-6 pt-8 pb-4">
          <div className="absolute top-6 right-6 flex items-center space-x-3">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`transition-colors duration-300 p-2 rounded-full ${isDarkMode ? 'text-cosmic-glow hover:text-white hover:bg-cosmic-glow/20' : 'text-blue-400 hover:text-white hover:bg-blue-400/20'}`}
              aria-label="Toggle theme"
            >
              {isDarkMode ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/></svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/></svg>
              )}
            </button>
            <button onClick={() => navigate('/')} className="text-cosmic-glow hover:text-white transition-colors">← Home</button>
          </div>
        </div>

        {/* Chat stream */}
        <div className="flex-1 px-7 pb-28 overflow-hidden space-y-3">
          {messages.map((message, index) => (
            <div key={index} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-2 rounded-2xl animate-message-in ${
                message.sender === 'user' ? 'bubble-user' : 'bubble-ai'
              }`}>
                {message.text}
              </div>
            </div>
          ))}
      </div>

        {/* Bottom input docked inside container */}
        <div className="fixed left-1/2 -translate-x-1/2 bottom-6 w-[92%] md:w-[70%] lg:w-[65%] xl:w-[60%] 2xl:w-[50%]">
          <div className="flex items-center gap-2 px-2 py-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..."
              className="flex-1 bg-black/60 outline-none text-white placeholder-gray-400 px-4 py-3 rounded-full border border-white/20"
            />
            <button onClick={handleSendMessage} className="group relative text-sm px-6 py-2 overflow-hidden rounded-full transform transition-all duration-300 hover:scale-105 futuristic-body bg-gradient-to-r from-cosmic-glow via-cosmic-comet to-cosmic-planet text-white font-bold">
              <span className="relative z-10">Send</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cosmic-glow via-cosmic-comet to-cosmic-planet opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
            </button>
          </div>
        </div>

        {/* Guided assessment now inline and always visible */}
        <div className="px-6 pb-10">
          <MoodChatbox isDarkMode={isDarkMode} />
        </div>
      </div>
    </div>
  )
}

export default ChatInterface 