import { ArrowRight, Play, Headphones } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const stats = [
  { value: '24/7', label: 'Availability' },
  { value: '16+', label: 'Languages' },
  { value: '<1s', label: 'Response Time' },
  { value: '100%', label: 'Calls Answered' },
]

export default function Hero() {
  const { ref, isInView } = useInView(0.05)

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden noise-overlay" ref={ref}>
      {/* Animated grid background */}
      <div className="absolute inset-0 hero-grid" />

      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[15%] left-[20%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] animate-float" />
        <div className="absolute bottom-[20%] right-[15%] w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-[130px] animate-float-slow" />
        <div className="absolute top-[50%] left-[60%] w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[100px] animate-float delay-300" />
      </div>

      {/* Top fade line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
        <div className="text-center">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-5 py-2.5 mb-8 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <Headphones className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm font-medium tracking-wide">AI-Powered Receptionist Service</span>
          </div>

          {/* Headline */}
          <h1
            className={`text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold text-white mb-6 leading-[1.05] tracking-tight transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Never Miss
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              a Call Again
            </span>
          </h1>

          {/* Subline */}
          <p
            className={`text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            We build custom AI receptionists that answer your business calls 24/7.
            <span className="text-gray-300"> Your customers get answers. You get more bookings.</span>
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row justify-center gap-4 mb-16 transition-all duration-700 delay-300 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <a
              href="#contact"
              className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
              <span className="relative">Book a Free Consultation</span>
              <ArrowRight className="relative w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <a
              href="#demo"
              className="group inline-flex items-center justify-center gap-3 bg-white/5 text-gray-300 border border-white/10 px-8 py-4 rounded-xl text-lg font-medium hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300"
            >
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                <Play className="w-3.5 h-3.5 text-blue-400 ml-0.5" />
              </div>
              Hear a Live Demo
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className={`max-w-3xl mx-auto transition-all duration-700 delay-400 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="gradient-card p-[1px] rounded-2xl">
            <div className="bg-[#0c0c20]/90 backdrop-blur-sm rounded-2xl px-6 py-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-gray-800/50">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center px-4">
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-gray-500 text-xs mt-1 uppercase tracking-wider font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a1a] to-transparent" />
    </section>
  )
}
