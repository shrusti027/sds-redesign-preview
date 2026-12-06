import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from '@phosphor-icons/react'
import { WORK_ITEMS } from '../data/work'
import {
  MobileStorefrontFrame,
  StorefrontBrowserFrame,
} from '../components/storefront/StorefrontMockup'

interface WorkDetailPageProps {
  onOpenDrawer: (mode: 'mockup' | 'project') => void
}

export function WorkDetailPage({ onOpenDrawer }: WorkDetailPageProps) {
  const { slug } = useParams<{ slug: string }>()
  const item = WORK_ITEMS.find((w) => w.slug === slug) ?? WORK_ITEMS[0]
  const related = WORK_ITEMS.filter((w) => w.slug !== item.slug).slice(0, 2)

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-14">
        <div className="flex items-center justify-between">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#8C7964] hover:text-[#30332D]"
          >
            <ArrowLeft size={14} />
            <span>Back to Selected Work</span>
          </Link>
          <span className="px-3 py-1 rounded-full bg-[#E7DFD1] border border-[#C8BBA6] font-mono text-[11px] text-[#A65D48]">
            {item.badge}
          </span>
        </div>

        <header className="space-y-4 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-[#8C7964]">
            {item.index} · {item.category} · {item.clientIndustry}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.04] tracking-[-0.03em] text-[#30332D]">
            {item.title}
          </h1>
          <p className="text-lg text-[#30332D]/82 leading-relaxed">
            {item.overview}
          </p>
          {item.liveUrl && (
            <div className="pt-2">
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs hover:bg-[#A65D48] transition-colors"
              >
                <span>Visit Live Showcase</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          )}
        </header>

        {/* Desktop & Mobile Storefront Views */}
        <div className="relative rounded-3xl border border-[#C8BBA6] bg-[#E7DFD1]/50 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-9">
              <StorefrontBrowserFrame
                urlLabel={
                  item.liveUrl
                    ? item.liveUrl.replace('https://', '')
                    : `${item.slug}.concept-preview`
                }
                brandTitle={item.title}
                collectionTag={item.category}
                headline={item.subtitle}
                canvasColor={item.previewTheme.canvas}
                surfaceColor={item.previewTheme.surface}
                inkColor={item.previewTheme.ink}
                accentColor={item.previewTheme.accent}
                heroImage={item.previewTheme.heroImage}
                isConcept={item.isConcept}
              />
            </div>
            <div className="lg:col-span-3 flex justify-center">
              <MobileStorefrontFrame
                brandTitle={item.title}
                tag="RESPONSIVE VIEW"
                accentColor={item.previewTheme.accent}
              />
            </div>
          </div>
        </div>

        {/* Case Study Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-y border-[#C8BBA6] py-12">
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C7964]">
              Challenge
            </span>
            <p className="text-base text-[#30332D]/85 leading-relaxed">
              {item.challenge}
            </p>
          </div>
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C7964]">
              Approach
            </span>
            <p className="text-base text-[#30332D]/85 leading-relaxed">
              {item.approach}
            </p>
          </div>
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C7964]">
              Design &amp; Engineering
            </span>
            <p className="text-base text-[#30332D]/85 leading-relaxed">
              {item.designAndDev}
            </p>
          </div>
          <div className="space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C7964]">
              Interaction &amp; Motion
            </span>
            <p className="text-base text-[#30332D]/85 leading-relaxed">
              {item.interactionNote}
            </p>
          </div>
        </div>

        {/* Deliverables & Verification */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-[#C8BBA6] bg-[#FAF7F0] p-6 space-y-4">
            <h2 className="font-display text-xl font-medium text-[#30332D]">
              Deliverables
            </h2>
            <ul className="space-y-2 text-sm text-[#30332D]/85">
              {item.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A65D48]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#C8BBA6] bg-[#E7DFD1]/60 p-6 space-y-4">
            <h2 className="font-display text-xl font-medium text-[#30332D]">
              Verification &amp; Scope Notes
            </h2>
            <ul className="space-y-2 text-sm text-[#30332D]/85">
              {item.verifiedNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#777C61] shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Work */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-medium text-[#30332D]">
              Related work
            </h2>
            <button
              type="button"
              onClick={() => onOpenDrawer('project')}
              className="font-mono text-xs text-[#A65D48] hover:underline underline-offset-4"
            >
              Start a similar project →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/work/${rel.slug}`}
                className="p-6 rounded-2xl border border-[#C8BBA6] bg-[#FAF7F0] hover:border-[#30332D]/50 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#8C7964]">
                  <span>{rel.index} · {rel.category}</span>
                  <span className="text-[#A65D48]">{rel.badge}</span>
                </div>
                <h3 className="font-display text-2xl font-medium text-[#30332D]">
                  {rel.title}
                </h3>
                <p className="text-sm text-[#30332D]/80">{rel.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
