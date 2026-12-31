import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Reveal, { RevealLines, Line } from '../components/Reveal.jsx'
import ParallaxImage from '../components/ParallaxImage.jsx'
import ESSTrackSubNav from '../components/ESSTrackSubNav.jsx'
import ESSTrackVideoScrub from '../components/ESSTrackVideoScrub.jsx'
import ESSTrackChatbot from '../components/ESSTrackChatbot.jsx'
import { CheckCircle2, ArrowRight, ShieldCheck, MapPin, Bell, Clock, Smartphone, Radio, Cpu, Wifi, Lock, Award } from 'lucide-react'

function CheckItem({ children }) {
  return (
    <li className="flex gap-3">
      <span className="w-5 h-5 shrink-0 rounded-full flex items-center justify-center mt-0.5 bg-sky-soft text-electric">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5"><polyline points="20 6 9 17 4 12" /></svg>
      </span>
      <span className="text-[15px] text-ink2">{children}</span>
    </li>
  )
}

export default function ESSTrackHome() {
  const [packages, setPackages] = useState([])
  const [activeInfra, setActiveInfra] = useState(0)
  const [whoTab, setWhoTab] = useState('mission')
  const whoSectionRef = useRef(null)
  const whoCardRef = useRef(null)
  const whoImgRef = useRef(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.from('.who-stagger', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: whoSectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })

      if (whoImgRef.current) {
        gsap.fromTo(
          whoImgRef.current,
          { scale: 1.1, y: 24 },
          {
            scale: 1,
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: whoSectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        )
      }
    }, whoSectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!whoCardRef.current) return
    gsap.fromTo(
      whoCardRef.current,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.38, ease: 'power3.out' }
    )
  }, [whoTab])

  const infraNodes = [
    {
      title: 'Satellite GNSS Telemetry',
      metric: '99.98% Uptime',
      desc: 'Military-grade multi-constellation GNSS receivers deliver sub-5-meter positioning even in dense urban corridors.',
      icon: Radio,
    },
    {
      title: 'Dual-SIM Cellular Failover',
      metric: 'Zero Blind Spots',
      desc: 'Automated multi-network roaming SIMs switch carriers seamlessly across highways, motorways, and remote routes.',
      icon: Wifi,
    },
    {
      title: 'Non-Volatile Blackbox Buffer',
      metric: '10,000+ Waypoints',
      desc: 'Onboard flash memory stores route telemetry during signal drops and syncs automatically once connectivity returns.',
      icon: Cpu,
    },
    {
      title: 'Remote Engine Immobilizer',
      metric: '< 3s Command',
      desc: 'Encrypted GSM/GPRS cut-off relays allow authorized SOC operators to safely immobilize stolen vehicles.',
      icon: Lock,
    },
  ]

  const whoTabs = {
    mission: {
      heading: 'Built for Pakistan’s Roads & Security Realities',
      body: 'ESS-Track is a PTA-licensed and SECP-registered vehicle telematics and recovery operator with over a decade of field-proven experience. We combine ruggedized GPS hardware with human-staffed 24/7 command centers to protect personal vehicles and commercial fleets nationwide.',
      stat: '10+ Years',
      statLabel: 'Field Operations',
    },
    soc: {
      heading: '24/7 Central Security Operations Center',
      body: 'Our central SOC monitors live telemetry, anti-tamper alerts, and geo-fence breaches around the clock. When an unauthorized event occurs, our rapid-response dispatchers coordinate directly with vehicle owners and law enforcement.',
      stat: '24 / 7 / 365',
      statLabel: 'Live Human Monitoring',
    },
    recovery: {
      heading: 'Proven Nationwide Recovery Track Record',
      body: 'From Karachi to Lahore, Islamabad, and major motorway corridors, ESS-Track’s combination of battery-tamper detection, concealed installation, and instant engine cut-off has enabled rapid recovery across thousands of deployments.',
      stat: 'Nationwide',
      statLabel: 'Pakistan Coverage',
    },
  }

  useEffect(() => {
    fetch('/api/v1/esstrack/packages')
      .then(r => r.json())
      .then(d => {
        if (d.packages) setPackages(d.packages.filter(p => p.plan_type === 'rental').slice(0, 3))
      })
      .catch(() => { })
  }, [])

  return (
    <div className="esstrack-theme bg-white text-ink2 font-sans selection:bg-electric selection:text-white">
      <PageHero
        video="/videos/fleet-tracker-highway.mp4"
        crumb="ESS-Track"
        title="Pakistan's largest and most reliable telemetry and recovery solution"
        lede="Vehicle tracking and fleet management"
        badges={['PTA Licensed Operator', 'SECP Registered', '24/7 Karachi SOC', '10+ Years in Field']}
      />

      <ESSTrackSubNav />

      {/* Banner 1: ESS-Track Fleet Tracking & Monitoring */}
      <section className="w-full bg-black border-b border-line">
        <div className="max-w-[1440px] mx-auto">
          <img
            src="/img/banner1.jpg"
            alt="ESS Track — Fleet Tracking / Monitoring"
            className="w-full h-auto block"
          />
        </div>
      </section>

      {/* SECTION 1: State-of-the-Art Technology & Tracking Infrastructure */}
      <section className="py-20 bg-paper border-b border-line overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6">
          <Reveal>
            <div className="max-w-[780px] mb-12">
              <span className="inline-block text-[12px] font-bold tracking-[0.16em] uppercase text-electric mb-3">
                01 · State-of-the-Art Infrastructure
              </span>
              <h2 className="font-display font-extrabold tracking-[-0.025em] leading-[1.08] text-[clamp(1.9rem,3.4vw,2.75rem)] text-ink mb-4">
                State-of-the-art tracking technology &amp; resilient telemetry infrastructure.
              </h2>
              <p className="text-[16px] text-ink2 leading-relaxed">
                Engineered from the ground up with multi-network roaming SIMs, encrypted command relays, and 24/7 central SOC infrastructure. Select any node below to inspect the architecture.
              </p>
            </div>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {infraNodes.map((node, idx) => {
                const Icon = node.icon
                const isSelected = activeInfra === idx
                return (
                  <Reveal key={node.title} delay={idx * 0.08}>
                    <button
                      type="button"
                      onClick={() => setActiveInfra(idx)}
                      className={`w-full h-full text-left p-6 rounded-[20px] border transition-all duration-300 cursor-pointer flex flex-col justify-between ${isSelected
                          ? 'bg-white border-electric shadow-[0_20px_45px_-15px_rgba(14,165,233,0.28)] -translate-y-1'
                          : 'bg-white/80 border-line hover:border-electric/40 hover:-translate-y-0.5 shadow-xs'
                        }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-300 ${isSelected ? 'bg-electric text-white' : 'bg-sky-soft text-electric'}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-soft text-electric">
                            {node.metric}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-[17px] text-ink mb-2">{node.title}</h3>
                        <p className="text-[13.5px] text-mute leading-relaxed">{node.desc}</p>
                      </div>
                    </button>
                  </Reveal>
                )
              })}
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.15} className="h-full">
                <div className="h-full rounded-[22px] bg-white border border-line p-8 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.12)] flex flex-col justify-between relative overflow-hidden transition-all duration-300">
                  <div>
                    <h3 className="font-display font-extrabold text-[24px] text-ink mb-3">
                      {infraNodes[activeInfra].title}
                    </h3>
                    <p className="text-[15px] text-ink2 leading-relaxed mb-6">
                      {infraNodes[activeInfra].desc}
                    </p>
                  </div>
                  <div className="pt-6 border-t border-line flex items-center justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-mute font-bold block">Performance</span>
                      <strong className="font-display text-[22px] text-electric">{infraNodes[activeInfra].metric}</strong>
                    </div>
                    <Link
                      to="/hardware"
                      className="inline-flex items-center gap-2 font-display font-bold text-[13.5px] px-4 py-2.5 rounded-xl bg-sky-soft hover:bg-electric text-electric hover:text-white transition-all duration-300"
                    >
                      Hardware Specs <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Who We Are — ESS-Track */}
      <section ref={whoSectionRef} className="py-24 bg-paper border-b border-line overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-2 gap-6 md:gap-12 items-center">
          <div className="space-y-6">
            <div className="who-stagger">
              <span className="inline-block text-[12px] font-bold tracking-[0.18em] uppercase text-amber-600">
                Who We Are
              </span>
              <h2 className="font-serif font-black tracking-[-0.03em] leading-[1.05] text-[clamp(2.3rem,4.2vw,3.4rem)] text-ink mt-2">
                Who We Are
              </h2>
              <p className="text-[17px] text-ink2 leading-relaxed mt-3">
                Pakistan’s dedicated telematics &amp; vehicle recovery partner.
              </p>
            </div>

            {/* Interactive Tabs */}
            <div className="who-stagger flex flex-wrap gap-2 pt-1">
                {[
                  { id: 'mission', label: 'Our Mission' },
                  { id: 'soc', label: '24/7 SOC' },
                  { id: 'recovery', label: 'Track Record' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setWhoTab(t.id)}
                    className={`px-4 py-2 rounded-xl text-[13.5px] font-display font-bold transition-all duration-200 cursor-pointer ${whoTab === t.id
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'bg-white text-ink2 hover:text-ink border border-line hover:border-amber-400'
                      }`}
                  >
                    {t.label}
                  </button>
                ))}
            </div>

            <div ref={whoCardRef} className="who-stagger p-7 rounded-[20px] bg-white border border-line space-y-3">
                <h3 className="font-display font-bold text-[18px] text-ink">{whoTabs[whoTab].heading}</h3>
                <p className="text-[15px] text-ink2 leading-relaxed">{whoTabs[whoTab].body}</p>
                <div className="pt-2 flex items-baseline gap-2.5">
                  <span className="font-display font-extrabold text-[24px] text-amber-600">{whoTabs[whoTab].stat}</span>
                  <span className="text-[12.5px] font-semibold text-mute uppercase tracking-wide">{whoTabs[whoTab].statLabel}</span>
                </div>
            </div>
          </div>

          <div className="who-stagger">
            <div className="relative rounded-[24px] overflow-hidden border border-line shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] bg-white">
              <div className="overflow-hidden">
                <img
                  ref={whoImgRef}
                  src="/img/soc-wall.jpg"
                  alt="ESS-Track Central Security Operations Center"
                  className="w-full h-auto block will-change-transform"
                />
              </div>
                <div className="p-5 bg-white border-t border-line flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Award className="w-5 h-5 text-amber-600" />
                    <span className="font-display font-bold text-[14px] text-ink">PTA Licensed &amp; SECP Registered</span>
                  </div>
                  <Link
                    to="/stories"
                    className="inline-flex items-center gap-1.5 text-[13px] font-display font-bold text-amber-600 hover:underline"
                  >
                    View Recovery Cases <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Existing Homepage Content */}

      {/* Overview Split with High-Res Imagery */}
      <section className="py-[90px] scroll-mt-24">
        <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <div className="relative">
              <ParallaxImage
                src="/img/soc-wall.jpg"
                alt="ESSPL Telematics SOC"
                className="rounded-[20px] shadow-[0_18px_50px_-12px_rgba(15,23,42,0.12)] aspect-[4/3]"
              />
              {/* Overlay Telemetry Pill / Portal Direct Link */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 p-3 sm:p-4 rounded-[14px] bg-white/95 backdrop-blur-md border border-line shadow-md flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <div>
                  <span className="text-[11px] text-slate-500 uppercase font-bold tracking-wide">Central Control Room</span>
                  <strong className="text-[14px] font-display text-ink block">Pakistan Telematics Operations</strong>
                </div>
                <a
                  href="https://esstrack.esspl.com.pk/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-display font-bold text-electric hover:text-white bg-sky-soft hover:bg-electric px-3.5 py-2 rounded-lg transition-all shadow-2xs shrink-0 cursor-pointer"
                  title="Direct Login to ESS-Track Web Fleet Command"
                >
                  <span>Portal Login</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="inline-block text-[12px] font-bold tracking-[0.16em] uppercase mb-4 text-electric">
                Fleet Telematics & Recovery
              </span>
            </Reveal>
            <RevealLines className="font-display font-extrabold tracking-[-0.02em] leading-[1.1] text-[clamp(1.8rem,3vw,2.5rem)] text-ink mb-5">
              Every asset, accounted for.
            </RevealLines>
            <Reveal delay={0.1}>
              <p className="text-mute text-[16px] mb-7 leading-relaxed">
                Operating under a formal PTA vehicle-tracking licence since 2009, ESS-Track provides enterprise visibility over prime movers, reefer trucks, corporate fleets, and private vehicles throughout Pakistan.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="space-y-3.5 mb-8">
                <CheckItem>Live GPS tracking with 5-second polling on European server software</CheckItem>
                <CheckItem>24/7 human-staffed Karachi Security Operations Center (SOC)</CheckItem>
                <CheckItem>Direct Police 15 and CPLC liaison for stolen asset recovery</CheckItem>
                <CheckItem>Opto-isolated remote starter cutoff relay for safe engine immobilization</CheckItem>
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/packages"
                  className="inline-flex font-display font-bold px-7 py-3.5 rounded-[10px] bg-electric hover:bg-electric-dark text-white shadow-[0_8px_20px_-6px_rgba(212,105,22,0.35)] transition-all hover:-translate-y-0.5 text-[14px]"
                >
                  View Packages & Pricing
                </Link>
                <Link
                  to="/hardware"
                  className="inline-flex font-display font-bold px-6 py-3.5 rounded-[10px] bg-white hover:bg-paper text-ink border border-line text-[14px] transition-colors"
                >
                  Hardware Specifications
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= SCROLL-DRIVEN VIDEO SCRUB SECTION ================= */}
      <ESSTrackVideoScrub />

      {/* Visual Image Grid: Capabilities */}
      <section className="py-[90px] bg-paper border-y border-line">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead
            eyebrow="Capabilities"
            title="Engineered for local road & cellular conditions."
            lede="Multi-network roaming SIMs, non-volatile memory, and military-grade GNSS receivers built to withstand heat and signal drops."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-[16px] bg-white border border-line overflow-hidden shadow-xs flex flex-col justify-between">
              <img src="/img/fleet-highway.jpg" alt="Fleet tracking" className="w-full h-48 object-cover" />
              <div className="p-7">
                <h3 className="font-display font-bold text-ink text-[18px] mb-2">Real-Time Street Mapping</h3>
                <p className="text-[14px] text-mute leading-relaxed">
                  Precise vehicle positioning on Google Maps with turn-by-turn route replay, live speed telemetry, and ignition detection.
                </p>
              </div>
            </div>

            <div className="rounded-[16px] bg-white border border-line overflow-hidden shadow-xs flex flex-col justify-between">
              <img src="/img/anti-tamper.jpg" alt="Anti-tamper fitting" className="w-full h-48 object-cover" />
              <div className="p-7">
                <h3 className="font-display font-bold text-ink text-[18px] mb-2">Proactive Anti-Tamper Alerts</h3>
                <p className="text-[14px] text-mute leading-relaxed">
                  Instant automated phone calls if power cables are cut, vehicle leaves city boundaries, or unauthorized ignition triggers.
                </p>
              </div>
            </div>

            <div className="rounded-[16px] bg-white border border-line overflow-hidden shadow-xs flex flex-col justify-between">
              <img src="/img/battery-tamper.jpg" alt="Battery tamper detection installation" className="w-full h-48 object-cover" />
              <div className="p-7">
                <h3 className="font-display font-bold text-ink text-[18px] mb-2">Battery Tamper Detection</h3>
                <p className="text-[14px] text-mute leading-relaxed">
                  Immediate alerts if main vehicle battery power is disconnected or tampered with, backed by internal reserve power.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Mobile App Mockup Section */}
      <section className="py-[80px] bg-white">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-2 gap-6 md:gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-block text-[12px] font-bold tracking-[0.16em] uppercase text-electric">
              Mobile App Experience
            </span>
            <h2 className="font-display font-extrabold tracking-[-0.02em] leading-[1.1] text-[clamp(1.8rem,3vw,2.5rem)] text-ink">
              Direct telemetry & control from your pocket.
            </h2>
            <p className="text-mute text-[16px] leading-relaxed">
              Available on iOS and Android, the ESS-Track mobile app gives owners and fleet dispatchers full commanding authority over their vehicles 24 hours a day.
            </p>

            <div className="space-y-3.5 pt-2">
              <CheckItem>Live map tracking with 5-second coordinate refreshes</CheckItem>
              <CheckItem>Emergency one-touch remote engine cutoff command</CheckItem>
              <CheckItem>Custom geofence perimeter drawing with instant notification</CheckItem>
              <CheckItem>Over-speeding audio alerts and trip logs with export</CheckItem>
            </div>

            <div className="pt-4">
              <Link
                to="/packages"
                className="inline-flex font-display font-bold px-7 py-3.5 rounded-[10px] bg-electric hover:bg-electric-dark text-white text-[14px] shadow-sm"
              >
                Choose a Package with Free Mobile App
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="relative max-w-[340px] p-3 rounded-[36px] bg-slate-900 shadow-2xl border-4 border-slate-800">
              <img
                src="/img/app-interface.png"
                alt="ESS-Track Mobile Application"
                className="w-full h-auto rounded-[28px] object-cover"
              />
              {/* Floating feature tag */}
              <div className="absolute -bottom-4 left-2 sm:-left-6 bg-white p-3.5 rounded-[14px] shadow-lg border border-line text-xs space-y-0.5">
                <span className="font-bold text-ink block font-display">Engine Cutoff Ready</span>
                <span className="text-emerald-700 text-[11.5px] font-semibold">Relay Online · Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Packages Strip */}
      <section className="py-[90px] bg-paper border-t border-line">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead
            eyebrow="Pricing"
            title="Transparent packages. Zero hidden fees."
            lede="Choose from starter tracking, European-standard gold plans, or comprehensive fleet packages."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`p-8 rounded-[16px] bg-white border flex flex-col justify-between transition-all shadow-xs hover:shadow-md ${pkg.popular ? 'border-electric ring-1 ring-electric/20' : 'border-line'
                  }`}
              >
                <div>
                  <span className="inline-block text-[11px] font-bold text-mute uppercase tracking-wider mb-2">
                    {pkg.popular ? 'Most Selected' : 'Rental Plan'}
                  </span>
                  <h3 className="font-display font-extrabold text-ink text-[20px]">{pkg.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-[32px] font-extrabold text-ink font-display tracking-tight">{pkg.price}</span>
                    <span className="text-[13px] text-mute">{pkg.unit || '/Total'}</span>
                  </div>

                  <div className="mt-6 pt-5 border-t border-line space-y-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-mute block">Includes</span>
                    {pkg.features?.slice(0, 5).map((f, i) => (
                      <div key={i} className="flex items-start gap-2 text-[13.5px] text-ink2">
                        <CheckCircle2 size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-line">
                  <Link
                    to="/packages"
                    className={`w-full py-3 rounded-[8px] font-display font-bold text-[13.5px] flex items-center justify-center gap-2 transition-colors ${pkg.popular
                      ? 'bg-electric hover:bg-electric-dark text-white'
                      : 'bg-paper hover:bg-slate-200 text-ink'
                      }`}
                  >
                    <span>View Plan & Book</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/packages"
              className="inline-flex font-display font-bold text-electric hover:underline text-[14px]"
            >
              Compare all 9 rental & device packages →
            </Link>
          </div>
        </div>
      </section>

      <ESSTrackChatbot />
    </div>
  )
}
