import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteShell } from './components/layout/SiteShell'
import { HomePage } from './pages/HomePage'
import { WorkPage } from './pages/WorkPage'
import { WorkDetailPage } from './pages/WorkDetailPage'
import { ServicesPage } from './pages/ServicesPage'
import { StudioPage } from './pages/StudioPage'
import { InsightsPage } from './pages/InsightsPage'
import { ContactPage } from './pages/ContactPage'
import { NotFoundPage, PrivacyPage, TermsPage } from './pages/LegalPages'

export function App() {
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
          <Route path="/" element={<HomePage onOpenDrawer={openDrawer} />} />
          <Route path="/work" element={<WorkPage onOpenDrawer={openDrawer} />} />
          <Route
            path="/work/:slug"
            element={<WorkDetailPage onOpenDrawer={openDrawer} />}
          />
          <Route
            path="/services"
            element={<ServicesPage onOpenDrawer={openDrawer} />}
          />
          <Route
            path="/studio"
            element={<StudioPage onOpenDrawer={openDrawer} />}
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

export default App
