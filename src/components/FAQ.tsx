import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { useInView } from '../hooks/useInView'

const faqs = [
  {
    question: 'How does it work?',
    answer: 'We set up a custom AI receptionist trained specifically on your business. When customers call your number, the AI answers, handles their questions, provides information, and books appointments — just like a real receptionist would. You get transcripts and summaries of every call.',
  },
  {
    question: 'How much does it cost?',
    answer: "Pricing depends on your call volume, business type, and specific needs. We put together a custom quote for every business. Book a free consultation and we'll walk you through exactly what it would cost for your situation — no obligations.",
  },
  {
    question: 'Can it handle multiple languages?',
    answer: 'Yes! Our AI speaks over 16 languages fluently, including English, Spanish, French, Arabic, Mandarin, Hindi, and more. If you serve a multilingual community, your AI receptionist can switch languages naturally during a call.',
  },
  {
    question: "What happens if the AI can't answer something?",
    answer: "If the AI encounters a question outside its training or something that requires a human, it politely takes the caller's details and forwards the message to you immediately via text or email. You'll never miss important information.",
  },
  {
    question: 'How long does setup take?',
    answer: "Most businesses are fully up and running within 48 hours. We handle the entire setup — from training the AI on your business to configuring call forwarding. You don't need any technical skills at all.",
  },
  {
    question: 'Do I need to change my phone number?',
    answer: "No. We set up call forwarding from your existing business number, so your customers call the same number they've always used. Nothing changes on their end — they just get a much better experience.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { ref, isInView } = useInView(0.1)

  return (
    <section id="faq" className="relative py-24 bg-gradient-to-b from-[#0d0d24] to-[#0a0a1a]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section label */}
        <div
          className={`flex items-center justify-center gap-3 mb-4 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="h-px w-8 bg-blue-500/50" />
          <span className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em]">FAQ</span>
          <div className="h-px w-8 bg-blue-500/50" />
        </div>

        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Common Questions
          </h2>
          <p
            className={`text-gray-400 text-lg transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Everything you need to know before getting started.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className={`gradient-card overflow-visible transition-all duration-500 ${
                  isOpen ? '' : ''
                } ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: isInView ? `${200 + i * 60}ms` : '0ms' }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left relative z-10"
                >
                  <span className={`font-medium pr-4 transition-colors duration-300 ${isOpen ? 'text-blue-400' : 'text-white'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    isOpen
                      ? 'bg-blue-500/20 text-blue-400 rotate-0'
                      : 'bg-gray-800 text-gray-400'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                <div
                  className="overflow-hidden transition-all duration-400 ease-in-out"
                  style={{ maxHeight: isOpen ? '300px' : '0px' }}
                >
                  <p className="px-6 pb-5 text-gray-400 leading-relaxed text-sm relative z-10">{faq.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
