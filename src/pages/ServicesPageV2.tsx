import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  MagnifyingGlass,
  X,
  SquaresFour,
  Rows,
  ArrowUpRight,
} from '@phosphor-icons/react'
import { SERVICE_FAMILIES, TOTAL_SERVICE_COUNT } from '../data/services'
import { ServiceVisualStage } from '../components/services/ServiceVisualStage'
import { cn } from '../lib/utils'

interface ServicesPageV2Props {
  onOpenDrawer: (mode: 'mockup' | 'project') => void
}

const QUICK_TAGS = ['Liquid', 'ERP', '3D', 'CRO', 'Migration', 'AI', 'B2B', 'Figma']
const SDS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function ServicesPageV2({ onOpenDrawer }: ServicesPageV2Props) {
  const [viewMode, setViewMode] = useState<'studio' | 'atlas'>('studio')
  const [activeFamilyId, setActiveFamilyId] = useState(SERVICE_FAMILIES[0].id)
  const [activeOfferingId, setActiveOfferingId] = useState(
    SERVICE_FAMILIES[0].offerings[0].id
  )
  const [query, setQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Press "/" to jump into animated search bar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const activeFamily = useMemo(
    () =>
      SERVICE_FAMILIES.find((f) => f.id === activeFamilyId) ?? SERVICE_FAMILIES[0],
    [activeFamilyId]
  )

  const activeOffering = useMemo(
    () =>
      activeFamily.offerings.find((o) => o.id === activeOfferingId) ??
      activeFamily.offerings[0],
    [activeFamily, activeOfferingId]
  )

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return SERVICE_FAMILIES.flatMap((fam) =>
      fam.offerings
        .filter(
          (o) =>
            o.name.toLowerCase().includes(q) ||
            o.description.toLowerCase().includes(q) ||
            fam.title.toLowerCase().includes(q)
        )
        .map((o) => ({ family: fam, offering: o }))
    )
  }, [query])

  const selectFamily = (familyId: string) => {
    const fam = SERVICE_FAMILIES.find((f) => f.id === familyId)
    if (!fam) return
    setActiveFamilyId(fam.id)
    setActiveOfferingId(fam.offerings[0].id)
    setViewMode('studio')
  }

  const selectResult = (familyId: string, offeringId: string) => {
    setActiveFamilyId(familyId)
    setActiveOfferingId(offeringId)
    setQuery('')
    setViewMode('studio')
  }

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        {/* Compact Header + Kokonut-Style Animated Action Search */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6 border-b border-[#C8BBA6]">
          <div className="lg:col-span-6 space-y-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A65D48]">
              VISUAL CAPABILITY ATLAS · {TOTAL_SERVICE_COUNT} OFFERINGS
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-medium leading-[1.05] tracking-[-0.03em] text-[#30332D]">
              End-to-end creative and commerce solutions.
            </h1>
          </div>

          {/* Animated Action Search Bar */}
          <div className="lg:col-span-6 space-y-2.5">
            <motion.div
              animate={{
                boxShadow: searchFocused
                  ? '0 10px 30px -10px rgba(166, 93, 72, 0.28)'
                  : '0 2px 10px -4px rgba(48, 51, 45, 0.08)',
              }}
              transition={{ duration: 0.25 }}
              className={cn(
                'relative rounded-full bg-[#FAF7F0] border transition-colors',
                searchFocused ? 'border-[#A65D48]' : 'border-[#C8BBA6]'
              )}
            >
              <MagnifyingGlass
                size={16}
                className={cn(
                  'absolute left-4 top-1/2 -translate-y-1/2 transition-colors',
                  searchFocused ? 'text-[#A65D48]' : 'text-[#8C7964]'
                )}
              />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search all ${TOTAL_SERVICE_COUNT} capabilities (press /)...`}
                aria-label="Search capabilities"
                className="w-full pl-11 pr-24 py-3.5 rounded-full bg-transparent text-sm text-[#30332D] placeholder:text-[#8C7964]/75 focus:outline-none"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="w-7 h-7 rounded-full bg-[#E7DFD1] flex items-center justify-center text-[#30332D] hover:bg-[#DDD3C2]"
                  >
                    <X size={13} />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-flex px-2 py-0.5 rounded-md bg-[#E7DFD1] border border-[#C8BBA6] font-mono text-[10px] text-[#8C7964]">
                    /
                  </kbd>
                )}
              </div>
            </motion.div>

            {/* Quick Animated Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#8C7964] mr-1">
                Quick jump:
              </span>
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(query === tag ? '' : tag)}
                  className={cn(
                    'px-2.5 py-0.5 rounded-full font-mono text-[10px] border transition-colors',
                    query.toLowerCase() === tag.toLowerCase()
                      ? 'bg-[#30332D] text-[#F2EEE4] border-[#30332D]'
                      : 'bg-[#FAF7F0] text-[#30332D]/80 border-[#C8BBA6] hover:border-[#30332D]'
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Live Animated Search Results Drawer (when typing) */}
        <AnimatePresence>
          {query.trim() && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: SDS_EASE }}
              className="rounded-2xl border border-[#C8BBA6] bg-[#FAF7F0] p-5 space-y-4"
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-[#A65D48]">
                  {searchResults.length} matching capabilities for &ldquo;{query}&rdquo;
                </span>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-[#8C7964] hover:text-[#30332D] underline underline-offset-4"
                >
                  Clear filter
                </button>
              </div>

              {searchResults.length === 0 ? (
                <p className="text-sm text-[#8C7964]">
                  No exact match. Try searching &ldquo;Shopify&rdquo;, &ldquo;API&rdquo;, &ldquo;3D&rdquo;, or switch to the All 53 Atlas view.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {searchResults.map(({ family, offering }) => (
                    <button
                      key={offering.id}
                      type="button"
                      onClick={() => selectResult(family.id, offering.id)}
                      className="text-left p-3.5 rounded-xl border border-[#C8BBA6] bg-[#F2EEE4] hover:border-[#30332D] transition-colors flex items-start justify-between gap-2 group"
                    >
                      <div className="space-y-0.5">
                        <span className="font-mono text-[10px] text-[#A65D48]">
                          Family {family.code}
                        </span>
                        <p className="font-display text-sm font-medium text-[#30332D] group-hover:text-[#A65D48] transition-colors">
                          {offering.name}
                        </p>
                      </div>
                      <ArrowUpRight size={14} className="shrink-0 mt-1 text-[#8C7964]" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Family Switcher Tabs + Studio / All-53-Atlas Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Service families"
          >
            {SERVICE_FAMILIES.map((fam) => {
              const isSelected = viewMode === 'studio' && activeFamily.id === fam.id
              return (
                <button
                  key={fam.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectFamily(fam.id)}
                  className={cn(
                    'relative px-3.5 py-2 rounded-full font-mono text-[11px] transition-colors',
                    isSelected
                      ? 'text-[#F2EEE4]'
                      : 'text-[#30332D]/80 bg-[#FAF7F0] border border-[#C8BBA6] hover:border-[#30332D]'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="sds-service-family-pill"
                      transition={{ duration: 0.35, ease: SDS_EASE }}
                      className="absolute inset-0 rounded-full bg-[#30332D]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{fam.code}.</span>
                    <span className="hidden sm:inline">
                      {fam.title.split(',')[0].split('&')[0].trim()}
                    </span>
                    <span
                      className={cn(
                        'text-[10px]',
                        isSelected ? 'text-[#B59A78]' : 'text-[#8C7964]'
                      )}
                    >
                      ({fam.offerings.length})
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* Studio Visual Split vs Compact All-53 Atlas */}
          <div className="inline-flex p-1 rounded-full bg-[#E7DFD1] border border-[#C8BBA6] self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('studio')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] transition-colors',
                viewMode === 'studio'
                  ? 'bg-[#30332D] text-[#F2EEE4]'
                  : 'text-[#30332D]/75 hover:text-[#30332D]'
              )}
            >
              <Rows size={13} />
              <span>Interactive Stage</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('atlas')}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] transition-colors',
                viewMode === 'atlas'
                  ? 'bg-[#30332D] text-[#F2EEE4]'
                  : 'text-[#30332D]/75 hover:text-[#30332D]'
              )}
            >
              <SquaresFour size={13} />
              <span>All {TOTAL_SERVICE_COUNT} Atlas</span>
            </button>
          </div>
        </div>

        {/* ============================================================
            MODE 1: INTERACTIVE VISUAL STAGE (Short, Zero Endless Scroll)
        ============================================================ */}
        {viewMode === 'studio' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Compact Clickable Capability Tiles */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-baseline justify-between px-1">
                <h2 className="font-display text-lg font-medium text-[#30332D]">
                  {activeFamily.code}. {activeFamily.title}
                </h2>
                <span className="font-mono text-[10px] text-[#8C7964]">
                  {activeFamily.offerings.length} items
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {activeFamily.offerings.map((offering, idx) => {
                  const selected = offering.id === activeOffering.id
                  return (
                    <button
                      key={offering.id}
                      type="button"
                      onClick={() => setActiveOfferingId(offering.id)}
                      className={cn(
                        'w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3',
                        selected
                          ? 'bg-[#30332D] text-[#F2EEE4] border-[#30332D]'
                          : 'bg-[#FAF7F0] text-[#30332D] border-[#C8BBA6] hover:bg-[#E7DFD1]/60'
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={cn(
                            'font-mono text-[10px] shrink-0',
                            selected ? 'text-[#B59A78]' : 'text-[#8C7964]'
                          )}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-sm font-medium truncate">
                          {offering.name}
                        </span>
                      </div>
                      {offering.featured && (
                        <span
                          className={cn(
                            'px-2 py-0.5 rounded-full font-mono text-[9px] shrink-0',
                            selected
                              ? 'bg-[#A65D48] text-[#F2EEE4]'
                              : 'bg-[#E7DFD1] text-[#777C61]'
                          )}
                        >
                          Core
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Right: Live Visual Interactive Mockup & Diagrams */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <ServiceVisualStage
                family={activeFamily}
                activeOffering={activeOffering}
                onEnquire={() => onOpenDrawer('project')}
              />
            </div>
          </div>
        ) : (
          /* ============================================================
              MODE 2: COMPACT ALL-53 VISUAL ATLAS (Fits cleanly in 1–2 screens)
          ============================================================ */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_FAMILIES.map((fam) => (
              <div
                key={fam.id}
                className="rounded-2xl border border-[#C8BBA6] bg-[#FAF7F0] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5 pb-3 border-b border-[#C8BBA6]/70">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#A65D48] uppercase tracking-wider">
                      Family {fam.code}
                    </span>
                    <span className="text-[#8C7964]">
                      {fam.offerings.length} capabilities
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-medium text-[#30332D]">
                    {fam.title}
                  </h2>
                </div>

                <ul className="space-y-1.5">
                  {fam.offerings.map((o) => (
                    <li key={o.id}>
                      <button
                        type="button"
                        onClick={() => selectResult(fam.id, o.id)}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#E7DFD1] transition-colors flex items-center justify-between gap-2 group"
                      >
                        <span className="text-xs text-[#30332D] group-hover:text-[#A65D48] transition-colors">
                          {o.name}
                        </span>
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 group-hover:opacity-100 text-[#A65D48] shrink-0 transition-opacity"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
