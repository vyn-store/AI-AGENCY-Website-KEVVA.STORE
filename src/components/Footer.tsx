const footerLinks = [
  {
    heading: 'Navigate',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Industries', href: '#industries' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    heading: 'Contact',
    links: [
      { label: 'kirkkodre@gmail.com', href: 'mailto:kirkkodre@gmail.com' },
      { label: '0480 356 090', href: 'tel:0480356090' },
      { label: 'Book a Consultation', href: '#contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#0a0a1a] border-t border-gray-800/50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-3 mb-4">
              <img src="/logo.svg" alt="Kevva" className="w-9 h-9" />
              <span className="text-white font-bold text-xl">Kevva</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              We build custom AI receptionists for local businesses. Never miss a call, never lose a customer.
            </p>
          </div>

          {/* Link groups */}
          {footerLinks.map((group) => (
            <div key={group.heading}>
              <h4 className="text-white font-semibold mb-4">{group.heading}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Kevva. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Powered by AI. Built for your business.
          </p>
        </div>
      </div>
    </footer>
  )
}
