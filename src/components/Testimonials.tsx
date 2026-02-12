import { Star, Quote } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const testimonials = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Owner',
    business: 'Bright Smile Dental',
    location: 'Sydney, NSW',
    initials: 'SM',
    color: 'from-blue-500 to-cyan-500',
    rating: 5,
    text: "We were missing about 30% of calls during lunch breaks and after hours. Since Kevva set up our AI receptionist, we haven't missed a single one. It books cleanings, answers insurance questions, and even handles emergency triage. Our front desk staff actually has time to focus on patients now.",
    metric: '30% more bookings',
  },
  {
    name: 'James Patel',
    role: 'Director',
    business: 'Patel Plumbing & Gas',
    location: 'Melbourne, VIC',
    initials: 'JP',
    color: 'from-purple-500 to-blue-500',
    rating: 5,
    text: "I'm a one-man operation most days, so I can't answer the phone when I'm under someone's house fixing pipes. Before Kevva, those missed calls were going straight to my competitors. Now the AI books the job, takes their details, and I just show up. Paid for itself in the first week.",
    metric: '12 extra jobs/month',
  },
  {
    name: 'Maria Santos',
    role: 'Manager',
    business: 'Luxe Hair Studio',
    location: 'Brisbane, QLD',
    initials: 'MS',
    color: 'from-cyan-500 to-teal-500',
    rating: 5,
    text: "Our stylists used to stop mid-cut to answer the phone. It was unprofessional and we were losing bookings when we couldn't pick up. The AI receptionist handles it all now — even rebooking cancellations. Our clients love that they can call anytime and actually get through.",
    metric: '40% fewer no-shows',
  },
  {
    name: 'Tom Nguyen',
    role: 'Owner',
    business: 'Nguyen Family Medical',
    location: 'Perth, WA',
    initials: 'TN',
    color: 'from-blue-500 to-indigo-500',
    rating: 5,
    text: "The multilingual support was the game-changer for us. Half our patients speak Vietnamese at home, and the AI handles both English and Vietnamese calls perfectly. We went from three missed calls a day to zero. The setup was completely hands-off — Kevva handled everything.",
    metric: 'Zero missed calls',
  },
  {
    name: 'Rachel Cooper',
    role: 'Principal',
    business: 'Cooper & Lane Real Estate',
    location: 'Gold Coast, QLD',
    initials: 'RC',
    color: 'from-indigo-500 to-purple-500',
    rating: 5,
    text: "In real estate, a missed call is a missed listing. Our AI receptionist qualifies leads, books appraisals, and sends me a summary before I even call them back. It sounds so natural that sellers have no idea they're talking to AI. Absolute must-have for any agency.",
    metric: '8 new listings/quarter',
  },
  {
    name: 'Daniel Kim',
    role: 'Owner',
    business: 'Iron House Gym',
    location: 'Adelaide, SA',
    initials: 'DK',
    color: 'from-teal-500 to-cyan-500',
    rating: 5,
    text: "We get heaps of calls about membership prices, class times, and PT availability. The AI handles all of it and books trial sessions on the spot. We've seen a solid jump in trial-to-member conversions because people get answers immediately instead of going to voicemail.",
    metric: '25% more sign-ups',
  },
]

export default function Testimonials() {
  const { ref, isInView } = useInView(0.05)

  return (
    <section id="reviews" className="relative py-24 bg-gradient-to-b from-[#0d0d24] to-[#0a0a1a] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-purple-500/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section label */}
        <div
          className={`flex items-center justify-center gap-3 mb-4 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="h-px w-8 bg-blue-500/50" />
          <span className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em]">Testimonials</span>
          <div className="h-px w-8 bg-blue-500/50" />
        </div>

        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Trusted by Local{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Businesses
            </span>
          </h2>
          <p
            className={`text-gray-400 text-lg max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            See what business owners are saying about their AI receptionist.
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`gradient-card p-6 group transition-all duration-500 hover:scale-[1.02] ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: isInView ? `${200 + i * 100}ms` : '0ms', transitionDuration: '700ms' }}
            >
              <div className="relative z-10">
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-blue-500/20 mb-4" />

                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Review text */}
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  "{t.text}"
                </p>

                {/* Metric badge */}
                <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1 mb-5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-emerald-400 text-xs font-medium">{t.metric}</span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-800/50">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0`}>
                    <span className="text-white text-xs font-bold">{t.initials}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-white text-sm font-medium">{t.name}</p>
                    <p className="text-gray-500 text-xs truncate">
                      {t.role}, {t.business} — {t.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary stats */}
        <div
          className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: isInView ? '900ms' : '0ms' }}
        >
          {[
            { value: '50+', label: 'Businesses Served' },
            { value: '98%', label: 'Client Retention' },
            { value: '10,000+', label: 'Calls Handled' },
            { value: '4.9/5', label: 'Average Rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-gray-500 text-xs mt-1 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
