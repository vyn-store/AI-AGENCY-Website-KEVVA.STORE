import { PhoneCall, Cpu, Rocket } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const steps = [
  {
    icon: PhoneCall,
    number: '01',
    title: 'Discovery Call',
    description: 'We learn about your business, services, hours, and exactly how you want calls handled.',
    accent: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Cpu,
    number: '02',
    title: 'We Build It',
    description: "We create your custom AI receptionist — trained on your business, your way. You don't touch a thing.",
    accent: 'from-cyan-500 to-purple-500',
  },
  {
    icon: Rocket,
    number: '03',
    title: 'Go Live',
    description: 'Your AI starts answering calls. You focus on running your business while we handle the rest.',
    accent: 'from-purple-500 to-blue-500',
  },
]

export default function HowItWorks() {
  const { ref, isInView } = useInView(0.1)

  return (
    <section id="how-it-works" className="relative py-24 bg-[#0d0d24] overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-500/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section label */}
        <div
          className={`flex items-center justify-center gap-3 mb-4 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="h-px w-8 bg-blue-500/50" />
          <span className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em]">The Process</span>
          <div className="h-px w-8 bg-blue-500/50" />
        </div>

        <div className="text-center mb-20">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Three Steps. We Do the Work.
          </h2>
          <p
            className={`text-gray-400 text-lg max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            You focus on your business. We handle everything else.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-[80px] left-[16%] right-[16%] h-px">
            <div
              className={`h-full bg-gradient-to-r from-blue-500/40 via-cyan-500/40 to-purple-500/40 transition-all duration-1000 delay-500 ${
                isInView ? 'scale-x-100' : 'scale-x-0'
              }`}
              style={{ transformOrigin: 'left' }}
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className={`text-center relative transition-all duration-700 ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                  style={{ transitionDelay: isInView ? `${300 + i * 200}ms` : '0ms' }}
                >
                  {/* Icon container */}
                  <div className="relative inline-block mb-8">
                    {/* Pulsing ring */}
                    <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${step.accent} opacity-20 blur-xl scale-110 ${isInView ? 'animate-pulse' : ''}`} />

                    <div className={`relative w-[140px] h-[140px] rounded-3xl bg-gradient-to-br ${step.accent} p-[1px] mx-auto`}>
                      <div className="w-full h-full rounded-3xl bg-[#0d0d24] flex items-center justify-center hover:bg-[#0d0d24]/80 transition-colors duration-300">
                        <Icon className="w-10 h-10 text-blue-400" strokeWidth={1.5} />
                      </div>
                    </div>

                    {/* Step number badge */}
                    <span className={`absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-r ${step.accent} rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-lg`}>
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-xl mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
