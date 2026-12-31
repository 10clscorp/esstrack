import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import {
  X,
  Car,
  Truck,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Phone,
  Mail,
  User,
  MapPin,
} from 'lucide-react'

const INQUIRY_TYPES = [
  { id: 'personal', label: 'Personal Vehicle', desc: 'Car, SUV, or Motorcycle', icon: Car },
  { id: 'fleet', label: 'Commercial Fleet', desc: '5+ Trucks, Vans, or Trailers', icon: Truck },
  { id: 'recovery', label: '24/7 Recovery & SOC', desc: 'Anti-tamper & engine cut-off', icon: ShieldCheck },
]

const PACKAGES = [
  { id: 'essential', name: 'Essential Track', desc: 'Live GPS tracking & route replay', tag: 'Popular' },
  { id: 'pro', name: 'Pro Recovery + Cut-off', desc: '24/7 SOC recovery & remote engine cut-off', tag: 'Recommended' },
  { id: 'fleet-custom', name: 'Enterprise Fleet', desc: 'Tailored multi-vehicle fleet telematics', tag: 'Fleet' },
]

export default function QuickQuoteModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    inquiryType: 'personal',
    vehicleCount: '1',
    city: 'Karachi',
    packageId: 'pro',
    name: '',
    phone: '',
    email: '',
    notes: '',
  })

  const backdropRef = useRef(null)
  const cardRef = useRef(null)
  const stepContentRef = useRef(null)
  const progressRef = useRef(null)

  // Entrance animation
  useEffect(() => {
    if (!isOpen) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' }
      )
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 28, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.4)' }
      )
    })
    return () => ctx.revert()
  }, [isOpen])

  // Step transition animation
  useEffect(() => {
    if (!isOpen || !stepContentRef.current) return
    gsap.fromTo(
      stepContentRef.current,
      { opacity: 0, x: 18 },
      { opacity: 1, x: 0, duration: 0.32, ease: 'power3.out' }
    )
    if (progressRef.current) {
      gsap.to(progressRef.current, {
        width: `${(step / 3) * 100}%`,
        duration: 0.4,
        ease: 'power2.inOut',
      })
    }
  }, [step, submitted, isOpen])

  // Escape key handler
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const handleClose = () => {
    if (!cardRef.current || !backdropRef.current) {
      onClose()
      return
    }
    gsap.to(cardRef.current, { opacity: 0, y: 16, scale: 0.96, duration: 0.2, ease: 'power2.in' })
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        setStep(1)
        setSubmitted(false)
        onClose()
      },
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const selectedType = INQUIRY_TYPES.find((t) => t.id === form.inquiryType)?.label || form.inquiryType
    const selectedPkg = PACKAGES.find((p) => p.id === form.packageId)?.name || form.packageId
    const subject = encodeURIComponent(`ESS-Track Quote Request — ${selectedType} (${form.vehicleCount})`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || 'N/A'}\nCity: ${form.city}\nInquiry Type: ${selectedType}\nVehicles: ${form.vehicleCount}\nPreferred Plan: ${selectedPkg}\nNotes: ${form.notes || 'None'}`
    )
    window.location.href = `mailto:info@esspl.com.pk?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  if (!isOpen) return null

  return (
    <div
      ref={backdropRef}
      onClick={(e) => e.target === backdropRef.current && handleClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-sm p-4"
    >
      <div
        ref={cardRef}
        className="relative w-full max-w-[920px] rounded-[26px] bg-white border border-line shadow-[0_32px_80px_-15px_rgba(15,23,42,0.25)] overflow-hidden font-sans text-ink"
      >
        {/* Subtle Website-Themed Ambient Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-blue-100/50 blur-3xl" />

        {/* Top Animated Progress Bar */}
        {!submitted && (
          <div className="h-2 w-full bg-amber-100 relative z-10">
            <div
              ref={progressRef}
              className="h-full bg-amber-600 rounded-r-full"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}

        {/* Header */}
        <div className="relative z-10 px-8 pt-6 pb-5 border-b border-line bg-white flex items-center justify-between">
          <div>
            <h3 className="font-display font-extrabold text-ink text-[24px] tracking-[-0.02em] leading-tight">
              {submitted ? 'Quote Request Received' : 'Request a Custom Quote'}
            </h3>
            {!submitted && (
              <p className="text-[13.5px] text-mute mt-1">
                Step {step} of 3 — Instant callback within 15 minutes
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-2.5 rounded-xl text-mute hover:text-ink hover:bg-sky-soft transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div ref={stepContentRef} className="relative z-10 p-8 sm:p-10">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="font-display font-extrabold text-ink text-[24px]">
                Thank you, {form.name || 'Valued Customer'}!
              </h4>
              <p className="text-[15px] text-ink2 max-w-[440px] mx-auto leading-relaxed">
                Your quote request for <strong className="text-electric">{form.vehicleCount}</strong>{' '}
                {form.inquiryType === 'fleet' ? 'fleet vehicle(s)' : 'vehicle(s)'} in{' '}
                <strong className="text-electric">{form.city}</strong> has been routed to our Pakistan Telematics Operations team.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center font-display font-bold text-[14px] px-7 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white transition-all shadow-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="space-y-4">
                  <label className="block text-[13px] font-bold text-electric uppercase tracking-wider">
                    1. Select Inquiry Type
                  </label>
                  <div className="grid gap-3">
                    {INQUIRY_TYPES.map((item) => {
                      const Icon = item.icon
                      const active = form.inquiryType === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setForm({ ...form, inquiryType: item.id })}
                          className={`flex items-center gap-4 p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                            active
                              ? 'border-amber-600 bg-amber-50/70 shadow-xs scale-[1.01]'
                              : 'border-line bg-white hover:border-amber-400 hover:bg-paper'
                          }`}
                        >
                          <div
                            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                              active
                                ? 'bg-amber-600 text-white shadow-xs'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <div className="font-display font-bold text-[15.5px] text-ink">{item.label}</div>
                            <div className="text-[13px] text-mute">{item.desc}</div>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                              active ? 'border-electric bg-electric' : 'border-slate-300'
                            }`}
                          >
                            {active && <div className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-[12.5px] font-semibold text-ink2 mb-1.5">Vehicles</label>
                      <select
                        value={form.vehicleCount}
                        onChange={(e) => setForm({ ...form, vehicleCount: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl border border-line bg-white text-[14px] text-ink focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/15"
                      >
                        <option value="1">1 Vehicle</option>
                        <option value="2-5">2 – 5 Vehicles</option>
                        <option value="6-20">6 – 20 Vehicles</option>
                        <option value="20+">20+ Fleet</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[12.5px] font-semibold text-ink2 mb-1.5">City</label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-electric absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          placeholder="Karachi, Lahore..."
                          className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-line bg-white text-[14px] text-ink placeholder:text-mute focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/15"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <label className="block text-[13px] font-bold text-electric uppercase tracking-wider">
                    2. Choose Preferred Plan
                  </label>
                  <div className="grid gap-3">
                    {PACKAGES.map((pkg) => {
                      const active = form.packageId === pkg.id
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setForm({ ...form, packageId: pkg.id })}
                          className={`flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                            active
                              ? 'border-amber-600 bg-amber-50/70 shadow-xs scale-[1.01]'
                              : 'border-line bg-white hover:border-amber-400 hover:bg-paper'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2.5">
                              <span className="font-display font-bold text-[15.5px] text-ink">{pkg.name}</span>
                              <span className="text-[10.5px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-electric/10 text-electric">
                                {pkg.tag}
                              </span>
                            </div>
                            <div className="text-[13px] text-mute mt-1">{pkg.desc}</div>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              active ? 'border-electric bg-electric' : 'border-slate-300'
                            }`}
                          >
                            {active && <div className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <label className="block text-[13px] font-bold text-electric uppercase tracking-wider">
                    3. Your Contact Details
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-electric absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full Name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-line bg-white text-[14px] text-ink placeholder:text-mute focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/15"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-electric absolute left-3.5 top-3.5" />
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Phone / WhatsApp (e.g. 0300-1234567)"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-line bg-white text-[14px] text-ink placeholder:text-mute focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/15"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-electric absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Email Address (Optional)"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-line bg-white text-[14px] text-ink placeholder:text-mute focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/15"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Vehicle make/model or special requirements..."
                    className="w-full px-4 py-3 rounded-xl border border-line bg-white text-[14px] text-ink placeholder:text-mute focus:outline-none focus:border-electric focus:ring-2 focus:ring-electric/15 resize-none"
                  />
                </div>
              )}

              {/* Footer Actions */}
              <div className="mt-7 pt-5 border-t border-line flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink2 hover:text-ink px-4 py-2.5 rounded-xl hover:bg-paper transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    className="inline-flex items-center gap-2 font-display font-bold text-[14.5px] px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white transition-all shadow-sm hover:shadow cursor-pointer"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 font-display font-bold text-[14.5px] px-7 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white transition-all shadow-sm hover:shadow cursor-pointer"
                  >
                    Request Quote
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
