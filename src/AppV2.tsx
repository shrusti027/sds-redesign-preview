import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteShell } from './components/layout/SiteShell'
import { HomePageV2 } from './pages/HomePageV2'
import { WorkPageV2 } from './pages/WorkPageV2'
import { WorkDetailPageV2 } from './pages/WorkDetailPageV2'
import { ServicesPageV2 } from './pages/ServicesPageV2'
import { StudioPage } from './pages/StudioPage'
import { AboutUsPage } from './pages/AboutUsPage'
import { InsightsPage } from './pages/InsightsPage'
import { ContactPage } from './pages/ContactPage'
import { NotFoundPage, PrivacyPage, TermsPage } from './pages/LegalPages'

export function AppV2() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerMode, setDrawerMode] = useState<'mockup' | 'project'>('mockup')

  const openDrawer = (mode: 'mockup' | 'project') => {
    setDrawerMode(mode)
    setDrawerOpen(true)
  }

  return (
    <BrowserRouter>
      <SiteShell
        onOpenDrawer={openDrawer}
        drawerOpen={drawerOpen}
        drawerMode={drawerMode}
        onCloseDrawer={() => setDrawerOpen(false)}
      >
        <Routes>
          <Route path="/" element={<HomePageV2 onOpenDrawer={openDrawer} />} />
          <Route path="/work" element={<WorkPageV2 onOpenDrawer={openDrawer} />} />
          <Route
            path="/work/:slug"
            element={<WorkDetailPageV2 onOpenDrawer={openDrawer} />}
          />
          <Route
            path="/services"
            element={<ServicesPageV2 onOpenDrawer={openDrawer} />}
          />
          <Route
            path="/studio"
            element={<StudioPage onOpenDrawer={openDrawer} />}
          />
          <Route
            path="/about"
            element={<AboutUsPage onOpenDrawer={openDrawer} />}
          />
          <Route
            path="/insights"
            element={<InsightsPage onOpenDrawer={openDrawer} />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </SiteShell>
    </BrowserRouter>
  )
}

export default AppV2
