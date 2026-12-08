import { useState, useEffect } from 'react'
import PageHero from '../components/PageHero.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ESSTrackSubNav from '../components/ESSTrackSubNav.jsx'
import SLABookingModal from '../components/SLABookingModal.jsx'
import ESSTrackChatbot from '../components/ESSTrackChatbot.jsx'
import { Check, ArrowRight, Star } from 'lucide-react'

const FALLBACK_PACKAGES = [
  {
    id: 'rental-silver',
    plan_type: 'rental',
    badge: 'Starter',
    name: 'Basic / Silver',
    price: 'PKR 14,500',
    unit: '/Total',
    popular: 0,
    breakdown: [
      ['VTU Unit', 'PKR 0'],
      ['Installation', 'PKR 2,500'],
      ['Connection Fee', 'PKR 1,000'],
      ['Commissioning', 'PKR 1,000'],
      ['Annual Monitoring', 'PKR 10,000']
    ],
    features: [
      '24/7 Control Room Monitoring',
      'Call on Geo Fence Alerts',
      'Vehicle Recovery Help (Police)',
      'System Upgrades Included',
      'Remote Vehicle Shutdown',
      'Data SIM & Cellular Plan Included'
    ]
  },
  {
    id: 'rental-gold',
    plan_type: 'rental',
    badge: 'Most Popular',
    name: 'Standard / Gold',
    price: 'PKR 18,500',
    unit: '/Total',
    popular: 1,
    breakdown: [
      ['VTU Unit', 'PKR 0'],
      ['Installation', 'PKR 2,500'],
      ['Connection Fee', 'PKR 2,000'],
      ['Commissioning', 'PKR 2,000'],
      ['Annual Monitoring', 'PKR 12,000']
    ],
    features: [
      'All Silver Features Included',
      'European Technology Software Platform',
      'Live Telematics Status on Map',
      'Mileage & Trip Registration',
      'Engine ON/OFF Alerts',
      '30 Days Data Cloud History',
      'Mobile Application for iOS & Android (FREE)'
    ]
  },
  {
    id: 'rental-platinum',
    plan_type: 'rental',
    badge: 'Advanced Security',
    name: 'Premium / Platinum',
    price: 'PKR 35,000',
    unit: '/Total',
    popular: 0,
    breakdown: [
      ['VTU (with Microphone)', 'PKR 15,500'],
      ['Installation', 'PKR 2,500'],
      ['Connection Fee', 'PKR 2,000'],
      ['Commissioning', 'PKR 2,000'],
      ['Annual Monitoring', 'PKR 13,000']
    ],
    features: [
      'All Gold Features Included',
      'In-Cabin Voice Monitoring Microphone',
      'Automated Alert Calls on Bonnet Open',
      'Automated Alert Calls on Engine ON',
      'Direct Customer Remote Engine Shutdown',
      'Preventive Maintenance Reminders',
      'Dedicated VIP Account Manager'
    ]
  },
  {
    id: 'rental-fleet',
    plan_type: 'rental',
    badge: 'Commercial Fleet',
    name: 'Corporate Fleet',
    price: 'PKR 18,500',
    unit: '/Vehicle',
    popular: 0,
    breakdown: [
      ['Multi-Vehicle Fleet Unit', 'PKR 0'],
      ['On-Site Installation', 'PKR 2,500'],
      ['Enterprise Setup', 'PKR 4,000'],
      ['Annual Fleet Monitoring', 'PKR 12,000']
    ],
    features: [
      '100+ Vehicles Enterprise Dashboard',
      'Cold-Chain / Reefer Truck Integration',
      'Live Temperature Telemetry Support',
      'SLA-Backed 99.9% Uptime Guarantee',
      'Custom Fleet Reports & ERP API',
      'Priority Technical Help Desk',
      'Full Driver & Dispatcher Staff Training'
    ]
  },
  {
    id: 'device-silver',
    plan_type: 'device',
    badge: 'Lifetime Device',
    name: 'Basic / Silver',
    price: 'PKR 27,000',
    unit: '/Total',
    popular: 0,
    breakdown: [
      ['VTU Device Ownership', 'PKR 13,000'],
      ['Heavy Duty Backup Battery 12v', 'PKR 1,500'],
      ['Installation Fee', 'PKR 2,500'],
      ['Annual Monitoring Package', 'PKR 8,000'],
      ['Commissioning', 'PKR 2,000']
    ],
    features: [
      'Permanent Hardware Ownership',
      '24/7 Control Room Surveillance',
      'Geo-fence In/Out Alerts',
      'Police Recovery Assistance',
      'Remote Vehicle Shutdown Relay',
      'Pre-configured Cellular Data SIM'
    ]
  },
  {
    id: 'device-gold',
    plan_type: 'device',
    badge: 'Popular Choice',
    name: 'Standard / Gold',
    price: 'PKR 31,000',
    unit: '/Total',
    popular: 1,
    breakdown: [
      ['VTU Device Ownership', 'PKR 13,000'],
      ['Backup Battery 12v', 'PKR 1,500'],
      ['Annual Monitoring', 'PKR 10,000'],
      ['Installation & Setup', 'PKR 6,500']
    ],
    features: [
      'Permanent Hardware Ownership',
      'All Silver Features Included',
      'European Software Engine Access',
      'Live Real-Time Map Position',
      'Engine Start & Stop Push Alerts',
      '30-Day Trip Playback & Speed Charts',
      'Mobile App (Android & iOS)'
    ]
  },
  {
    id: 'device-platinum',
    plan_type: 'device',
    badge: 'Ultimate Hardware',
    name: 'Premium / Platinum',
    price: 'PKR 36,500',
    unit: '/Total',
    popular: 0,
    breakdown: [
      ['VTU with Mic Hardware', 'PKR 15,500'],
      ['Backup Battery 12v', 'PKR 1,500'],
      ['Annual Monitoring', 'PKR 11,000'],
      ['Installation & Commissioning', 'PKR 8,500']
    ],
    features: [
      'Permanent Hardware Ownership',
      'All Gold Features Included',
      'Cabin Audio Listening Capability',
      'Instant Auto Alerts on Unscheduled Ignition',
      'Direct Engine Kill from Mobile App',
      'Dedicated Technical Specialist'
    ]
  },
  {
    id: 'device-fleet',
    plan_type: 'device',
    badge: 'Bulk Purchase',
    name: 'Corporate Fleet',
    price: 'PKR 33,000',
    unit: '/Vehicle',
    popular: 0,
    breakdown: [
      ['Commercial VTU Unit', 'PKR 13,000'],
      ['Backup Battery 12v', 'PKR 1,500'],
      ['Annual Fleet Monitoring', 'PKR 12,000'],
      ['Installation & Setup', 'PKR 6,500']
    ],
    features: [
      'Permanent Hardware Ownership',
      'Full Enterprise Fleet Control',
      'Multi-User Role Permissions',
      'Temperature Sensor Compatibility',
      'Automated Geofence Dispatch Alerts',
      'Quarterly Health Inspection'
    ]
  },
  {
    id: 'device-self',
    plan_type: 'device',
    badge: 'Zero Monitoring Fee',
    name: 'Self-Monitoring',
    price: 'PKR 25,000',
    unit: '/Total',
    popular: 0,
    breakdown: [
      ['VTU Device Ownership', 'PKR 13,000'],
      ['Backup Battery 12v', 'PKR 1,500'],
      ['Professional Installation', 'PKR 2,500'],
      ['Annual Server Hosting & SIM', 'PKR 8,000']
    ],
    features: [
      'Direct Mobile App Control Only',
      'No Central Control Room Interventions',
      'European Server Tracking Technology',
      'Instant Relay Engine Cutoff by Owner',
      'SMS & Push Notifications',
      'Ideal for Personal & Family Vehicles'
    ]
  }
]

const FALLBACK_ADDONS = [
  {
    id: 'addon-dashcam',
    name: 'Dash Cam Tracker',
    price: 'PKR 45,000',
    description: 'Real-time forward audio/video recording with GPS telemetry stamp'
  },
  {
    id: 'addon-ai-dashcam',
    name: 'AI Dual-Facing Dash Cam',
    price: 'PKR 120,000',
    description: 'Advanced ADAS + Driver Fatigue Sensing & Cloud Incident Streaming'
  },
  {
    id: 'addon-temp-sensor',
    name: 'Digital Temperature Sensor',
    price: 'PKR 6,500',
    description: 'Real-time cold-chain & reefer temperature monitoring with cabin alert'
  }
]

export default function ESSTrackPackages() {
  const [packages, setPackages] = useState(FALLBACK_PACKAGES)
  const [addons, setAddons] = useState(FALLBACK_ADDONS)
  const [loading, setLoading] = useState(false)
  const [planType, setPlanType] = useState('rental')
  const [selectedAddons, setSelectedAddons] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [chosenPkg, setChosenPkg] = useState(null)

  useEffect(() => {
    fetch('/api/v1/esstrack/packages')
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (d?.packages?.length) setPackages(d.packages)
        if (d?.addons?.length) setAddons(d.addons)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = packages.filter(p => p.plan_type === planType)

  const toggleAddon = (addon) => {
    if (selectedAddons.some(a => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter(a => a.id !== addon.id))
    } else {
      setSelectedAddons([...selectedAddons, addon])
    }
  }

  const handleBook = (pkg) => {
    setChosenPkg(pkg)
    setModalOpen(true)
  }

  return (
    <div className="esstrack-theme bg-white text-ink2 font-sans selection:bg-electric selection:text-white">
      <PageHero
        video="/videos/fleet-tracker-highway.mp4"
        crumb="Packages & Pricing"
        title="Transparent telematics plans. No hidden fees."
        lede="Select between zero-CapEx annual rental plans or permanent hardware ownership for individual cars and corporate fleets."
        badges={['Transparent Breakdown', 'PTA Approved', 'OEM Warranty Safe']}
      />

      <ESSTrackSubNav />

      {/* Main Container */}
      <section className="py-[80px] bg-paper">
        <div className="max-w-[1280px] mx-auto px-6">
          {/* Toggle Switch */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4 pb-6 border-b border-line">
            <div>
              <span className="text-[12px] font-bold tracking-[0.16em] uppercase text-electric block mb-1">Pricing Model</span>
              <h2 className="font-display font-extrabold text-ink text-[22px]">
                {planType === 'rental' ? 'Rental Packages (VTU Unit PKR 0)' : 'With Device Packages (Ownership)'}
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-[10px] bg-white border border-line shadow-xs">
              <button
                onClick={() => setPlanType('rental')}
                className={`px-5 py-2 rounded-[8px] font-display font-bold text-[13px] transition-colors ${
                  planType === 'rental'
                    ? 'bg-electric text-white shadow-xs'
                    : 'text-ink2 hover:text-ink'
                }`}
              >
                Rental Plans
              </button>
              <button
                onClick={() => setPlanType('device')}
                className={`px-5 py-2 rounded-[8px] font-display font-bold text-[13px] transition-colors ${
                  planType === 'device'
                    ? 'bg-electric text-white shadow-xs'
                    : 'text-ink2 hover:text-ink'
                }`}
              >
                With Device Plans
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          {loading ? (
            <div className="p-16 text-center text-[14px] text-mute">Loading pricing schedule...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`rounded-[16px] p-7 bg-white border flex flex-col justify-between transition-all shadow-xs hover:shadow-md ${
                    pkg.popular
                      ? 'border-electric ring-1 ring-electric/30'
                      : 'border-line'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-mute">
                        {pkg.badge || (pkg.popular ? 'Recommended' : 'Standard')}
                      </span>
                      {pkg.popular === 1 && (
                        <span className="text-[11px] font-bold uppercase tracking-wider text-electric">
                          Popular
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-ink text-[18px]">{pkg.name}</h3>

                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="text-[28px] font-extrabold text-ink font-display tracking-tight">{pkg.price}</span>
                      <span className="text-[12px] text-mute">{pkg.unit || '/Total'}</span>
                    </div>

                    {/* Breakdown */}
                    <div className="mt-5 pt-4 border-t border-line space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-mute block">Cost Breakdown</span>
                      {pkg.breakdown?.map(([label, val], idx) => (
                        <div key={idx} className="flex justify-between text-[12px] text-ink2">
                          <span className="text-mute">{label}</span>
                          <span className="font-medium">{val}</span>
                        </div>
                      ))}
                    </div>

                    {/* Features */}
                    <div className="mt-5 pt-4 border-t border-line space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-mute block">Capabilities</span>
                      {pkg.features?.map((f, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-[12.5px] text-ink2 leading-tight">
                          <Check size={14} className="text-electric shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-line">
                    <button
                      onClick={() => handleBook(pkg)}
                      className={`w-full py-2.5 rounded-[8px] font-display font-bold text-[13px] flex items-center justify-center gap-2 transition-colors shadow-xs ${
                        pkg.popular
                          ? 'bg-electric hover:bg-electric-dark text-white'
                          : 'bg-paper hover:bg-slate-200 text-ink'
                      }`}
                    >
                      <span>Book Online</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-[80px] bg-white border-t border-line">
        <div className="max-w-[1280px] mx-auto px-6">
          <SectionHead
            eyebrow="Hardware Accessories"
            title="Optional sensors & recording hardware."
            lede="Select additional telemetry sensors to accompany your vehicle tracker installation."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {addons.map((addon) => {
              const isSelected = selectedAddons.some(a => a.id === addon.id)
              return (
                <div
                  key={addon.id}
                  onClick={() => toggleAddon(addon)}
                  className={`p-6 rounded-[16px] border cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-electric bg-sky-soft/40 shadow-sm'
                      : 'border-line bg-paper hover:bg-slate-100/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-bold text-ink text-[16px]">{addon.name}</h3>
                      <span className="font-display font-bold text-[14px] text-electric tracking-tight">
                        {addon.price}
                      </span>
                    </div>
                    <p className="text-[13px] text-mute leading-relaxed">{addon.description}</p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-line flex items-center justify-between text-[12px]">
                    <span className="text-mute">{isSelected ? 'Selected' : 'Click to add'}</span>
                    <div className={`w-5 h-5 rounded flex items-center justify-center ${
                      isSelected ? 'bg-electric text-white' : 'border border-line bg-white'
                    }`}>
                      {isSelected && <Check size={13} />}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <SLABookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedPackage={chosenPkg}
        planType={planType}
        addons={selectedAddons}
      />

      <ESSTrackChatbot />
    </div>
  )
}
