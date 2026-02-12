import { useState, useRef, useEffect } from 'react'
import { Bot, User, Play, Pause, Volume2 } from 'lucide-react'
import { useInView } from '../hooks/useInView'

interface Message {
  role: 'assistant' | 'user'
  text: string
  timestamp: number
}

const DEMO_CONVERSATION: Message[] = [
  { role: 'assistant', text: "Hey there! Thanks for calling Kevva Tech. I'm Barry, how can I help you today?", timestamp: 0 },
  { role: 'user', text: "Hi! What services do you provide?", timestamp: 4 },
  { role: 'assistant', text: "Great question! We offer AI voice receptionists, outbound caller agents, lead generation agents, infinite phone numbers, call recordings, summaries, weekly reports for your clients, and SMS messaging. Would you like to learn more?", timestamp: 7 },
  { role: 'user', text: "That sounds amazing, yes please!", timestamp: 20 },
  { role: 'assistant', text: "Perfect! Can I grab your name and email so we can send you more details?", timestamp: 22 },
  { role: 'user', text: "Sure, it's John and my email is john at email dot com.", timestamp: 27 },
  { role: 'assistant', text: "Awesome John! I've got that noted down. We'll send you all the info shortly. Is there anything else I can help with?", timestamp: 31 },
  { role: 'user', text: "No that's everything, thanks so much!", timestamp: 38 },
  { role: 'assistant', text: "You're welcome! Have a great day John, bye bye!", timestamp: 41 },
]

export default function AudioDemo() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(50)
  const [activeMessageIndex, setActiveMessageIndex] = useState(-1)
  const audioRef = useRef<HTMLAudioElement>(null)
  const transcriptRef = useRef<HTMLDivElement>(null)
  const { ref, isInView } = useInView(0.1)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
      let newIndex = -1
      for (let i = DEMO_CONVERSATION.length - 1; i >= 0; i--) {
        if (audio.currentTime >= DEMO_CONVERSATION[i].timestamp) {
          newIndex = i
          break
        }
      }
      setActiveMessageIndex(newIndex)
    }

    const handleLoadedMetadata = () => setDuration(audio.duration)
    const handleEnded = () => {
      setIsPlaying(false)
      setActiveMessageIndex(-1)
      setCurrentTime(0)
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  // Auto-scroll transcript to active message
  useEffect(() => {
    if (activeMessageIndex >= 0 && transcriptRef.current) {
      const activeEl = transcriptRef.current.children[activeMessageIndex] as HTMLElement
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [activeMessageIndex])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current
    if (!audio) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    audio.currentTime = pct * duration
  }

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60)
    const secs = Math.floor(s % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <section id="demo" className="relative py-24 bg-[#0a0a1a] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section label */}
        <div
          className={`flex items-center justify-center gap-3 mb-4 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="h-px w-8 bg-blue-500/50" />
          <span className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em]">Live Demo</span>
          <div className="h-px w-8 bg-blue-500/50" />
        </div>

        <div className="text-center mb-12">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Hear It{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              in Action
            </span>
          </h2>
          <p
            className={`text-gray-400 text-lg max-w-xl mx-auto transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Listen to a real AI receptionist conversation. This is exactly what your customers will experience.
          </p>
        </div>

        {/* Audio Player Card */}
        <div
          className={`max-w-3xl mx-auto transition-all duration-700 delay-300 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="gradient-card p-[1px] rounded-2xl">
            <div className="bg-[#0c0c20]/95 backdrop-blur-sm rounded-2xl p-6 md:p-8">

              {/* Header with live badge */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Volume2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">AI Receptionist Demo</p>
                    <p className="text-gray-500 text-xs">Real conversation recording</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1">
                  <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500'}`} />
                  <span className={`text-xs font-medium ${isPlaying ? 'text-emerald-400' : 'text-gray-500'}`}>
                    {isPlaying ? 'Playing' : 'Ready'}
                  </span>
                </div>
              </div>

              {/* Player controls */}
              <div className="flex items-center gap-4 mb-6">
                {/* Play button */}
                <button
                  onClick={togglePlay}
                  className="relative flex-shrink-0 group"
                >
                  {/* Pulsing ring when playing */}
                  {isPlaying && (
                    <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-pulse-ring" />
                  )}
                  <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 group-hover:scale-105 transition-all duration-300">
                    {isPlaying ? (
                      <Pause className="w-5 h-5 text-white" fill="white" />
                    ) : (
                      <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
                    )}
                  </div>
                </button>

                {/* Waveform + progress */}
                <div className="flex-1">
                  <div
                    className="relative h-12 flex items-end gap-[2px] cursor-pointer group"
                    onClick={handleProgressClick}
                  >
                    {Array.from({ length: 50 }).map((_, i) => {
                      const seed = Math.sin(i * 0.5 + 1) * 0.5 + 0.5
                      const height = 20 + seed * 60
                      const isActive = (i / 50) * 100 <= progress
                      return (
                        <div
                          key={i}
                          className={`flex-1 rounded-full transition-all duration-150 ${
                            isActive
                              ? 'bg-gradient-to-t from-blue-500 to-cyan-400'
                              : 'bg-gray-700/50 group-hover:bg-gray-600/50'
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      )
                    })}
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span className="tabular-nums">{formatTime(currentTime)}</span>
                    <span className="tabular-nums">{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Sound waves indicator */}
                {isPlaying && (
                  <div className="hidden sm:flex items-center gap-1 h-8">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div
                        key={n}
                        className="w-1 bg-blue-400 rounded-full waveform-bar"
                        style={{ height: '100%' }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Conversation transcript */}
              <div
                ref={transcriptRef}
                className="bg-gray-900/50 rounded-xl p-4 max-h-[280px] overflow-y-auto space-y-3 scrollbar-thin"
              >
                {DEMO_CONVERSATION.map((message, index) => (
                  <div
                    key={index}
                    className={`flex gap-3 transition-all duration-300 ${
                      index === activeMessageIndex
                        ? 'opacity-100'
                        : index < activeMessageIndex
                          ? 'opacity-40'
                          : activeMessageIndex === -1
                            ? 'opacity-60'
                            : 'opacity-20'
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5 ${
                      message.role === 'assistant'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-gray-700 text-gray-400'
                    }`}>
                      {message.role === 'assistant' ? (
                        <Bot className="w-3.5 h-3.5" />
                      ) : (
                        <User className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-medium mb-0.5 ${
                        message.role === 'assistant' ? 'text-blue-400' : 'text-gray-500'
                      }`}>
                        {message.role === 'assistant' ? 'AI Receptionist' : 'Caller'}
                      </p>
                      <p className="text-sm text-gray-300 leading-relaxed">{message.text}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>

      <audio ref={audioRef} src="/demo-call.mp3" preload="metadata" />
    </section>
  )
}
