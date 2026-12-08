import { useState, useEffect } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { apiFetch, getAuthToken, setAuthToken } from './api.js'
import { Lock, LogOut, LayoutDashboard, ClipboardList, Package, FileText, HelpCircle, ExternalLink } from 'lucide-react'

export default function ESSTrackAdminShell() {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const token = getAuthToken()
    if (!token) {
      setChecking(false)
      return
    }
    apiFetch('/auth/me')
      .then((d) => setUser(d.user))
      .catch(() => setAuthToken(''))
      .finally(() => setChecking(false))
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const data = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password })
      })
      setAuthToken(data.token)
      setUser(data.user)
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogout = () => {
    setAuthToken('')
    setUser(null)
  }

  if (checking) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500 text-sm">Verifying session...</div>
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
        <form onSubmit={handleLogin} className="w-full max-w-md bg-white rounded-2xl p-8 shadow-2xl space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-electric/10 text-electric flex items-center justify-center">
              <Lock size={20} />
            </div>
            <div>
              <h1 className="font-display font-bold text-ink text-xl">ESS-Track Admin</h1>
              <p className="text-xs text-mute">Sign in to manage orders, packages, stories &amp; FAQs</p>
            </div>
          </div>

          {error && <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">{error}</div>}

          <div>
            <label className="block text-xs font-semibold text-ink2 mb-1">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-electric"
              placeholder="admin"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink2 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-electric"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-lg bg-electric hover:bg-electric-dark text-white font-semibold text-sm transition-colors disabled:opacity-60"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>

          <div className="text-center pt-2">
            <Link to="/" className="text-xs text-mute hover:text-electric">← Back to ESS-Track Website</Link>
          </div>
        </form>
      </div>
    )
  }

  const navItems = [
    { to: '/admin', end: true, label: 'Overview', icon: LayoutDashboard },
    { to: '/admin/orders', label: 'Orders', icon: ClipboardList },
    { to: '/admin/packages', label: 'Packages', icon: Package },
    { to: '/admin/stories', label: 'Stories', icon: FileText },
    { to: '/admin/faqs', label: 'FAQs', icon: HelpCircle },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-line sticky top-0 z-30">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 overflow-x-auto">
            <span className="font-display font-bold text-ink text-[15px] shrink-0">ESS-Track Admin</span>
            <nav className="flex items-center gap-1">
              {navItems.map(({ to, end, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-lg text-[13px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap ${
                      isActive ? 'bg-sky-soft text-electric font-semibold' : 'text-ink2 hover:bg-slate-100'
                    }`
                  }
                >
                  <Icon size={14} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link to="/" className="text-xs font-medium text-ink2 hover:text-electric inline-flex items-center gap-1">
              <span>Live Site</span>
              <ExternalLink size={12} />
            </Link>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg border border-line text-xs font-medium text-ink2 hover:bg-slate-100 inline-flex items-center gap-1.5"
            >
              <LogOut size={13} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
