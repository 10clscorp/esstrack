import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import esstrackLogo from '../assets/images/esstrack-logo.png'
import QuickQuoteModal from './QuickQuoteModal.jsx'

export default function ESSTrackSubNav() {
  const { pathname } = useLocation()
  const [quoteOpen, setQuoteOpen] = useState(false)

  const links = [
    { to: '/', label: 'Overview' },
    { to: '/packages', label: 'Packages & Pricing' },
    { to: '/hardware', label: 'Hardware Specs' },
    { to: '/stories', label: 'Recovery Cases' },
    { to: '/contact', label: 'Contact & Inquiries' },
  ]

  return (
    <div className="bg-white border-b border-line sticky top-0 z-30 shadow-xs">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 h-[72px]">
          {/* Brand Logo */}
          <div className="flex items-center shrink-0">
            <Link
              to="/"
              className="flex items-center py-1 transition-opacity hover:opacity-90"
              title="ESS-Track Vehicle Tracking Solutions"
            >
              <img
                src={esstrackLogo}
                alt="ESS-Track Vehicle Tracking Solutions"
                className="h-11 sm:h-12 md:h-[54px] w-auto object-contain"
              />
            </Link>
          </div>

          {/* Links (horizontally scrollable on narrow mobile screens) */}
          <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-1 min-w-0">
            {links.map((link) => {
              const isActive = pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3 py-1.5 rounded-[8px] text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${isActive
                      ? 'bg-sky-soft text-electric font-bold'
                      : 'text-ink2 hover:text-ink hover:bg-paper'
                    }`}
                >
                  {link.label}
                </Link>
              )
            })}

            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="inline-flex items-center gap-1.5 font-display font-bold text-[13px] px-3.5 py-1.5 rounded-[8px] bg-sky-soft hover:bg-electric text-electric hover:text-white border border-electric/20 transition-all shadow-2xs ml-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Get Quote
            </button>

            <Link
              to="/packages"
              className="hidden lg:inline-flex items-center font-display font-bold text-[13px] px-4 py-1.5 rounded-[8px] bg-electric hover:bg-electric-dark text-white transition-colors shadow-xs ml-1 whitespace-nowrap shrink-0"
            >
              Book Tracker
            </Link>
          </nav>
        </div>
      </div>

      <QuickQuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  )
}
