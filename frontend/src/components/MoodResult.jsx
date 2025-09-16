import { useLocation, useNavigate } from 'react-router-dom'

const MoodResult = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state || {}
  const mood = state.mood || 'Mood Unavailable'
  const primary = state.primary || 'Mood'
  const avg = state.avg || null
  const descriptionMap = {
    Happy: 'You’re feeling positive, upbeat, and in a great headspace.',
    Sad: 'You might be feeling low—gentle music and self-care can help.',
    Irritated: 'There’s some frustration or restlessness—grounding might help.',
    Anxious: 'You feel uneasy—slow breaths and soothing sounds can support you.',
    Angry: 'Intensity or tension is present—release with movement or music.',
    Calm: 'You’re composed and peaceful—lean into ambient, relaxed sounds.',
    Confident: 'You’re focused and self-assured—bold beats may match your vibe.',
    Bored: 'You’re craving stimulation—fresh, curious sounds could lift you.',
    Guilty: 'You’re processing regret—be kind to yourself; reflection helps.',
    Lonely: 'Connection feels low—reach out to someone you trust.',
    Romantic: 'Warm, affectionate feelings—lush, mellow tunes fit nicely.'
  }
  const summary = descriptionMap[primary] || 'This reflects your current emotional trend.'

  return (
    <div className="min-h-screen bg-cosmic-gradient flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="absolute top-4 left-4">
        <button 
          onClick={() => navigate('/')}
          className="text-cosmic-glow hover:text-white transition-colors"
        >
          ← Back to Home
        </button>
      </div>

      {/* Main Content */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="mb-8 animate-float">
          <div className="text-8xl mb-4">🎵</div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 glow-text">
            Your Mood Result
          </h1>
        </div>

        {/* Result Content */}
        <div className="bg-cosmic-secondary/30 backdrop-blur-sm rounded-2xl p-8 border border-cosmic-glow/20 mb-8">
          <div className="text-6xl mb-4">🛰️</div>
          <h2 className="text-2xl font-semibold mb-2 text-cosmic-comet">{mood}</h2>
          {avg && (
            <div className="text-gray-400 text-sm mb-2">Average score: {avg.toFixed(1)} (1 best, 10 worst)</div>
          )}
          <p className="text-gray-300 mb-6">{summary}</p>
          
          {/* Placeholder for Spotify Playlist */}
          <div className="bg-cosmic-primary/50 rounded-lg p-6 border border-cosmic-glow/30">
            <div className="text-4xl mb-2">🎵</div>
            <h3 className="text-lg font-semibold mb-2">Spotify Playlist</h3>
            <p className="text-gray-400 text-sm">Playlist integration coming soon...</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/chat')}
            className="cosmic-button"
          >
            🚀 Try Again
          </button>
          <button
            onClick={() => navigate('/')}
            className="bg-cosmic-secondary/50 border border-cosmic-glow/30 text-white px-8 py-3 rounded-full hover:bg-cosmic-secondary/70 transition-colors"
          >
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}

export default MoodResult 