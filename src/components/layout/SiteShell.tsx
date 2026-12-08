import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, List, X, Sparkle, EnvelopeSimple, CalendarBlank } from '@phosphor-icons/react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE_CONFIG } from '../../data/site'
import { cn } from '../../lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface QuickDrawerProps {
  open: boolean
  initialMode: 'mockup' | 'project'
  onClose: () => void
}

const CURRENT_YEAR = new Date().getFullYear()

function QuickContactDrawer({ initialMode, onClose }: Omit<QuickDrawerProps, 'open'>) {
  const [mode, setMode] = useState<'mockup' | 'project'>(initialMode)
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [storeUrl, setStoreUrl] = useState('')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-heading"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close drawer"
        onClick={onClose}
        className="fixed inset-0 bg-[#30332D]/35 backdrop-blur-sm transition-opacity"
      />

      {/* Frosted Ivory Drawer */}
      <div className="relative z-10 w-full max-w-lg h-full bg-[#F2EEE4]/95 backdrop-blur-xl border-l border-[#C8BBA6] p-6 sm:p-9 overflow-y-auto flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-[#C8BBA6]">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#A65D48]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C7964]">
                SDS Studio Desk
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact drawer"
              className="w-10 h-10 rounded-full border border-[#C8BBA6] flex items-center justify-center text-[#30332D] hover:bg-[#E7DFD1] transition-colors"
            >
              <X size={18} weight="regular" />
            </button>
          </div>

          {/* Mode switch */}
          <div className="mt-6 grid grid-cols-2 p-1 rounded-full bg-[#E7DFD1] border border-[#C8BBA6]/60">
            <button
              type="button"
              onClick={() => {
                setMode('mockup')
                setSubmitted(false)
              }}
              className={cn(
                'py-2 px-3 rounded-full font-mono text-xs transition-all',
                mode === 'mockup'
                  ? 'bg-[#30332D] text-[#F2EEE4]'
                  : 'text-[#30332D]/75 hover:text-[#30332D]'
              )}
            >
              24H First Look
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('project')
                setSubmitted(false)
              }}
              className={cn(
                'py-2 px-3 rounded-full font-mono text-xs transition-all',
                mode === 'project'
                  ? 'bg-[#30332D] text-[#F2EEE4]'
                  : 'text-[#30332D]/75 hover:text-[#30332D]'
              )}
            >
              Start a Project
            </button>
          </div>

          <div className="mt-6">
            <h2
              id="drawer-heading"
              className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#30332D]"
            >
              {mode === 'mockup'
                ? 'Your storefront vision, in 24 hours.'
                : 'Tell us about your storefront.'}
            </h2>
            <p className="mt-2 text-sm text-[#30332D]/80 leading-relaxed">
              {mode === 'mockup'
                ? 'Request a complimentary, responsive homepage design preview built around your brand—hosted on Vercel with Figma file access once inputs are confirmed.'
                : 'Share your brand URL, target timeline and scope. We respond directly with practical next steps.'}
            </p>
          </div>

          {submitted ? (
            <div className="mt-8 p-6 rounded-2xl bg-[#E7DFD1] border border-[#C8BBA6] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A65D48]">
                <Sparkle size={14} weight="fill" />
                <span>Brief Preview Captured</span>
              </div>
              <p className="text-sm text-[#30332D] leading-relaxed">
                Thank you, {name}. In this local preview environment, form submissions are
                simulated. To reach the studio directly today, email{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="underline decoration-[#A65D48] underline-offset-4"
                >
                  {SITE_CONFIG.contact.email}
                </a>{' '}
                or book a slot on Calendly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="font-mono text-xs underline underline-offset-4 text-[#8C7964] hover:text-[#30332D]"
              >
                Send another brief
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7F0] border border-[#C8BBA6] text-sm text-[#30332D] placeholder:text-[#8C7964]/60 focus:border-[#30332D]"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] mb-1.5">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@yourbrand.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7F0] border border-[#C8BBA6] text-sm text-[#30332D] placeholder:text-[#8C7964]/60 focus:border-[#30332D]"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] mb-1.5">
                  Brand / Store URL
                </label>
                <input
                  type="text"
                  value={storeUrl}
                  onChange={(e) => setStoreUrl(e.target.value)}
                  placeholder="https://yourstore.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7F0] border border-[#C8BBA6] text-sm text-[#30332D] placeholder:text-[#8C7964]/60 focus:border-[#30332D]"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] mb-1.5">
                  {mode === 'mockup' ? 'Brand Notes & Visual Direction' : 'Project Details'}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    mode === 'mockup'
                      ? 'Share product focus, brand mood and any reference links...'
                      : 'Theme build, migration, CRO, integrations or custom scope...'
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF7F0] border border-[#C8BBA6] text-sm text-[#30332D] placeholder:text-[#8C7964]/60 focus:border-[#30332D]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs tracking-wide hover:bg-[#1f211d] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span>
                  {mode === 'mockup' ? 'Request 24H First Look' : 'Send Project Brief'}
                </span>
                <ArrowUpRight size={15} />
              </button>
            </form>
          )}
        </div>

        <div className="mt-8 pt-5 border-t border-[#C8BBA6] space-y-2.5 text-xs text-[#8C7964]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="inline-flex items-center gap-1.5 text-[#30332D] hover:text-[#A65D48] transition-colors"
            >
              <EnvelopeSimple size={15} />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
            <a
              href={SITE_CONFIG.contact.calendlyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#30332D] hover:text-[#A65D48] transition-colors"
            >
              <CalendarBlank size={15} />
              <span>Book 30m Discovery</span>
            </a>
          </div>
          <Link
            to="/contact"
            onClick={onClose}
            className="inline-block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] hover:text-[#30332D] underline underline-offset-4"
          >
            Open full enquiry page →
          </Link>
        </div>
      </div>
    </div>
  )
}

interface SiteShellProps {
  children: ReactNode
  onOpenDrawer: (mode: 'mockup' | 'project') => void
  drawerOpen: boolean
  drawerMode: 'mockup' | 'project'
  onCloseDrawer: () => void
}

export function SiteShell({
  children,
  onOpenDrawer,
  drawerOpen,
  drawerMode,
  onCloseDrawer,
}: SiteShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hideHeaderOnAbout, setHideHeaderOnAbout] = useState(false)
  const { pathname } = useLocation()
  const isAbout = pathname === '/about'

  useEffect(() => {
    const onAboutScroll = (e: Event) => {
      const detail = (e as CustomEvent<{ active: boolean }>).detail
      setHideHeaderOnAbout(Boolean(detail?.active))
    }
    window.addEventListener('sds:about-video-active', onAboutScroll)
    return () => window.removeEventListener('sds:about-video-active', onAboutScroll)
  }, [])

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // Smooth inertia scroll via Lenis synced cleanly with GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[#F2EEE4] text-[#30332D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#30332D] focus:text-[#F2EEE4] focus:font-mono focus:text-xs"
      >
        Skip to content
      </a>

      {/* Compact Sticky Dynamic Island Pill Header */}
      <header
        className={cn(
          'sticky top-0 z-40 px-4 sm:px-8 pt-4 pb-2 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isAbout && hideHeaderOnAbout
            ? '-translate-y-full opacity-0'
            : 'translate-y-0 opacity-100'
        )}
      >
        <div
          className={cn(
            'max-w-7xl mx-auto flex items-center justify-between gap-3 pointer-events-auto rounded-full px-4 sm:px-5 py-2.5 transition-colors duration-300',
            isAbout
              ? 'bg-[#F2EEE4]/28 backdrop-blur-xl border border-white/35 shadow-[0_8px_32px_rgba(48,51,45,0.12)]'
              : 'bg-[#F2EEE4]/88 backdrop-blur-md border border-[#C8BBA6]/80 sds-clay-shadow'
          )}
        >
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            aria-label="Shopify Dev Studio Home"
          >
            <img
              src="/favicon.svg"
              alt="SDS Mark"
              width={26}
              height={26}
              className="w-6.5 h-6.5 rounded-md"
            />
            <span className="font-display text-sm sm:text-[15px] font-semibold tracking-tight text-[#30332D]">
              Shopify Dev Studio
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {SITE_CONFIG.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'px-3.5 py-1.5 rounded-full text-sm transition-colors duration-300',
                    isActive
                      ? 'bg-[#E7DFD1] text-[#30332D] font-medium'
                      : 'text-[#30332D]/78 hover:text-[#30332D] hover:bg-[#E7DFD1]/50'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenDrawer('mockup')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs tracking-wide hover:bg-[#A65D48] active:scale-[0.98] transition-all duration-300"
            >
              <span>Get Your 24H Mockup</span>
              <ArrowUpRight size={14} />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden w-10 h-10 rounded-full border border-[#C8BBA6] bg-[#FAF7F0] flex items-center justify-center text-[#30332D]"
            >
              {mobileMenuOpen ? <X size={18} /> : <List size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-height accessible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden bg-[#F2EEE4]/96 backdrop-blur-xl pt-24 px-6 pb-10 flex flex-col justify-between"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile primary">
            {SITE_CONFIG.navLinks.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                style={{ transitionDelay: `${idx * 45}ms` }}
                className={({ isActive }) =>
                  cn(
                    'py-3 border-b border-[#C8BBA6]/70 font-display text-3xl font-medium tracking-tight flex items-center justify-between',
                    isActive ? 'text-[#A65D48]' : 'text-[#30332D]'
                  )
                }
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#8C7964]">
                  0{idx + 1}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenDrawer('mockup')
              }}
              className="w-full py-3.5 px-5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs tracking-wide flex items-center justify-center gap-2"
            >
              <span>Get Your 24H Mockup</span>
              <ArrowUpRight size={15} />
            </button>
            <p className="font-mono text-[11px] text-center text-[#8C7964]">
              {SITE_CONFIG.contact.email}
            </p>
          </div>
        </div>
      )}

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Massive Editorial Footer */}
      <footer className="mt-24 border-t border-[#C8BBA6] bg-[#E7DFD1]/65">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#C8BBA6]">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <img src="/favicon.svg" alt="SDS" className="w-6 h-6 rounded" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C7964]">
                  Shopify Dev Studio
                </span>
              </div>
              <p className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#30332D] max-w-md">
                A creative Shopify and digital commerce studio turning brand vision into living storefronts.
              </p>
              <p className="text-sm text-[#8C7964]">
                Independent studio designing and engineering on the Shopify platform.
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C7964]">
                Navigation
              </h3>
              <ul className="space-y-2 text-sm">
                {SITE_CONFIG.footerLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#30332D]/85 hover:text-[#A65D48] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C7964]">
                Capabilities
              </h3>
              <ul className="space-y-2 text-sm text-[#30332D]/85">
                <li>
                  <Link to="/services#shopify-design-engineering" className="hover:text-[#A65D48]">
                    Theme &amp; UX Design
                  </Link>
                </li>
                <li>
                  <Link to="/services#custom-dev-apis-integrations" className="hover:text-[#A65D48]">
                    APIs &amp; Integrations
                  </Link>
                </li>
                <li>
                  <Link to="/services#performance-seo-cro" className="hover:text-[#A65D48]">
                    Speed, SEO &amp; CRO
                  </Link>
                </li>
                <li>
                  <Link to="/services#branding-creative-presentation" className="hover:text-[#A65D48]">
                    Branding &amp; 3D
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C7964]">
                Direct Channels
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="text-[#30332D] hover:text-[#A65D48] transition-colors break-all"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.contact.calendlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#30332D]/85 hover:text-[#A65D48] transition-colors"
                  >
                    <span>Calendly Discovery Call</span>
                    <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#30332D]/85 hover:text-[#A65D48] transition-colors"
                  >
                    <span>WhatsApp Studio Desk</span>
                    <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.contact.discordUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#30332D]/85 hover:text-[#A65D48] transition-colors"
                  >
                    <span>Discord Community</span>
                    <ArrowUpRight size={13} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Massive Brand Wordmark */}
          <div className="py-10 sm:py-12 border-b border-[#C8BBA6] overflow-hidden">
            <p className="font-display text-[clamp(2.5rem,9.2vw,8.5rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-[#30332D] select-none">
              SHOPIFY DEV STUDIO
            </p>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#8C7964]">
            <p>© {CURRENT_YEAR} Shopify Dev Studio. Local Redesign Preview.</p>
            <div className="flex items-center gap-5">
              <Link to="/privacy" className="hover:text-[#30332D] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-[#30332D] transition-colors">
                Terms of Engagement
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {drawerOpen && (
        <QuickContactDrawer
          key={drawerMode}
          initialMode={drawerMode}
          onClose={onCloseDrawer}
        />
      )}
    </div>
  )
}
