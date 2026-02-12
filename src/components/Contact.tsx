import { useState } from 'react'
import { Mail, Phone, Clock, CheckCircle2, ArrowRight } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const businessTypes = [
  'Hair & Beauty Salon',
  'Restaurant / Cafe',
  'Dental Practice',
  'Gym / Fitness',
  'Trades / HVAC',
  'Medical Practice',
  'Real Estate',
  'Other',
]

export default function Contact() {
  const { ref, isInView } = useInView(0.1)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className="relative py-24 bg-[#0d0d24] overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section label */}
        <div
          className={`flex items-center justify-center gap-3 mb-4 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="h-px w-8 bg-blue-500/50" />
          <span className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em]">Get Started</span>
          <div className="h-px w-8 bg-blue-500/50" />
        </div>

        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Ready to Stop{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Missing Calls?
            </span>
          </h2>
          <p
            className={`text-gray-400 text-lg max-w-2xl mx-auto transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Book a free consultation and we'll show you exactly how AI can work for your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Form */}
          <div
            className={`lg:col-span-3 transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {submitted ? (
              <div className="gradient-card p-[1px] rounded-2xl h-full">
                <div className="bg-[#0c0c20]/95 rounded-2xl p-12 text-center h-full flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">We'll Be in Touch!</h3>
                  <p className="text-gray-400 leading-relaxed max-w-sm">
                    Thanks for reaching out. We typically respond within 2 hours during business hours. Talk soon!
                  </p>
                </div>
              </div>
            ) : (
              <div className="gradient-card p-[1px] rounded-2xl">
                <form onSubmit={handleSubmit} className="bg-[#0c0c20]/95 rounded-2xl p-6 md:p-8">
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5 font-medium">Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/25 transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5 font-medium">Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/25 transition-all"
                        placeholder="you@business.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5 font-medium">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/25 transition-all"
                        placeholder="Your phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5 font-medium">Business Type</label>
                      <select
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/25 transition-all appearance-none"
                      >
                        <option value="" className="bg-gray-900 text-gray-400">Select your industry</option>
                        {businessTypes.map((type) => (
                          <option key={type} value={type} className="bg-gray-900">{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm text-gray-400 mb-1.5 font-medium">Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/25 transition-all resize-none"
                      placeholder="Tell us about your business and what you're looking for..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-xl text-base font-semibold hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] hover:scale-[1.02] transition-all duration-300 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                    <span className="relative">Book My Free Consultation</span>
                    <ArrowRight className="relative w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Contact info */}
          <div
            className={`lg:col-span-2 transition-all duration-700 delay-300 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">Get in Touch Directly</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Prefer to reach out directly? No problem. Send us an email or give us a call.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href="mailto:kirkkodre@gmail.com"
                  className="gradient-card flex items-center gap-4 p-4 group hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="relative z-10 w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-xs text-gray-500 font-medium">Email</p>
                    <p className="text-white text-sm">kirkkodre@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:0480356090"
                  className="gradient-card flex items-center gap-4 p-4 group hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="relative z-10 w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-xs text-gray-500 font-medium">Phone</p>
                    <p className="text-white text-sm">0480 356 090</p>
                  </div>
                </a>

                <div className="gradient-card flex items-center gap-4 p-4">
                  <div className="relative z-10 w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-xs text-gray-500 font-medium">Response Time</p>
                    <p className="text-white text-sm">Within 2 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
