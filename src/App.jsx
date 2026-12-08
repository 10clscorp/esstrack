import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import ESSTrackHome from './pages/ESSTrackHome.jsx'
import ESSTrackPackages from './pages/ESSTrackPackages.jsx'
import ESSTrackHardware from './pages/ESSTrackHardware.jsx'
import ESSTrackStories from './pages/ESSTrackStories.jsx'
import ESSTrackContact from './pages/ESSTrackContact.jsx'
import ESSTrackFooter from './components/ESSTrackFooter.jsx'

import ESSTrackAdminShell from './admin/ESSTrackAdminShell.jsx'
import AdminESSTrackHub from './admin/AdminESSTrackHub.jsx'
import AdminESSTrackOrders from './admin/AdminESSTrackOrders.jsx'
import AdminESSTrackPackages from './admin/AdminESSTrackPackages.jsx'
import AdminESSTrackStories from './admin/AdminESSTrackStories.jsx'
import AdminESSTrackFaqs from './admin/AdminESSTrackFaqs.jsx'

gsap.registerPlugin(ScrollTrigger)

let lenis

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        if (lenis) lenis.scrollTo(target, { offset: -70 })
        else target.scrollIntoView()
        return
      }
    }
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function AppRoutes() {
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin" element={<ESSTrackAdminShell />}>
          <Route index element={<AdminESSTrackHub />} />
          <Route path="orders" element={<AdminESSTrackOrders />} />
          <Route path="packages" element={<AdminESSTrackPackages />} />
          <Route path="stories" element={<AdminESSTrackStories />} />
          <Route path="faqs" element={<AdminESSTrackFaqs />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    )
  }

  return (
    <>
      <ScrollManager />
      <main>
        <Routes>
          <Route path="/" element={<ESSTrackHome />} />
          <Route path="/packages" element={<ESSTrackPackages />} />
          <Route path="/hardware" element={<ESSTrackHardware />} />
          <Route path="/stories" element={<ESSTrackStories />} />
          <Route path="/contact" element={<ESSTrackContact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <ESSTrackFooter />
    </>
  )
}

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }
    lenis = new Lenis({ smoothWheel: true, lerp: 0.09 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenis = null
    }
  }, [])

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
