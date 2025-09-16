import { useState, useEffect } from 'react'
import AuroraLightBackground from './AuroraLightBackground'
import { useNavigate } from 'react-router-dom'

const LandingPage = () => {
  const navigate = useNavigate()
  const [scrollY, setScrollY] = useState(0)

  const [isDarkMode, setIsDarkMode] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSunMode, setIsSunMode] = useState(false)



  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    
    window.addEventListener('scroll', handleScroll)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])



  const handleTryNow = () => {
    navigate('/chat')
  }

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    setIsSunMode(!isSunMode)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  // Footer icon handlers (same-tab navigation)
  const handleGitHubClick = (e) => {
    e.preventDefault()
    window.location.assign('https://github.com/vanshikaraina22')
  }

  const handleLinkedInClick = (e) => {
    e.preventDefault()
    window.location.assign('https://linkedin.com/in/vanshikaraina/')
  }

  const handleSpotifyClick = (e) => {
    e.preventDefault()
    // Try to open the Spotify app first
    window.location.href = 'spotify:'
    // Fallback to web player after ~1s
    setTimeout(() => {
      window.location.assign('https://open.spotify.com/')
    }, 1000)
  }

  return (
    <div className="relative h-[100vh] w-full overflow-hidden bg-black">
      {/* Realistic Space Background */}
      <div className="absolute inset-0 w-full h-full">
        {/* Nebula Background - Only in Dark Mode */}
        {isDarkMode && (
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(ellipse at 20% 30%, rgba(79, 172, 254, 0.2) 0%, transparent 50%),
                          radial-gradient(ellipse at 80% 70%, rgba(233, 69, 96, 0.15) 0%, transparent 50%),
                          radial-gradient(ellipse at 50% 50%, rgba(0, 242, 254, 0.1) 0%, transparent 50%)`
            }}
          />
        )}

        {/* Aurora Borealis Effect - Only in Sun Mode (Light Mode) */}
        {!isDarkMode && <AuroraLightBackground />}
        
        {/* Slow Drifting Stars - Dark Mode (More Stars) */}
        {isDarkMode && [...Array(120)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              opacity: Math.random() * 0.8 + 0.3,
              animation: `twinkle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              zIndex: 1
            }}
          />
        ))}

        {/* Stars - Sun Mode: two parallax layers with subtle drift */}
        {!isDarkMode && (
          <>
            {[...Array(100)].map((_, i) => (
              <div
                key={`sun-star-near-${i}`}
                className="absolute rounded-full animate-drift-1"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
                  width: `${Math.random() * 2.2 + 0.8}px`,
                  height: `${Math.random() * 2.2 + 0.8}px`,
                  background: Math.random() > 0.7 ? 'rgba(173,216,230,0.95)' : 'rgba(255,255,255,0.95)',
                  opacity: Math.random() * 0.4 + 0.25,
                  animation: `twinkle ${3.5 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
              zIndex: 1
            }}
          />
        ))}
            {[...Array(80)].map((_, i) => (
              <div
                key={`sun-star-far-${i}`}
                className="absolute rounded-full animate-drift-2"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  width: `${Math.random() * 1.8 + 0.4}px`,
                  height: `${Math.random() * 1.8 + 0.4}px`,
                  background: Math.random() > 0.8 ? 'rgba(173,216,230,0.8)' : 'rgba(255,255,255,0.8)',
                  opacity: Math.random() * 0.35 + 0.15,
                  animation: `twinkle ${4.5 + Math.random() * 5}s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 5}s`,
                  zIndex: 1
                }}
              />
            ))}
          </>
        )}

        {/* Floating Glow Particles - Light Mode only */}
        {!isDarkMode && [...Array(20)].map((_, i) => (
          <div
            key={`glow-orb-${i}`}
            className={`absolute rounded-full ${i % 3 === 0 ? 'animate-drift-1' : i % 3 === 1 ? 'animate-drift-2' : 'animate-drift-3'}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 2}px`,
              height: `${Math.random() * 3 + 2}px`,
              background: 'radial-gradient(circle, rgba(34,197,94,0.35) 0%, rgba(6,182,212,0.25) 60%, rgba(0,0,0,0) 70%)',
              filter: 'blur(1px)',
              opacity: 0.35,
              zIndex: 1
            }}
          />
        ))}

        {/* Constellations - Minimal in both modes */}
          <>
            {/* Constellation 1 - Triangle */}
            <div className="absolute animate-shimmer" style={{ left: '15%', top: '25%', zIndex: 1 }}>
              {[
                { left: '0%', top: '0%' },
                { left: '20%', top: '15%' },
                { left: '40%', top: '0%' }
              ].map((pos, i) => (
                <div
                  key={i}
                className="absolute rounded-full"
                  style={{
                    left: pos.left,
                    top: pos.top,
                    width: '3px',
                    height: '3px',
                  background: isDarkMode ? 'white' : 'rgba(173, 216, 230, 0.9)',
                  opacity: isDarkMode ? 0.9 : 0.7,
                    animation: `twinkle ${3 + i}s ease-in-out infinite`
                  }}
                />
              ))}
              {/* Constellation lines */}
            <svg className="absolute inset-0 w-full h-full" style={{ opacity: isDarkMode ? 0.6 : 0.3 }}>
              <line x1="0%" y1="0%" x2="20%" y2="15%" stroke={isDarkMode ? 'white' : 'rgba(173,216,230,0.9)'} strokeWidth="1" />
              <line x1="20%" y1="15%" x2="40%" y2="0%" stroke={isDarkMode ? 'white' : 'rgba(173,216,230,0.9)'} strokeWidth="1" />
              <line x1="40%" y1="0%" x2="0%" y2="0%" stroke={isDarkMode ? 'white' : 'rgba(173,216,230,0.9)'} strokeWidth="1" />
              </svg>
            </div>

            {/* Constellation 2 - Line Pattern */}
            <div className="absolute animate-shimmer" style={{ right: '20%', top: '40%', zIndex: 1 }}>
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                className="absolute rounded-full"
                  style={{
                    left: `${i * 15}%`,
                    top: `${i * 8}%`,
                    width: '2.5px',
                    height: '2.5px',
                  background: isDarkMode ? 'white' : 'rgba(173, 216, 230, 0.85)',
                  opacity: isDarkMode ? 0.8 : 0.6,
                    animation: `twinkle ${2.5 + i * 0.5}s ease-in-out infinite`
                  }}
                />
              ))}
              {/* Constellation lines */}
            <svg className="absolute inset-0 w-full h-full" style={{ opacity: isDarkMode ? 0.5 : 0.28 }}>
              <line x1="0%" y1="0%" x2="15%" y2="8%" stroke={isDarkMode ? 'white' : 'rgba(173,216,230,0.85)'} strokeWidth="1" />
              <line x1="15%" y1="8%" x2="30%" y2="16%" stroke={isDarkMode ? 'white' : 'rgba(173,216,230,0.85)'} strokeWidth="1" />
              <line x1="30%" y1="16%" x2="45%" y2="24%" stroke={isDarkMode ? 'white' : 'rgba(173,216,230,0.85)'} strokeWidth="1" />
              <line x1="45%" y1="24%" x2="60%" y2="32%" stroke={isDarkMode ? 'white' : 'rgba(173,216,230,0.85)'} strokeWidth="1" />
              </svg>
            </div>
          </>

        {/* Planets - Dark Mode */}
        {isDarkMode && (
          <>
            {/* Large Blue Planet - Left */}
            {/* Halo */}
            <div 
              className="absolute rounded-full"
              style={{
                left: '8%',
                top: '15%',
                width: '200px',
                height: '200px',
                transform: `translateY(${scrollY * 0.1}px)`,
                background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(6,182,212,0.08) 40%, transparent 70%)',
                filter: 'blur(12px)',
                zIndex: 1
              }}
            />
            <div 
              className="absolute rounded-full bg-gradient-to-br from-blue-400 via-cyan-500 to-blue-600 animate-float"
              style={{
                left: '8%',
                top: '15%',
                width: '140px',
                height: '140px',
                transform: `translateY(${scrollY * 0.1}px) rotate(${scrollY * 0.5}deg)`,
                boxShadow: 'inset -25px -25px 60px rgba(0,0,0,0.6), 0 0 80px rgba(59, 130, 246, 0.85), 0 0 110px rgba(6, 182, 212, 0.65)',
                animationDelay: '1s',
                zIndex: 2
              }}
            />
            
            {/* Small Glowing Planet - Bottom Right */}
            {/* Halo */}
            <div 
              className="absolute rounded-full"
              style={{
                right: '12%',
                bottom: '20%',
                width: '110px',
                height: '110px',
                transform: `translateY(${scrollY * -0.05}px)`,
                background: 'radial-gradient(circle, rgba(168,85,247,0.14) 0%, rgba(236,72,153,0.08) 45%, transparent 70%)',
                filter: 'blur(10px)',
                zIndex: 1
              }}
            />
            <div 
              className="absolute rounded-full bg-gradient-to-br from-purple-400 via-pink-500 to-purple-600 animate-float"
              style={{
                right: '12%',
                bottom: '20%',
                width: '60px',
                height: '60px',
                transform: `translateY(${scrollY * -0.05}px) rotate(${scrollY * -0.3}deg)`,
                boxShadow: 'inset -10px -10px 30px rgba(0,0,0,0.5), 0 0 45px rgba(168, 85, 247, 0.75), 0 0 65px rgba(236, 72, 153, 0.55)',
                animationDelay: '2.5s',
                zIndex: 2
              }}
            />
          </>
        )}

        {/* Planets - Sun Mode (Subtle) */}
        {/* In light mode, hide planets/objects to keep a clean aurora scene */}
        {!isDarkMode && null}

        {/* Orbiting Planet */}
        {isDarkMode && (
        <div 
          className="absolute animate-orbit"
          style={{
            left: '50%',
            top: '50%',
            width: '60px',
            height: '60px',
            transform: 'translate(-50%, -50%)',
            zIndex: 2
          }}
        >
          {/* Halo */}
          <div 
            className="absolute rounded-full"
            style={{
              width: '120px',
              height: '120px',
              left: '-30px',
              top: '-30px',
              background: 'radial-gradient(circle, rgba(34,197,94,0.14) 0%, rgba(45,212,191,0.08) 40%, transparent 70%)',
              filter: 'blur(12px)',
              zIndex: 1
            }}
          />
          <div 
            className="absolute rounded-full bg-gradient-to-br from-green-400 via-teal-500 to-cyan-600"
            style={{
              width: '60px',
              height: '60px',
              boxShadow: 'inset -10px -10px 30px rgba(0,0,0,0.4), 0 0 45px rgba(34, 197, 94, 0.55), 0 0 65px rgba(6, 182, 212, 0.35)'
            }}
          />
        </div>
        )}

        {/* Saturn Planet with Rings */}
        {isDarkMode && (
        <div 
          className="absolute animate-float"
          style={{
            left: '75%',
            top: '15%',
            transform: `translateY(${scrollY * 0.03}px) rotate(${scrollY * 0.01}deg)`,
            zIndex: 2,
            animationDelay: '5s'
          }}
        >
          {/* Halo */}
          <div 
            className="absolute rounded-full"
            style={{
              width: '200px',
              height: '200px',
              left: '-50px',
              top: '-50px',
              background: 'radial-gradient(circle, rgba(255,193,7,0.12) 0%, rgba(253,224,71,0.08) 40%, transparent 70%)',
              filter: 'blur(14px)',
              zIndex: 1
            }}
          />
          {/* Saturn Planet Body */}
          <div 
            className="absolute rounded-full bg-gradient-to-br from-yellow-300 via-orange-400 to-yellow-500"
            style={{
              width: '100px',
              height: '100px',
              boxShadow: 'inset -20px -20px 50px rgba(0,0,0,0.4), 0 0 60px rgba(255, 193, 7, 0.5), 0 0 80px rgba(253, 224, 71, 0.35)'
            }}
          />
          
          {/* Saturn Rings */}
          <div 
            className="absolute rounded-full"
            style={{
              width: '160px',
              height: '40px',
              top: '30px',
              left: '-30px',
              background: 'linear-gradient(90deg, transparent 0%, rgba(255, 193, 7, 0.8) 20%, rgba(255, 193, 7, 0.9) 40%, rgba(255, 193, 7, 0.8) 60%, rgba(255, 193, 7, 0.6) 80%, transparent 100%)',
              transform: 'rotateX(75deg)',
              boxShadow: '0 0 40px rgba(255, 193, 7, 0.5), 0 0 60px rgba(253, 224, 71, 0.25)'
            }}
          />
          
          {/* Inner Ring */}
          <div 
            className="absolute rounded-full"
            style={{
              width: '140px',
              height: '30px',
              top: '35px',
              left: '-20px',
              background: 'linear-gradient(90deg, transparent 0%, rgba(255, 193, 7, 0.6) 30%, rgba(255, 193, 7, 0.8) 50%, rgba(255, 193, 7, 0.6) 70%, transparent 100%)',
              transform: 'rotateX(75deg)',
              boxShadow: '0 0 30px rgba(255, 193, 7, 0.45)'
            }}
          />
          
          {/* Outer Ring */}
          <div 
            className="absolute rounded-full"
            style={{
              width: '180px',
              height: '50px',
              top: '25px',
              left: '-40px',
              background: 'linear-gradient(90deg, transparent 0%, rgba(255, 193, 7, 0.4) 25%, rgba(255, 193, 7, 0.7) 45%, rgba(255, 193, 7, 0.4) 65%, transparent 100%)',
              transform: 'rotateX(75deg)',
              boxShadow: '0 0 35px rgba(255, 193, 7, 0.35)'
            }}
          />
        </div>
        )}

        {/* Asteroid Belt */}
        {isDarkMode && [...Array(15)].map((_, i) => (
          <div
            key={`asteroid-${i}`}
            className="absolute bg-gray-600 rounded-full animate-float"
            style={{
              left: `${20 + (i * 5)}%`,
              top: `${40 + Math.sin(i) * 10}%`,
              width: `${Math.random() * 8 + 4}px`,
              height: `${Math.random() * 8 + 4}px`,
              transform: `translateY(${scrollY * 0.02}px)`,
              opacity: 0.7,
              animationDelay: `${i * 0.2}s`
            }}
          />
        ))}

        {/* Shooting Stars */}
        {isDarkMode && [...Array(3)].map((_, i) => (
          <div
            key={`shooting-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: '3px',
              height: '3px',
              background: 'linear-gradient(90deg, white, transparent)',
              animation: `shooting-star ${12 + Math.random() * 8}s linear infinite`,
              animationDelay: `${Math.random() * 15}s`,
              zIndex: 1
            }}
          />
        ))}

        {/* Additional Drifting Stars - Dark Mode Only */}
        {isDarkMode && [...Array(60)].map((_, i) => (
          <div
            key={`extra-star-${i}`}
            className="absolute bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 0.5}px`,
              height: `${Math.random() * 2 + 0.5}px`,
              opacity: Math.random() * 0.6 + 0.2,
              animation: `twinkle ${2.5 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              zIndex: 1
            }}
          />
        ))}
      </div>

      {/* Top Navbar */}
      <nav className={`absolute top-0 left-0 right-0 z-20 backdrop-blur-md border-b ${
        isDarkMode 
          ? 'bg-black/5 border-cosmic-glow/10' 
          : 'bg-white/10 border-blue-400/20'
      }`}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <span className="text-cosmic-glow font-bold text-xl futuristic-title">Moodify</span>
              <div className="hidden md:flex space-x-6">
                <a href="#" className={`nav-link relative transition-colors duration-300 group ${
                  isDarkMode 
                    ? 'text-gray-300 hover:text-cosmic-glow' 
                    : 'text-gray-200 hover:text-blue-400'
                }`}>
                  Home
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    isDarkMode 
                      ? 'bg-cosmic-glow shadow-[0_0_8px_rgba(233,69,96,0.6)]' 
                      : 'bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.6)]'
                  }`}></span>
                </a>
                <a href="#" className={`nav-link relative transition-colors duration-300 group ${
                  isDarkMode 
                    ? 'text-gray-300 hover:text-cosmic-glow' 
                    : 'text-gray-200 hover:text-blue-400'
                }`}>
                  Features
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    isDarkMode 
                      ? 'bg-cosmic-glow shadow-[0_0_8px_rgba(233,69,96,0.6)]' 
                      : 'bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.6)]'
                  }`}></span>
                </a>
                <a href="#" className={`nav-link relative transition-colors duration-300 group ${
                  isDarkMode 
                    ? 'text-gray-300 hover:text-cosmic-glow' 
                    : 'text-gray-200 hover:text-blue-400'
                }`}>
                  About
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    isDarkMode 
                      ? 'bg-cosmic-glow shadow-[0_0_8px_rgba(233,69,96,0.6)]' 
                      : 'bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.6)]'
                  }`}></span>
                </a>
                <a href="#" className={`nav-link relative transition-colors duration-300 group ${
                  isDarkMode 
                    ? 'text-gray-300 hover:text-cosmic-glow' 
                    : 'text-gray-200 hover:text-blue-400'
                }`}>
                  Contact
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    isDarkMode 
                      ? 'bg-cosmic-glow shadow-[0_0_8px_rgba(233,69,96,0.6)]' 
                      : 'bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.6)]'
                  }`}></span>
                </a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Dark/Light Mode Toggle */}
              <button 
                onClick={toggleDarkMode}
                className={`transition-colors duration-300 p-2 rounded-full ${
                  isDarkMode 
                    ? 'text-cosmic-glow hover:text-white hover:bg-cosmic-glow/20' 
                    : 'text-blue-400 hover:text-white hover:bg-blue-400/20'
                }`}
              >
                {isDarkMode ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/>
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/>
                  </svg>
                )}
              </button>
              
              {/* Mobile Menu Button */}
              <button 
                onClick={toggleMenu}
                className="md:hidden text-cosmic-glow hover:text-white transition-colors duration-300"
              >
                <div className={`w-6 h-6 flex flex-col justify-center items-center transition-all duration-300 ${isMenuOpen ? 'rotate-90' : ''}`}>
                  <span className={`w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
                  <span className={`w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                  <span className={`w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content - Centered Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center h-screen text-center px-6">
        {/* Hero Section with Static Text and Subtle Glow */}
        <div className="relative mb-8">
          {/* Glowing Halo */}
          <div className="absolute inset-0 -m-8 bg-gradient-to-r from-cosmic-glow/20 via-cosmic-comet/20 to-cosmic-planet/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 glow-text tracking-tight futuristic-title">
              MOODIFY
            </h1>
            <div className={`text-2xl md:text-3xl font-light mb-4 tracking-wide futuristic-body ${
              isDarkMode 
                ? 'text-cyan-400' 
                : ''
            }`} style={
              !isDarkMode 
                ? {
                    color: '#ff4f81',
                    textShadow: '0 0 6px rgba(0,0,0,0.6)'
                  } 
                : undefined
            }>
              Apke mood ka Spotify
            </div>
          </div>
        </div>

        {/* Music Visualization Bars */}
        <div className="flex items-end justify-center space-x-1 mb-8 h-8">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="w-1 bg-gradient-to-t from-cosmic-glow to-cosmic-comet rounded-full animate-pulse"
              style={{
                height: `${Math.random() * 20 + 10}px`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: `${1 + Math.random()}s`
              }}
            />
          ))}
        </div>

        {/* CTA Section with Enhanced Button */}
        <div className="mb-8">
          <button
            onClick={handleTryNow}
            className={`group relative text-xl md:text-2xl px-12 py-4 overflow-hidden rounded-full transform transition-all duration-300 hover:scale-105 futuristic-body ${
              isDarkMode 
                ? 'cosmic-button' 
                : 'bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 text-white font-bold hover:shadow-lg hover:shadow-blue-500/25'
            }`}
          >
            <span className="relative z-10">EXPLORE YOUR MOOD</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cosmic-glow via-cosmic-comet to-cosmic-planet opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-cosmic-glow via-cosmic-comet to-cosmic-planet opacity-20 animate-ping rounded-full" />
            {/* Neon Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cosmic-glow via-cosmic-comet to-cosmic-planet opacity-30 rounded-full blur-lg animate-pulse"></div>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className={`absolute bottom-0 left-0 right-0 z-20 backdrop-blur-md border-t ${
        isDarkMode 
          ? 'bg-black/5 border-cosmic-glow/10' 
          : 'bg-white/10 border-blue-400/20'
      }`}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-2 md:mb-0">
              © 2025 Moodify
            </div>
            <div className="flex space-x-6">
              <a href="#" className="social-link text-gray-400 hover:text-cosmic-glow transition-all duration-300 hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="#" className="social-link text-gray-400 hover:text-cosmic-glow transition-all duration-300 hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="social-link text-gray-400 hover:text-cosmic-glow transition-all duration-300 hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage 