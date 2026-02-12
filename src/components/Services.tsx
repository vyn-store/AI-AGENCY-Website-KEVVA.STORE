import {
  Phone,
  CalendarCheck,
  Languages,
  BookOpen,
  Moon,
  BarChart3,
} from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { useRef } from 'react'

const services = [
  {
    icon: Phone,
    title: '24/7 Call Handling',
    description: 'Your AI receptionist answers every call instantly — day, night, weekends, holidays. No more missed leads.',
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    icon: CalendarCheck,
    title: 'Appointment Booking',
    description: 'Books directly to your calendar in real-time. No double-bookings, no back-and-forth.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Languages,
    title: 'Multilingual Support',
    description: "Speaks over 16 languages fluently. Serve every customer in the language they're most comfortable with.",
    gradient: 'from-purple-500 to-blue-500',
  },
  {
    icon: BookOpen,
    title: 'Custom Knowledge Base',
    description: 'Trained on your specific business — your services, pricing, hours, FAQs, and policies.',
    gradient: 'from-blue-500 to-indigo-500',
  },
  {
    icon: Moon,
    title: 'After Hours Coverage',
    description: 'Full coverage when your office is closed. Customers get answers, not voicemail.',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: BarChart3,
    title: 'Call Insights',
    description: 'Get transcripts, summaries, and analytics for every call. Know exactly what your customers need.',
    gradient: 'from-cyan-500 to-teal-500',
  },
]

function ServiceCard({ service, index, isInView }: { service: typeof services[0]; index: number; isInView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const Icon = service.icon

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    card.style.setProperty('--mouse-x', `${x}%`)
    card.style.setProperty('--mouse-y', `${y}%`)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`gradient-card glow-card p-8 cursor-default group hover:scale-[1.02] transition-all duration-500 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{
        transitionDelay: isInView ? `${150 + index * 100}ms` : '0ms',
        transitionDuration: '700ms',
      }}
    >
      <div className="relative z-10">
        {/* Icon with gradient background */}
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} p-[1px] mb-5`}>
          <div className="w-full h-full rounded-xl bg-[#0d0d24] flex items-center justify-center group-hover:bg-[#0d0d24]/80 transition-colors">
            <Icon className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
      </div>
    </div>
  )
}

export default function Services() {
  const { ref, isInView } = useInView(0.1)

  return (
    <section id="services" className="relative py-24 bg-gradient-to-b from-[#0a0a1a] to-[#0d0d24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section label */}
        <div
          className={`flex items-center justify-center gap-3 mb-4 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="h-px w-8 bg-blue-500/50" />
          <span className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em]">What We Offer</span>
          <div className="h-px w-8 bg-blue-500/50" />
        </div>

        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Everything Your Business Needs
          </h2>
          <p
            className={`text-gray-400 text-lg max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            A complete AI receptionist solution — we handle the setup, you get the results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
