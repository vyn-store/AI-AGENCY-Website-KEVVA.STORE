import {
  Scissors,
  UtensilsCrossed,
  Stethoscope,
  Dumbbell,
  Wrench,
  Heart,
  Building2,
} from 'lucide-react'
import { useInView } from '../hooks/useInView'

const industries = [
  { icon: Scissors, name: 'Hair & Beauty Salons', description: 'Appointment booking, service enquiries, and after-hours scheduling.' },
  { icon: UtensilsCrossed, name: 'Restaurants & Cafes', description: 'Reservations, menu questions, hours, and special event bookings.' },
  { icon: Stethoscope, name: 'Dental Practices', description: 'Patient scheduling, treatment questions, and emergency triage.' },
  { icon: Dumbbell, name: 'Gyms & Fitness', description: 'Class bookings, membership enquiries, and personal training sessions.' },
  { icon: Wrench, name: 'Trades & HVAC', description: 'Emergency calls, service scheduling, and quote requests 24/7.' },
  { icon: Heart, name: 'Medical Practices', description: 'Patient scheduling, prescription refills, and after-hours support.' },
  { icon: Building2, name: 'Real Estate', description: 'Property enquiries, inspection bookings, and lead qualification.' },
]

export default function Industries() {
  const { ref, isInView } = useInView(0.1)

  return (
    <section id="industries" className="relative py-24 bg-gradient-to-b from-[#0d0d24] to-[#0a0a1a] overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-800/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section label */}
        <div
          className={`flex items-center justify-center gap-3 mb-4 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="h-px w-8 bg-blue-500/50" />
          <span className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em]">Industries</span>
          <div className="h-px w-8 bg-blue-500/50" />
        </div>

        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Built for Your Industry
          </h2>
          <p
            className={`text-gray-400 text-lg max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            If your business takes phone calls, we can automate it.
          </p>
        </div>

        {/* Top row: 4 items */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {industries.slice(0, 4).map((industry, i) => {
            const Icon = industry.icon
            return (
              <div
                key={industry.name}
                className={`gradient-card p-6 group cursor-default hover:scale-[1.02] transition-all duration-500 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: isInView ? `${200 + i * 80}ms` : '0ms', transitionDuration: '700ms' }}
              >
                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 text-blue-400 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-1 group-hover:text-blue-400 transition-colors duration-300">
                    {industry.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{industry.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom row: 3 items centered */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {industries.slice(4).map((industry, i) => {
            const Icon = industry.icon
            return (
              <div
                key={industry.name}
                className={`gradient-card p-6 group cursor-default hover:scale-[1.02] transition-all duration-500 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: isInView ? `${520 + i * 80}ms` : '0ms', transitionDuration: '700ms' }}
              >
                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 text-blue-400 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-1 group-hover:text-blue-400 transition-colors duration-300">
                    {industry.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{industry.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
