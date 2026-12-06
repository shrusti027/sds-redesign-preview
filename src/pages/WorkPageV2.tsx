import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { animate, svg } from 'animejs'
import {
  ArrowUpRight,
  MagnifyingGlass,
  Rows,
  SquaresFour,
  X,
  PlayCircle,
  Globe,
} from '@phosphor-icons/react'
import {
  EXTRACTED_WORK_CATEGORIES,
  EXTRACTED_WORK_ITEMS,
  type ExtractedWorkItem,
} from '../data/workExtracted'
import { WorkBrowserCard } from '../components/work/WorkBrowserCard'
import { cn } from '../lib/utils'

interface WorkPageV2Props {
  onOpenDrawer: (mode: 'mockup' | 'project') => void
}

const SDS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const SHORT_CATEGORY_LABELS: Record<string, string> = {
  All: 'All',
  'Framer & Digital': 'Framer',
  'Home & Garden': 'Home',
  Fashion: 'Fashion',
  'Food & Beverage': 'Food & Bev',
  Jewelry: 'Jewelry',
  Beauty: 'Beauty',
  'Sports & Outdoors': 'Sports',
  'Specialty Retail': 'Specialty',
  'Health & Wellness': 'Health',
}

export function WorkPageV2({ onOpenDrawer }: WorkPageV2Props) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid')
  const [showAllGrid, setShowAllGrid] = useState(false)
  const [hoveredIndexItem, setHoveredIndexItem] = useState<ExtractedWorkItem>(
    EXTRACTED_WORK_ITEMS[1] ?? EXTRACTED_WORK_ITEMS[0]
  )
  const [quickItem, setQuickItem] = useState<ExtractedWorkItem | null>(null)
  const [quickShowClip, setQuickShowClip] = useState(true)
  const archLineRef = useRef<SVGSVGElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !archLineRef.current) return
    const drawables = svg.createDrawable(
      archLineRef.current.querySelectorAll('.sds-work-rule')
    )
    if (drawables.length > 0) {
      animate(drawables, {
        draw: ['0 0', '0 1'],
        duration: 950,
        ease: 'outCubic',
      })
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault()
        searchRef.current?.focus()
      }
      if (e.key === 'Escape' && quickItem) {
        setQuickItem(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [quickItem])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return EXTRACTED_WORK_ITEMS.filter((item) => {
      const catMatch =
        activeCategory === 'All' || item.category === activeCategory
      if (!catMatch) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        item.tech.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [activeCategory, query])

  const leadItem = filtered[0]
  const gridItems = filtered.slice(1)
  const visibleGridItems =
    showAllGrid || activeCategory !== 'All' || query.trim()
      ? gridItems
      : gridItems.slice(0, 12)

  return (
    <div className="py-10 sm:py-16 relative bg-[#F2EEE4]">
      {/* Subtle Shoji Hairline Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[440px] sds-arch-grid opacity-30 pointer-events-none [mask-image:linear-gradient(to_bottom,black_30%,transparent)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        {/* ==========================================================
            JAPANESE EDITORIAL HEADER (Ma Whitespace + Tategaki Axis)
        ========================================================== */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-2 pb-4">
          <div className="lg:col-span-8 flex gap-4 sm:gap-6 items-start">
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col items-center gap-3 pt-1.5"
            >
              <span className="w-2.5 h-2.5 bg-[#A65D48] inline-block" />
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8C7964] [writing-mode:vertical-rl]">
                ARCHIVE · 01—41
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#777C61]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C7964]">
                  SELECTED WORK · SHOPIFY &amp; DIGITAL CRAFT
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.02] tracking-[-0.03em] text-[#30332D]">
                A collection of ideas,{' '}
                <span className="text-[#A65D48]">made tangible.</span>
              </h1>
              <p className="text-sm sm:text-base text-[#30332D]/78 leading-relaxed max-w-2xl">
                Storefront builds, custom Liquid architecture and Framer experiences—curated with quiet discipline, clear hierarchy and interactive hover walkthroughs.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="border border-[#C8BBA6] bg-[#E7DFD1]/60 px-4 py-3 flex items-center gap-4">
              <div>
                <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-[#8C7964]">
                  CATALOGUE INDEX
                </span>
                <span className="font-display text-xl font-medium text-[#30332D]">
                  {EXTRACTED_WORK_ITEMS.length} Storefronts
                </span>
              </div>
              <span className="w-px h-8 bg-[#C8BBA6]" />
              <div>
                <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-[#8C7964]">
                  DISCIPLINES
                </span>
                <span className="font-display text-xl font-medium text-[#777C61]">
                  {EXTRACTED_WORK_CATEGORIES.length - 1} Sectors
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Anime.js Architectural Horizon Line */}
        <svg
          ref={archLineRef}
          viewBox="0 0 1200 8"
          className="w-full h-2 overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <line x1="0" y1="4" x2="1200" y2="4" stroke="#C8BBA6" strokeWidth="1" />
          <line
            x1="0"
            y1="4"
            x2="1200"
            y2="4"
            stroke="#A65D48"
            strokeWidth="1.5"
            className="sds-work-rule"
          />
        </svg>

        {/* ==========================================================
            UNIFIED SHOJI COMMAND BAR (Zero Misaligned Pills)
        ========================================================== */}
        <div className="border border-[#C8BBA6] bg-[#FAF7F0] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Status & Hanko Counter */}
          <div className="lg:col-span-3 px-4 py-3 border-b lg:border-b-0 lg:border-r border-[#C8BBA6] flex items-center justify-between bg-[#E7DFD1]/45">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#A65D48] inline-block" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#30332D]">
                Showing {String(filtered.length).padStart(2, '0')} /{' '}
                {EXTRACTED_WORK_ITEMS.length}
              </span>
            </div>
            <span className="font-mono text-[10px] text-[#777C61]">
              {activeCategory === 'All' ? 'ALL SECTORS' : SHORT_CATEGORY_LABELS[activeCategory]}
            </span>
          </div>

          {/* Seamless Inline Search */}
          <div className="lg:col-span-6 relative border-b lg:border-b-0 lg:border-r border-[#C8BBA6] flex items-center">
            <MagnifyingGlass
              size={15}
              className="absolute left-4 text-[#8C7964] pointer-events-none"
            />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by brand, sector or Shopify capability..."
              aria-label="Search work archive"
              className="w-full h-full pl-11 pr-14 py-3 bg-transparent text-sm text-[#30332D] placeholder:text-[#8C7964]/75 focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 px-2 py-1 bg-[#E7DFD1] font-mono text-[10px] text-[#30332D] hover:bg-[#DDD3C2]"
              >
                CLEAR
              </button>
            ) : (
              <kbd className="hidden sm:inline-block absolute right-3.5 px-2 py-0.5 bg-[#E7DFD1] border border-[#C8BBA6] font-mono text-[10px] text-[#8C7964]">
                /
              </kbd>
            )}
          </div>

          {/* Edge-to-Edge Architectural Mode Toggle */}
          <div className="lg:col-span-3 grid grid-cols-2 divide-x divide-[#C8BBA6]">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={cn(
                'py-3 px-4 font-mono text-[11px] uppercase tracking-wider flex items-center justify-center gap-2 transition-colors',
                viewMode === 'grid'
                  ? 'bg-[#30332D] text-[#F2EEE4]'
                  : 'bg-[#FAF7F0] text-[#30332D]/78 hover:bg-[#E7DFD1]/60'
              )}
            >
              <SquaresFour size={14} />
              <span>Showcase</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('index')}
              className={cn(
                'py-3 px-4 font-mono text-[11px] uppercase tracking-wider flex items-center justify-center gap-2 transition-colors',
                viewMode === 'index'
                  ? 'bg-[#30332D] text-[#F2EEE4]'
                  : 'bg-[#FAF7F0] text-[#30332D]/78 hover:bg-[#E7DFD1]/60'
              )}
            >
              <Rows size={14} />
              <span>Ledger</span>
            </button>
          </div>
        </div>

        {/* ==========================================================
            SINGLE-ROW SHOJI HAIRLINE CATEGORY RAIL (No Wrapping Pills!)
        ========================================================== */}
        <nav
          aria-label="Filter projects by category"
          className="border-y border-[#C8BBA6] bg-[#E7DFD1]/35 overflow-x-auto"
        >
          <div
            role="tablist"
            className="flex items-stretch min-w-max lg:min-w-0 lg:w-full divide-x divide-[#C8BBA6]/65"
          >
            {EXTRACTED_WORK_CATEGORIES.map((category) => {
              const active = activeCategory === category
              const count =
                category === 'All'
                  ? EXTRACTED_WORK_ITEMS.length
                  : EXTRACTED_WORK_ITEMS.filter((x) => x.category === category).length
              const label = SHORT_CATEGORY_LABELS[category] ?? category

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'relative lg:flex-1 px-3.5 py-3 font-mono text-[11px] transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap',
                    active
                      ? 'bg-[#F2EEE4] text-[#30332D] font-medium'
                      : 'text-[#8C7964] hover:text-[#30332D] hover:bg-[#F2EEE4]/55'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="sds-shoji-cat-underline"
                      transition={{ duration: 0.3, ease: SDS_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#A65D48]"
                    />
                  )}
                  {active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#777C61] shrink-0" />
                  )}
                  <span>{label}</span>
                  <sup
                    className={cn(
                      'text-[9px] ml-0.5',
                      active ? 'text-[#A65D48]' : 'text-[#8C7964]/80'
                    )}
                  >
                    {String(count).padStart(2, '0')}
                  </sup>
                </button>
              )
            })}
          </div>
        </nav>

        {/* ==========================================================
            VIEW 1: STRICTLY ALIGNED ARCHITECTURAL SHOWCASE
        ========================================================== */}
        {viewMode === 'grid' ? (
          <div className="space-y-8">
            {filtered.length === 0 ? (
              <div className="border border-[#C8BBA6] bg-[#FAF7F0] p-12 text-center space-y-3">
                <p className="font-display text-xl text-[#30332D]">
                  No storefronts match &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setActiveCategory('All')
                  }}
                  className="px-5 py-2.5 bg-[#30332D] text-[#F2EEE4] font-mono text-xs"
                >
                  Reset archive filters
                </button>
              </div>
            ) : (
              <>
                {/* Full-Width Asymmetric Spotlight (Zero mismatched sibling!) */}
                {leadItem && (
                  <WorkBrowserCard
                    item={leadItem}
                    variant="spotlight"
                    onQuickInspect={(it) => {
                      setQuickShowClip(it.hasClip)
                      setQuickItem(it)
                    }}
                  />
                )}

                {/* Uniform-Height 3-Column Shoji Grid */}
                {visibleGridItems.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                    {visibleGridItems.map((item) => (
                      <WorkBrowserCard
                        key={item.slug}
                        item={item}
                        variant="grid"
                        onQuickInspect={(it) => {
                          setQuickShowClip(it.hasClip)
                          setQuickItem(it)
                        }}
                      />
                    ))}
                  </div>
                )}

                {activeCategory === 'All' &&
                  !query.trim() &&
                  !showAllGrid &&
                  gridItems.length > 12 && (
                    <div className="pt-2 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setShowAllGrid(true)}
                        className="px-7 py-3.5 border border-[#30332D] bg-[#30332D] text-[#F2EEE4] font-mono text-xs uppercase tracking-wider hover:bg-[#A65D48] hover:border-[#A65D48] transition-colors"
                      >
                        Reveal Remaining {gridItems.length - 12} Archived Works (All{' '}
                        {EXTRACTED_WORK_ITEMS.length})
                      </button>
                    </div>
                  )}
              </>
            )}
          </div>
        ) : (
          /* ==========================================================
              VIEW 2: JAPANESE EDITORIAL INDEX LEDGER
          ========================================================== */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-[#C8BBA6] bg-[#FAF7F0] items-start">
            <div className="lg:col-span-7 divide-y divide-[#C8BBA6] lg:border-r border-[#C8BBA6]">
              <div className="px-4 py-2.5 bg-[#E7DFD1] grid grid-cols-12 font-mono text-[10px] uppercase tracking-wider text-[#8C7964]">
                <span className="col-span-2">No.</span>
                <span className="col-span-5">Brand</span>
                <span className="col-span-3">Sector</span>
                <span className="col-span-2 text-right">Action</span>
              </div>
              {filtered.map((item) => {
                const isHovered = hoveredIndexItem?.slug === item.slug
                return (
                  <div
                    key={item.slug}
                    onMouseEnter={() => setHoveredIndexItem(item)}
                    className={cn(
                      'px-4 py-3 grid grid-cols-12 items-center gap-2 transition-colors',
                      isHovered ? 'bg-[#E7DFD1]/75' : 'hover:bg-[#F2EEE4]'
                    )}
                  >
                    <span className="col-span-2 font-mono text-[11px] text-[#A65D48]">
                      {item.index}
                    </span>
                    <Link
                      to={`/work/${item.slug}`}
                      className="col-span-5 font-display text-sm sm:text-base font-medium text-[#30332D] hover:text-[#A65D48] truncate"
                    >
                      {item.brand}
                    </Link>
                    <span className="col-span-3 font-mono text-[10px] text-[#777C61] truncate">
                      {SHORT_CATEGORY_LABELS[item.category] ?? item.category}
                    </span>
                    <div className="col-span-2 flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setQuickShowClip(item.hasClip)
                          setQuickItem(item)
                        }}
                        className="px-2 py-0.5 border border-[#C8BBA6] bg-[#F2EEE4] font-mono text-[10px] text-[#30332D] hover:bg-[#30332D] hover:text-[#F2EEE4] transition-colors"
                      >
                        View
                      </button>
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${item.brand} live`}
                          className="w-6 h-6 border border-[#C8BBA6] flex items-center justify-center text-[#30332D] hover:border-[#30332D]"
                        >
                          <ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24 p-5 bg-[#F2EEE4]">
              {hoveredIndexItem && (
                <WorkBrowserCard
                  item={hoveredIndexItem}
                  variant="grid"
                  onQuickInspect={(it) => {
                    setQuickShowClip(it.hasClip)
                    setQuickItem(it)
                  }}
                />
              )}
            </div>
          </div>
        )}

        {/* Closing Architectural CTA */}
        <div className="border border-[#30332D] bg-[#30332D] text-[#F2EEE4] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#A65D48] inline-block" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B59A78]">
                STUDIO ENGAGEMENT
              </span>
            </div>
            <h2 className="font-display text-3xl font-medium tracking-tight">
              Have a project in mind?
            </h2>
            <p className="text-sm sm:text-base text-[#F2EEE4]/80">
              Start a scoped Shopify engagement or request a complimentary 24-hour homepage design preview.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenDrawer('project')}
              className="px-6 py-3.5 bg-[#F2EEE4] text-[#30332D] font-mono text-xs uppercase tracking-wider hover:bg-[#E7DFD1] transition-colors"
            >
              Start a Project
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer('mockup')}
              className="px-6 py-3.5 border border-[#F2EEE4]/35 text-[#F2EEE4] font-mono text-xs uppercase tracking-wider hover:bg-[#A65D48] hover:border-[#A65D48] transition-colors"
            >
              Get Your 24H Mockup
            </button>
          </div>
        </div>
      </div>

      {/* Quick Preview Modal */}
      <AnimatePresence>
        {quickItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-work-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickItem(null)}
              className="fixed inset-0 bg-[#30332D]/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: SDS_EASE }}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[#C8BBA6] bg-[#F2EEE4] p-6 sm:p-8 space-y-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#C8BBA6] pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#A65D48]">
                    {quickItem.index} · {quickItem.category}
                  </span>
                  <h2
                    id="quick-work-title"
                    className="font-display text-2xl sm:text-3xl font-medium text-[#30332D] mt-1"
                  >
                    {quickItem.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickItem(null)}
                  aria-label="Close preview"
                  className="w-9 h-9 border border-[#C8BBA6] bg-[#FAF7F0] flex items-center justify-center hover:border-[#30332D]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="border border-[#C8BBA6] overflow-hidden bg-[#E7DFD1]">
                <div className="flex items-center justify-between px-4 py-2 bg-[#E7DFD1] border-b border-[#C8BBA6]">
                  <span className="font-mono text-[10px] text-[#8C7964]">
                    {quickItem.liveUrl}
                  </span>
                  {quickItem.hasClip && (
                    <button
                      type="button"
                      onClick={() => setQuickShowClip((v) => !v)}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#30332D] text-[#F2EEE4] font-mono text-[10px]"
                    >
                      <PlayCircle size={11} weight="fill" />
                      <span>
                        {quickShowClip ? 'Showing Motion Clip' : 'Show Motion Clip'}
                      </span>
                    </button>
                  )}
                </div>
                <img
                  src={
                    quickShowClip && quickItem.clipUrl
                      ? quickItem.clipUrl
                      : quickItem.image
                  }
                  alt={quickItem.title}
                  className="w-full max-h-[420px] object-cover"
                />
              </div>

              <p className="text-sm sm:text-base text-[#30332D]/85 leading-relaxed">
                {quickItem.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {quickItem.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 bg-[#E7DFD1] border border-[#C8BBA6] font-mono text-[11px] text-[#30332D]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-[#C8BBA6] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    to={`/work/${quickItem.slug}`}
                    onClick={() => setQuickItem(null)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#30332D] text-[#F2EEE4] font-mono text-xs hover:bg-[#A65D48] transition-colors"
                  >
                    <span>Full Case Study</span>
                    <ArrowUpRight size={14} />
                  </Link>
                  {quickItem.liveUrl && (
                    <a
                      href={quickItem.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-[#C8BBA6] bg-[#FAF7F0] font-mono text-xs text-[#30332D] hover:border-[#30332D]"
                    >
                      <Globe size={14} />
                      <span>Visit Live Store</span>
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuickItem(null)
                    onOpenDrawer('project')
                  }}
                  className="font-mono text-xs text-[#A65D48] hover:underline underline-offset-4"
                >
                  Build something similar →
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
