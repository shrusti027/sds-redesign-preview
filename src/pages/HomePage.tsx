import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus, Minus } from '@phosphor-icons/react'
import { HeroSection } from '../components/home/HeroSection'
import { FirstLookSection } from '../components/home/FirstLookSection'
import { ProcessSection } from '../components/home/ProcessSection'
import {
  EditorialReveal,
  MaskedLineReveal,
  ScrollWordReveal,
} from '../components/motion/MotionPrimitives'
import { StorefrontBrowserFrame } from '../components/storefront/StorefrontMockup'
import { FAQ_ITEMS, SITE_CONFIG, WORKING_PRINCIPLES } from '../data/site'
import { SERVICE_FAMILIES, TOTAL_SERVICE_COUNT } from '../data/services'
import { WORK_ITEMS } from '../data/work'

interface HomePageProps {
  onOpenDrawer: (mode: 'mockup' | 'project') => void
}

const STUDIO_LENS = [
  {
    id: 'storefront',
    label: '01 · Storefront Craft',
    title: 'Editorial visual clarity shaped around buyer confidence.',
    body: 'Instead of decorating generic templates, we compose typography, product photography and responsive layout rhythms around how customers actually evaluate and buy your products.',
  },
  {
    id: 'engineering',
    label: '02 · Native Engineering',
    title: 'Modular Online Store 2.0 sections merchants can truly manage.',
    body: 'We write clean Liquid, CSS and JavaScript components with thoughtful schema controls—keeping storefront performance crisp and avoiding unnecessary app clutter.',
  },
  {
    id: 'operations',
    label: '03 · Connected Systems',
    title: 'Reliable bridges between Shopify and your operational stack.',
    body: 'From ERP inventory syncs and Shopify Flow automations to B2B catalogues and SEO-safe migrations, every integration is scoped transparently around your Shopify plan.',
  },
]

export function HomePage({ onOpenDrawer }: HomePageProps) {
  const [activeLens, setActiveLens] = useState(0)
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id)

  const featuredWork = WORK_ITEMS.slice(0, 3)

  return (
    <div>
      {/* 02 — Hero */}
      <HeroSection onStartProject={() => onOpenDrawer('project')} />

      {/* 03 — Capability Strip */}
      <section
        aria-label="Core capabilities"
        className="border-y border-[#C8BBA6] bg-[#E7DFD1]/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {SITE_CONFIG.capabilityStrip.map((label) => (
              <span
                key={label}
                className="font-mono text-xs uppercase tracking-[0.14em] text-[#30332D]/85"
              >
                {label}
              </span>
            ))}
          </div>
          <span className="font-mono text-[11px] text-[#8C7964]">
            Independent Shopify Studio
          </span>
        </div>
      </section>

      {/* 04 — Services Preview (Irregular Asymmetric Composition) */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
            <div className="lg:col-span-7 space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
                01 / Services
              </span>
              <MaskedLineReveal>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.025em] text-[#30332D]">
                  End-to-end creative and commerce solutions.
                </h2>
              </MaskedLineReveal>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:items-end gap-3">
              <p className="text-sm sm:text-base text-[#30332D]/78 lg:text-right max-w-md">
                {TOTAL_SERVICE_COUNT} structured capabilities across design, Liquid engineering, integrations, 3D presentation and growth.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#30332D] hover:text-[#A65D48] underline underline-offset-4"
              >
                <span>Explore full {TOTAL_SERVICE_COUNT}-service catalogue</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          {/* Irregular 12-col editorial bento */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {SERVICE_FAMILIES.slice(0, 4).map((family, idx) => {
              const colSpan =
                idx === 0
                  ? 'md:col-span-7 bg-[#E7DFD1]'
                  : idx === 1
                    ? 'md:col-span-5 bg-[#FAF7F0]'
                    : idx === 2
                      ? 'md:col-span-5 bg-[#FAF7F0]'
                      : 'md:col-span-7 bg-[#DDD3C2]/70'
              return (
                <EditorialReveal
                  key={family.id}
                  delay={idx * 0.06}
                  className={`${colSpan} rounded-2xl border border-[#C8BBA6] p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#30332D]/50 transition-colors duration-300`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A65D48]">
                        Family {family.code}
                      </span>
                      <span className="font-mono text-[11px] text-[#8C7964]">
                        {family.offerings.length} offerings
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-medium tracking-tight text-[#30332D]">
                      {family.title}
                    </h3>
                    <p className="text-sm text-[#30332D]/80 leading-relaxed max-w-xl">
                      {family.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#C8BBA6]/70 flex items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {family.offerings.slice(0, 3).map((item) => (
                        <span
                          key={item.id}
                          className="px-2.5 py-1 rounded-full bg-[#F2EEE4] border border-[#C8BBA6]/80 font-mono text-[10px] text-[#30332D]"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/services#${family.id}`}
                      aria-label={`View ${family.title}`}
                      className="w-9 h-9 rounded-full border border-[#C8BBA6] bg-[#F2EEE4] flex items-center justify-center shrink-0 hover:bg-[#30332D] hover:text-[#F2EEE4] transition-colors"
                    >
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </EditorialReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 05 — Selected Work */}
      <section className="py-16 sm:py-24 border-t border-[#C8BBA6]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12">
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
                02 / Selected Work
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.025em] text-[#30332D]">
                Work that speaks for itself.
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C8BBA6] bg-[#FAF7F0] font-mono text-xs text-[#30332D] hover:border-[#30332D] transition-colors self-start sm:self-auto"
            >
              <span>View all work</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="space-y-8">
            {/* Lead Case Study */}
            <EditorialReveal>
              <Link
                to={`/work/${featuredWork[0].slug}`}
                className="group block rounded-3xl border border-[#C8BBA6] bg-[#E7DFD1]/55 p-5 sm:p-8 hover:border-[#30332D]/55 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]">
                      <StorefrontBrowserFrame
                        urlLabel="lucky-basis-277475.framer.app"
                        brandTitle={featuredWork[0].title}
                        collectionTag={featuredWork[0].badge}
                        headline="Editorial sanctuary & multi-pillar narrative built in Framer."
                        canvasColor={featuredWork[0].previewTheme.canvas}
                        surfaceColor={featuredWork[0].previewTheme.surface}
                        inkColor={featuredWork[0].previewTheme.ink}
                        accentColor={featuredWork[0].previewTheme.accent}
                        heroImage={featuredWork[0].previewTheme.heroImage}
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#8C7964]">
                      <span>{featuredWork[0].index} / FEATURED</span>
                      <span className="text-[#A65D48]">{featuredWork[0].badge}</span>
                    </div>
                    <h3 className="font-display text-3xl font-medium tracking-tight text-[#30332D]">
                      {featuredWork[0].title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#30332D]/80 leading-relaxed">
                      {featuredWork[0].overview}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {featuredWork[0].deliverables.map((d) => (
                        <span
                          key={d}
                          className="px-3 py-1 rounded-full bg-[#F2EEE4] border border-[#C8BBA6] font-mono text-[10px] text-[#30332D]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#30332D] group-hover:text-[#A65D48] transition-colors">
                      <span>Read case study</span>
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                </div>
              </Link>
            </EditorialReveal>

            {/* Asymmetric Pair of Self-Initiated Concept Studies */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {featuredWork.slice(1).map((item, idx) => (
                <EditorialReveal
                  key={item.slug}
                  delay={idx * 0.08}
                  className={idx === 0 ? 'md:col-span-7' : 'md:col-span-5'}
                >
                  <Link
                    to={`/work/${item.slug}`}
                    className="group h-full flex flex-col justify-between rounded-3xl border border-[#C8BBA6] bg-[#FAF7F0] p-5 sm:p-7 hover:border-[#30332D]/55 transition-colors gap-6"
                  >
                    <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]">
                      <StorefrontBrowserFrame
                        urlLabel={`${item.slug}.concept-preview`}
                        brandTitle={item.title}
                        collectionTag={item.category}
                        headline={item.subtitle}
                        canvasColor={item.previewTheme.canvas}
                        surfaceColor={item.previewTheme.surface}
                        inkColor={item.previewTheme.ink}
                        accentColor={item.previewTheme.accent}
                        isConcept={item.isConcept}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="text-[#8C7964]">
                          {item.index} · {item.category}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E7DFD1] text-[#A65D48]">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-medium tracking-tight text-[#30332D] group-hover:text-[#A65D48] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#30332D]/78 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </Link>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 — SDS First Look (Signature 24H Offer) */}
      <FirstLookSection onRequestMockup={() => onOpenDrawer('mockup')} />

      {/* 07 — Process */}
      <ProcessSection />

      {/* 08 & 09 — Studio / Why SDS + How We Work + Mandatory Word-by-Word Tagline Reveal */}
      <section className="py-16 sm:py-24 border-t border-[#C8BBA6]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
          {/* Mandatory word-by-word tagline reveal */}
          <div className="max-w-4xl space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
              05 / Studio Point of View
            </span>
            <ScrollWordReveal
              text="Good commerce combines brand clarity, thoughtful UX and reliable engineering without looking like a generic software template."
              highlightWord="clarity"
            />
          </div>

          {/* Interactive Studio Lens Switcher + Working Principles */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              {STUDIO_LENS.map((lens, idx) => (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setActiveLens(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                    activeLens === idx
                      ? 'bg-[#30332D] text-[#F2EEE4] border-[#30332D]'
                      : 'bg-[#FAF7F0] text-[#30332D] border-[#C8BBA6] hover:bg-[#E7DFD1]/60'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      activeLens === idx ? 'text-[#B59A78]' : 'text-[#8C7964]'
                    }`}
                  >
                    {lens.label}
                  </span>
                  <h3 className="font-display text-lg font-medium mt-1">
                    {lens.title}
                  </h3>
                  {activeLens === idx && (
                    <p className="mt-2 text-sm text-[#F2EEE4]/82 leading-relaxed">
                      {lens.body}
                    </p>
                  )}
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#C8BBA6] bg-[#E7DFD1]/45 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#C8BBA6] pb-4">
                <h3 className="font-display text-xl font-medium text-[#30332D]">
                  How we work — capability proof
                </h3>
                <Link
                  to="/studio"
                  className="font-mono text-xs text-[#A65D48] hover:underline underline-offset-4"
                >
                  About SDS →
                </Link>
              </div>
              <div className="divide-y divide-[#C8BBA6]/70">
                {WORKING_PRINCIPLES.map((p) => (
                  <div
                    key={p.index}
                    className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                  >
                    <div className="sm:col-span-4 flex items-center gap-2.5">
                      <span className="font-mono text-[11px] text-[#8C7964]">
                        {p.index}
                      </span>
                      <span className="font-display font-medium text-[#30332D]">
                        {p.title}
                      </span>
                    </div>
                    <p className="sm:col-span-8 text-sm text-[#30332D]/80 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 — FAQs */}
      <section className="py-16 sm:py-24 border-t border-[#C8BBA6]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
              06 / Frequently Asked
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#30332D]">
              Practical answers before we begin.
            </h2>
            <p className="text-sm text-[#30332D]/78 leading-relaxed">
              Clear expectations on the 24-hour First Look mockup, theme architecture, migrations and integrations.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#C8BBA6] border-y border-[#C8BBA6]">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="font-display text-base sm:text-lg font-medium text-[#30332D] group-hover:text-[#A65D48] transition-colors">
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 rounded-full border border-[#C8BBA6] flex items-center justify-center shrink-0 text-[#30332D]">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="pb-5 pr-10 text-sm sm:text-base text-[#30332D]/80 leading-relaxed"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 11 — Final CTA */}
      <section className="pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="rounded-[28px] bg-[#30332D] text-[#F2EEE4] px-6 sm:px-14 py-14 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B59A78]">
                Start With Clarity
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.025em]">
                Ready to bring your vision to life?
              </h2>
              <p className="text-sm sm:text-base text-[#F2EEE4]/78 leading-relaxed">
                Share your storefront goals for a scoped proposal, or request a complimentary 24-hour homepage preview.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenDrawer('project')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F2EEE4] text-[#30332D] font-mono text-xs tracking-wide hover:bg-[#E7DFD1] active:scale-[0.98] transition-all"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => onOpenDrawer('mockup')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F2EEE4]/35 text-[#F2EEE4] font-mono text-xs tracking-wide hover:border-[#A65D48] hover:bg-[#A65D48] active:scale-[0.98] transition-all"
              >
                <span>Get Your 24H Mockup</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
