import { Bot, User, ArrowRight } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const messages = [
  { role: 'customer' as const, text: "Hi, I'd like to book a teeth cleaning appointment please." },
  { role: 'ai' as const, text: "Of course! I'd be happy to help you book a cleaning at Bright Smile Dental. Do you have a preferred day this week?" },
  { role: 'customer' as const, text: 'Is Thursday afternoon available?' },
  { role: 'ai' as const, text: "Let me check... Yes! I have Thursday at 2:00 PM or 3:30 PM available with Dr. Smith. Which works better for you?" },
  { role: 'customer' as const, text: '2 PM works great.' },
  { role: 'ai' as const, text: "Perfect! I've booked you in for a cleaning on Thursday at 2:00 PM with Dr. Smith. You'll receive a confirmation text shortly. Is there anything else I can help with?" },
]

export default function DemoConversation() {
  const { ref, isInView } = useInView(0.15)

  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0a0a1a] to-[#0d0d24] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            <div
              className={`flex items-center gap-3 mb-4 transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="h-px w-8 bg-blue-500/50" />
              <span className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em]">Example</span>
            </div>

            <h2
              className={`text-4xl md:text-5xl font-bold text-white mb-6 transition-all duration-700 delay-100 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Natural.{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Professional.
              </span>
              <br />
              Effective.
            </h2>
            <p
              className={`text-gray-400 text-lg leading-relaxed mb-8 transition-all duration-700 delay-200 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Your AI receptionist handles conversations just like your best employee would —
              but it never calls in sick, never puts anyone on hold, and never forgets to book the appointment.
            </p>

            <div
              className={`space-y-4 mb-8 transition-all duration-700 delay-300 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {[
                'Answers in under 1 second',
                'Books appointments in real-time',
                'Knows your business inside and out',
                'Handles follow-ups naturally',
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  </div>
                  <span className="text-gray-300 text-sm">{point}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className={`group inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium text-sm transition-all duration-700 delay-400 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Get this for your business
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right — Phone mockup */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isInView ? 'opacity-100 translate-y-0 rotate-0' : 'opacity-0 translate-y-8 rotate-1'
            }`}
          >
            <div className="relative mx-auto max-w-sm">
              {/* Glow behind phone */}
              <div className="absolute inset-0 bg-blue-500/5 rounded-[3rem] blur-3xl scale-110" />

              {/* Phone frame */}
              <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-[2.5rem] p-3 border border-gray-700/50 shadow-2xl">
                {/* Notch */}
                <div className="flex justify-center mb-2">
                  <div className="w-28 h-6 bg-black rounded-full flex items-center justify-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gray-700" />
                    <div className="w-12 h-3 rounded-full bg-gray-800" />
                  </div>
                </div>

                {/* Screen */}
                <div className="bg-[#0a0a1a] rounded-[2rem] p-4 min-h-[500px] flex flex-col">
                  {/* Header */}
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-800/50 mb-4">
                    <div className="w-9 h-9 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">Bright Smile Dental</p>
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <p className="text-emerald-400 text-xs">AI Receptionist</p>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 space-y-3 overflow-hidden">
                    {messages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex ${msg.role === 'customer' ? 'justify-end' : 'justify-start'} ${
                          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                        style={{
                          transition: 'all 0.5s ease-out',
                          transitionDelay: isInView ? `${700 + i * 350}ms` : '0ms',
                        }}
                      >
                        {msg.role === 'ai' && (
                          <div className="w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                            <Bot className="w-3 h-3 text-blue-400" />
                          </div>
                        )}
                        <div
                          className={`max-w-[80%] px-3.5 py-2.5 text-xs leading-relaxed ${
                            msg.role === 'customer'
                              ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl rounded-br-md'
                              : 'bg-gray-800/80 text-gray-200 rounded-2xl rounded-bl-md border border-gray-700/30'
                          }`}
                        >
                          {msg.text}
                        </div>
                        {msg.role === 'customer' && (
                          <div className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center ml-2 mt-1 flex-shrink-0">
                            <User className="w-3 h-3 text-gray-400" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Home indicator */}
                <div className="flex justify-center pt-2">
                  <div className="w-32 h-1 bg-gray-600 rounded-full" />
                </div>
              </div>

              {/* Label */}
              <p className="text-center text-gray-500 text-xs mt-4 italic">
                Example conversation — dental office booking
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
