import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Globe, PlayCircle } from '@phosphor-icons/react'
import { EXTRACTED_WORK_ITEMS } from '../data/workExtracted'

interface WorkDetailPageV2Props {
  onOpenDrawer: (mode: 'mockup' | 'project') => void
}

export function WorkDetailPageV2({ onOpenDrawer }: WorkDetailPageV2Props) {
  const { slug } = useParams<{ slug: string }>()
  const item =
    EXTRACTED_WORK_ITEMS.find((w) => w.slug === slug) ?? EXTRACTED_WORK_ITEMS[0]
  const [showClip, setShowClip] = useState(item.hasClip)

  const related = EXTRACTED_WORK_ITEMS.filter(
    (w) => w.slug !== item.slug && w.category === item.category
  ).slice(0, 3)

  const fallbackRelated =
    related.length > 0
      ? related
      : EXTRACTED_WORK_ITEMS.filter((w) => w.slug !== item.slug).slice(0, 3)

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#8C7964] hover:text-[#30332D]"
          >
            <ArrowLeft size={14} />
            <span>Back to Selected Work ({EXTRACTED_WORK_ITEMS.length})</span>
          </Link>
          <span className="px-3 py-1 rounded-full bg-[#E7DFD1] border border-[#C8BBA6] font-mono text-[11px] text-[#A65D48]">
            {item.index} · {item.category}
          </span>
        </div>

        <header className="space-y-4 max-w-3xl">
          <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.04] tracking-[-0.03em] text-[#30332D]">
            {item.title}
          </h1>
          <p className="text-base sm:text-lg text-[#30332D]/82 leading-relaxed">
            {item.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs hover:bg-[#A65D48] transition-colors"
              >
                <Globe size={14} />
                <span>Visit Live Storefront</span>
                <ArrowUpRight size={14} />
              </a>
            )}
            <button
              type="button"
              onClick={() => onOpenDrawer('project')}
              className="px-5 py-2.5 rounded-full border border-[#C8BBA6] bg-[#FAF7F0] font-mono text-xs text-[#30332D] hover:border-[#30332D] transition-colors"
            >
              Start a Similar Build
            </button>
          </div>
        </header>

        {/* Browser Frame with Live Motion Clip / Still Switcher */}
        <div className="rounded-3xl border border-[#C8BBA6] bg-[#E7DFD1]/60 p-4 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-[#8C7964]">
              {item.liveUrl}
            </span>
            {item.hasClip && (
              <div className="inline-flex p-1 rounded-full bg-[#F2EEE4] border border-[#C8BBA6]">
                <button
                  type="button"
                  onClick={() => setShowClip(true)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] ${
                    showClip ? 'bg-[#30332D] text-[#F2EEE4]' : 'text-[#8C7964]'
                  }`}
                >
                  <PlayCircle size={12} weight="fill" />
                  <span>Animated Walkthrough</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowClip(false)}
                  className={`px-3 py-1 rounded-full font-mono text-[10px] ${
                    !showClip ? 'bg-[#30332D] text-[#F2EEE4]' : 'text-[#8C7964]'
                  }`}
                >
                  Hero Still
                </button>
              </div>
            )}
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#C8BBA6] bg-[#FAF7F0] sds-browser-shadow">
            <img
              src={showClip && item.clipUrl ? item.clipUrl : item.image}
              alt={item.title}
              className="w-full max-h-[580px] object-cover"
            />
          </div>
        </div>

        {/* Architectural Spec Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-[#C8BBA6] py-10">
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C7964]">
              Category &amp; Focus
            </span>
            <p className="font-display text-lg font-medium text-[#30332D]">
              {item.category}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {item.tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-[#E7DFD1] font-mono text-[10px] text-[#30332D]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C7964]">
              Technical Architecture
            </span>
            <div className="flex flex-wrap gap-1.5">
              {item.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-[#FAF7F0] border border-[#C8BBA6] font-mono text-[10px] text-[#30332D]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C7964]">
              Archive Source
            </span>
            <p className="text-sm text-[#30332D]/82">{item.source}</p>
          </div>
        </div>

        {/* Related Storefronts */}
        <div className="space-y-5">
          <h2 className="font-display text-2xl font-medium text-[#30332D]">
            More in {item.category}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {fallbackRelated.map((rel) => (
              <Link
                key={rel.slug}
                to={`/work/${rel.slug}`}
                className="rounded-2xl border border-[#C8BBA6] bg-[#FAF7F0] p-4 hover:border-[#30332D]/55 transition-colors space-y-3"
              >
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#E7DFD1]">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] text-[#8C7964]">
                  <span>{rel.index} · {rel.category}</span>
                  <ArrowUpRight size={13} />
                </div>
                <h3 className="font-display text-lg font-medium text-[#30332D]">
                  {rel.brand}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
