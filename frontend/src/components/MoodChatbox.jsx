import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const MoodChatbox = ({ isDarkMode = true }) => {
  // Inline by default: no open/close state
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isAssessmentActive, setIsAssessmentActive] = useState(true)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const messagesEndRef = useRef(null)
  const navigate = useNavigate()
  const initializedRef = useRef(false)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Assessment questions (1 = happiest/most agreement, 10 = saddest/least)
  const assessmentQuestions = [
    'How would you rate your overall energy and positivity right now? (1 = very low, 10 = very high)',
    'How motivated or interested do you feel in your current activities? (1 = not at all, 10 = extremely)',
    'How easy is it for you to stay patient with situations or people today? (1 = very hard, 10 = very easy)',
    'How much worry or tension are you feeling about upcoming events or decisions? (1 = none, 10 = extreme)',
    'How strong are your feelings about things not going the way you expected? (1 = not strong, 10 = very strong)',
    'How relaxed or at peace do you feel with your surroundings right now? (1 = not at all, 10 = completely)',
    'How confident or sure of yourself do you feel in handling challenges today? (1 = not confident, 10 = extremely confident)',
    'How interested or engaged are you in your current environment or tasks? (1 = not at all, 10 = fully engaged)',
    'How much do you feel like you’ve done something you regret recently? (1 = not at all, 10 = very much)',
    'How connected or supported do you feel by people around you? (1 = not at all, 10 = very connected)',
    'How connected or close do you feel to the people around you right now? (1 = not at all, 10 = very much)'
  ]

  const moodDescriptions = {
    Happy: 'you’re feeling positive, upbeat, and in a great headspace.',
    Sad: 'you might be feeling low—gentle music and self-care can help.',
    Angry: 'you have tension or frustration—grounding or high-energy tracks may help.',
    Relaxed: 'you feel calm and at ease—ambient and chill vibes may suit you.',
    Anxious: 'you feel uneasy—breathing exercises and soothing music can support you.',
    Excited: 'you’re energized and eager—high-tempo, feel-good tracks fit well.',
    Bored: 'you feel unstimulated—fresh, curious sounds could brighten things up.',
    Confident: 'you’re focused and self-assured—bold anthems might match your vibe.',
    Tired: 'your energy is low—soft, restorative tracks may be perfect.',
    Romantic: 'you’re in a warm, affectionate mood—lush, mellow tunes can elevate it.'
  }

  const clamp01 = (x) => Math.max(0, Math.min(1, x))

  const computeMoodScores = (vals) => {
    // Normalize answers to 0..1 (1..10 scale). We'll map high better for positives, inverse for negatives.
    const to01 = (v) => (v - 1) / 9 // 1->0, 10->1
    const energy = to01(vals[0])
    const motivation = to01(vals[1])
    const patience = to01(vals[2])
    const worry = to01(vals[3])
    const frustration = to01(vals[4])
    const relaxed = to01(vals[5])
    const confident = to01(vals[6])
    const engagement = to01(vals[7])
    const regret = to01(vals[8])
    const supported = to01(vals[9])
    const closeness = to01(vals[10])

    const positivity = (energy + motivation + relaxed + confident + engagement + patience + supported + closeness) / 8
    const negativity = (worry + frustration + regret) / 3

    const scores = {
      Happy: clamp01(positivity * (1 - negativity)),
      Sad: clamp01((negativity * 0.7 + (1 - positivity) * 0.6)),
      Irritated: clamp01(frustration * (1 - patience) * 0.9),
      Anxious: clamp01(worry * (1 - relaxed) * 0.9),
      Angry: clamp01(frustration * 0.8 + (1 - patience) * 0.5),
      Calm: clamp01(relaxed * (1 - worry) * 0.9),
      Confident: clamp01(confident * (energy * 0.6 + motivation * 0.6)),
      Bored: clamp01((1 - engagement) * (1 - energy)),
      Guilty: clamp01(regret),
      Lonely: clamp01((1 - supported) * 0.6 + (1 - closeness) * 0.6),
      Romantic: clamp01(closeness * 0.7 + supported * 0.3)
    }

    const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1])
    const [topMood, topScore] = ranked[0]
    const second = ranked[1]
    let combinedLabel = topMood
    if (second && second[1] > topScore * 0.8) {
      combinedLabel = `${topMood} & ${second[0]}`
    }
    return { scores, ranked, combinedLabel }
  }

  const askQuestion = (index) => {
    const question = assessmentQuestions[index]
    setMessages(prev => [
      ...prev,
      { text: question + ' (Reply with a number 1–10)', sender: 'ai' }
    ])
  }

  // Initialize once: greeting + first question
  useEffect(() => {
    if (initializedRef.current) return
    initializedRef.current = true
    setMessages([{ text: "Hi, let's find your mood today!", sender: 'ai' }])
    setTimeout(() => askQuestion(0), 400)
  }, [])

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    // During assessment, only allow numbers 1-10
    if (isAssessmentActive) {
      const num = parseInt(inputMessage.trim(), 10)
      if (Number.isNaN(num) || num < 1 || num > 10) {
        setMessages(prev => [...prev, { text: 'Please reply with a number between 1 and 10.', sender: 'ai' }])
        setInputMessage('')
        return
      }

      // record user answer
      setMessages(prev => [...prev, { text: String(num), sender: 'user' }])
      setAnswers(prev => [...prev, num])
      setInputMessage('')

      const nextIndex = currentQuestionIndex + 1
      setCurrentQuestionIndex(nextIndex)

      if (nextIndex < assessmentQuestions.length) {
        // ask next
        setTimeout(() => askQuestion(nextIndex), 350)
      } else {
        // compute result for 11 answers
        const all = [...answers, num]
        const avg = all.reduce((a, b) => a + b, 0) / all.length
        const { scores, ranked, combinedLabel } = computeMoodScores(all)
        const primary = ranked[0][0]
        const desc = moodDescriptions[primary] || 'this reflects your current emotional trend.'
        setIsAssessmentActive(false)
        setTimeout(() => {
          setMessages(prev => [
            ...prev,
            { text: `Average score: ${avg.toFixed(1)} (1 best, 10 worst).`, sender: 'ai' },
            { text: `Your mood seems ${combinedLabel} – ${desc}`, sender: 'ai' }
          ])
        }, 300)
        // navigate to result after a short pause
        setTimeout(() => {
          navigate('/result', { state: { avg, answers: all, scores, ranked, mood: combinedLabel, primary } })
        }, 1200)
      }
      return
    }

    // Fallback: normal chat (post-assessment) – simulated
    const userMessage = { text: inputMessage, sender: 'user' }
    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)
    try {
      const response = await simulateAIResponse(inputMessage)
      setMessages(prev => [...prev, { text: response, sender: 'ai' }])
    } catch (error) {
      setMessages(prev => [...prev, { text: "Sorry, I'm having trouble connecting right now.", sender: 'ai' }])
    } finally {
      setIsLoading(false)
    }
  }

  const simulateAIResponse = async (message) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))
    
    // Simple mood detection responses
    const responses = [
      "That sounds interesting! Tell me more about how you're feeling right now.",
      "I can sense some emotions in your message. What's been on your mind lately?",
      "Thanks for sharing! What kind of music usually helps you feel better?",
      "I'm here to help you explore your mood. What activities make you feel most alive?",
      "That's a great insight! How would you describe your energy level today?",
      "I'm listening! What's been the highlight of your day so far?",
      "Your feelings matter. What would you like to do to improve your mood right now?"
    ]
    
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Inline full-height chat container */}
      <div className="relative flex flex-col min-h-[70vh] md:min-h-[80vh] lg:min-h-[85vh] rounded-2xl border border-white/10 backdrop-blur-md">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {messages.map((message, index) => (
            <div key={index} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-base leading-relaxed animate-message-in ${
                message.sender === 'user'
                  ? 'bubble-user'
                  : 'bubble-ai'
              }`}>
                {message.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className={`${isDarkMode ? 'bg-white/10 text-gray-100' : 'bg-white/80 text-gray-900'} px-3 py-2 rounded-lg`}>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Sticky Input */}
        <div className="sticky bottom-0 left-0 right-0 px-3 pb-3">
          <div className={`mx-auto max-w-3xl flex items-center space-x-2 px-3 py-2 rounded-full shadow-lg ${
            isDarkMode
              ? 'bg-black/60 border border-white/10'
              : 'bg-white/85 backdrop-blur-md border border-white/60'
          }`}>
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={isAssessmentActive ? 'Enter a number 1–10' : 'Type your message...'}
              disabled={isLoading}
              className={`flex-1 bg-transparent outline-none text-base ${isDarkMode ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-600'}`}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || (isAssessmentActive && (Number.isNaN(parseInt(inputMessage,10)) || parseInt(inputMessage,10) < 1 || parseInt(inputMessage,10) > 10)) || isLoading}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-transform duration-300 hover:scale-105 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-cosmic-glow via-cosmic-comet to-cosmic-planet text-white'
                  : 'bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 text-white'
              }`}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default MoodChatbox
