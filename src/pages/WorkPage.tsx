import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'
import {
  WORK_CATEGORIES,
  WORK_ITEMS,
  type WorkCategory,
} from '../data/work'
import { StorefrontBrowserFrame } from '../components/storefront/StorefrontMockup'
import { EditorialReveal } from '../components/motion/MotionPrimitives'
import { cn } from '../lib/utils'

interface WorkPageProps {
  onOpenDrawer: (mode: 'mockup' | 'project') => void
}

export function WorkPage({ onOpenDrawer }: WorkPageProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All')

  const filtered =
    activeCategory === 'All'
      ? WORK_ITEMS
      : WORK_ITEMS.filter((item) => item.category === activeCategory)

  const [leadItem, ...restItems] = filtered

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
        {/* Work Intro */}
        <header className="max-w-3xl space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A65D48]">
            SELECTED WORK
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.04] tracking-[-0.03em] text-[#30332D]">
            A collection of ideas, made tangible.
          </h1>
          <p className="text-base sm:text-lg text-[#30332D]/80 leading-relaxed">
            Curated storefront builds, Framer digital experiences and self-initiated Shopify architecture studies—each clearly labelled by scope and status.
          </p>
        </header>

        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#C8BBA6]"
          role="tablist"
          aria-label="Filter work by category"
        >
          {WORK_CATEGORIES.map((category) => {
            const active = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'px-4 py-2 rounded-full font-mono text-xs transition-all duration-300',
                  active
                    ? 'bg-[#30332D] text-[#F2EEE4]'
                    : 'bg-[#FAF7F0] border border-[#C8BBA6] text-[#30332D]/80 hover:border-[#30332D]'
                )}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Lead Project */}
        {leadItem && (
          <EditorialReveal>
            <Link
              to={`/work/${leadItem.slug}`}
              className="group block rounded-3xl border border-[#C8BBA6] bg-[#E7DFD1]/55 p-6 sm:p-10 hover:border-[#30332D]/50 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <StorefrontBrowserFrame
                    urlLabel={
                      leadItem.liveUrl
                        ? leadItem.liveUrl.replace('https://', '')
                        : `${leadItem.slug}.concept-preview`
                    }
                    brandTitle={leadItem.title}
                    collectionTag={leadItem.category}
                    headline={leadItem.subtitle}
                    canvasColor={leadItem.previewTheme.canvas}
                    surfaceColor={leadItem.previewTheme.surface}
                    inkColor={leadItem.previewTheme.ink}
                    accentColor={leadItem.previewTheme.accent}
                    heroImage={leadItem.previewTheme.heroImage}
                    isConcept={leadItem.isConcept}
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#8C7964]">
                      {leadItem.index} / {leadItem.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F2EEE4] border border-[#C8BBA6] text-[#A65D48]">
                      {leadItem.badge}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#30332D] group-hover:text-[#A65D48] transition-colors">
                    {leadItem.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#30332D]/82 leading-relaxed">
                    {leadItem.overview}
                  </p>
                  <div className="pt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#30332D]">
                    <span>Inspect case study</span>
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </div>
            </Link>
          </EditorialReveal>
        )}

        {/* Editorial Project Index */}
        {restItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {restItems.map((item, idx) => (
              <EditorialReveal
                key={item.slug}
                delay={idx * 0.06}
                className={
                  item.aspect === 'portrait'
                    ? 'md:col-span-5'
                    : 'md:col-span-7'
                }
              >
                <Link
                  to={`/work/${item.slug}`}
                  className="group h-full flex flex-col justify-between rounded-3xl border border-[#C8BBA6] bg-[#FAF7F0] p-6 hover:border-[#30332D]/50 transition-colors gap-6"
                >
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
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[#8C7964]">
                        {item.index} · {item.category}
                      </span>
                      <span className="text-[#A65D48]">{item.badge}</span>
                    </div>
                    <h3 className="font-display text-2xl font-medium tracking-tight text-[#30332D] group-hover:text-[#A65D48] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#30332D]/80 leading-relaxed">
                      {item.overview}
                    </p>
                  </div>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        )}

        {/* Closing CTA */}
        <div className="rounded-3xl bg-[#E7DFD1] border border-[#C8BBA6] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-3xl font-medium tracking-tight text-[#30332D]">
              Have a project in mind?
            </h2>
            <p className="text-sm sm:text-base text-[#30332D]/80">
              Start a scoped build conversation or request a complimentary 24-hour homepage design preview for your brand.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenDrawer('project')}
              className="px-6 py-3 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs hover:bg-[#A65D48] transition-colors"
            >
              Start a Project
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer('mockup')}
              className="px-6 py-3 rounded-full border border-[#30332D]/35 bg-[#F2EEE4] text-[#30332D] font-mono text-xs hover:border-[#30332D] transition-colors"
            >
              Get Your 24H Mockup
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
