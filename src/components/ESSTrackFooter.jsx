import { Link } from 'react-router-dom'
import esstrackLogo from '../assets/images/esstrack-logo.png'

export default function ESSTrackFooter() {
  return (
    <footer className="bg-navy text-slate-300 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-3 mb-4 bg-white/95 px-3 py-1.5 rounded-lg">
            <img src={esstrackLogo} alt="ESS-Track" className="h-8 w-auto object-contain" />
          </Link>
          <p className="text-[13.5px] text-slate-400 leading-relaxed max-w-[420px]">
            PTA-licensed GPS vehicle tracking, 24/7 central SOC surveillance, stolen vehicle recovery coordination, and enterprise fleet telematics across Pakistan.
          </p>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-[13px] uppercase tracking-wider mb-4">Platform</h4>
          <ul className="space-y-2.5 text-[13.5px]">
            <li><Link className="hover:text-white transition-colors" to="/">Overview</Link></li>
            <li><Link className="hover:text-white transition-colors" to="/packages">Packages &amp; Pricing</Link></li>
            <li><Link className="hover:text-white transition-colors" to="/hardware">Hardware Specs</Link></li>
            <li><Link className="hover:text-white transition-colors" to="/stories">Recovery Cases</Link></li>
            <li><Link className="hover:text-white transition-colors" to="/contact">Contact &amp; Inquiries</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-[13px] uppercase tracking-wider mb-4">24/7 Control Room</h4>
          <ul className="space-y-2.5 text-[13.5px] text-slate-400">
            <li>Tel: 021-34330887-88</li>
            <li>WhatsApp: +92 334 2011104</li>
            <li>Email: info@esspl.com.pk</li>
            <li>Suite 201, Kawish Crown, Block 6 PECHS, Karachi</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-slate-400">
          <span>&copy; {new Date().getFullYear()} ESS-Track · Electronic Safety &amp; Security (Pvt.) Ltd.</span>
          <Link to="/admin" className="hover:text-white transition-colors">Admin Portal</Link>
        </div>
      </div>
    </footer>
  )
}
