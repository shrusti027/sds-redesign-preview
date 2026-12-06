import { useMemo, useState } from 'react'
import { MagnifyingGlass, Plus, Minus, ArrowUpRight } from '@phosphor-icons/react'
import { SERVICE_FAMILIES, TOTAL_SERVICE_COUNT } from '../data/services'

interface ServicesPageProps {
  onOpenDrawer: (mode: 'mockup' | 'project') => void
}

export function ServicesPage({ onOpenDrawer }: ServicesPageProps) {
  const [query, setQuery] = useState('')
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'shopify-store-design': true,
  })

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const filteredFamilies = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SERVICE_FAMILIES
    return SERVICE_FAMILIES.map((fam) => ({
      ...fam,
      offerings: fam.offerings.filter(
        (o) =>
          o.name.toLowerCase().includes(q) ||
          o.description.toLowerCase().includes(q)
      ),
    })).filter((fam) => fam.offerings.length > 0)
  }, [query])

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A65D48]">
              COMPLETE SERVICE CATALOGUE · {TOTAL_SERVICE_COUNT} OFFERINGS
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.04] tracking-[-0.03em] text-[#30332D]">
              End-to-end creative and commerce solutions.
            </h1>
            <p className="text-base sm:text-lg text-[#30332D]/80 leading-relaxed max-w-2xl">
              Every capability grouped across six structured families—from bespoke Shopify theme architecture and API integrations to 3D product presentation and specialist automation.
            </p>
          </div>

          <div className="lg:col-span-5">
            <label className="sr-only" htmlFor="service-search">
              Filter services
            </label>
            <div className="relative">
              <MagnifyingGlass
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C7964]"
              />
              <input
                id="service-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search across 53 capabilities (e.g. Liquid, ERP, 3D, Migration)..."
                className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#FAF7F0] border border-[#C8BBA6] text-sm text-[#30332D] placeholder:text-[#8C7964]/70 focus:border-[#30332D]"
              />
            </div>
          </div>
        </header>

        {/* Family Jump Pills */}
        <nav
          aria-label="Service families"
          className="flex flex-wrap gap-2 pb-6 border-b border-[#C8BBA6]"
        >
          {SERVICE_FAMILIES.map((fam) => (
            <a
              key={fam.id}
              href={`#${fam.id}`}
              className="px-3.5 py-2 rounded-full bg-[#E7DFD1]/75 border border-[#C8BBA6] font-mono text-[11px] text-[#30332D] hover:border-[#30332D] transition-colors"
            >
              {fam.code}. {fam.title.split(',')[0]} ({fam.offerings.length})
            </a>
          ))}
        </nav>

        {/* Service Families */}
        <div className="space-y-16">
          {filteredFamilies.map((family) => (
            <section
              key={family.id}
              id={family.id}
              className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-28 lg:self-start">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A65D48]">
                  Family {family.code} · {family.offerings.length} offerings
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#30332D]">
                  {family.title}
                </h2>
                <p className="text-sm text-[#30332D]/80 leading-relaxed">
                  {family.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenDrawer('project')}
                  className="pt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#30332D] hover:text-[#A65D48] underline underline-offset-4"
                >
                  <span>Scope a Family {family.code} engagement</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#C8BBA6] border-y border-[#C8BBA6]">
                {family.offerings.map((offering) => {
                  const isOpen = !!expandedIds[offering.id]
                  return (
                    <div key={offering.id} className="bg-[#FAF7F0]/45 px-4 sm:px-6">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleItem(offering.id)}
                        className="w-full py-4.5 flex items-center justify-between gap-4 text-left group"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-display text-base sm:text-lg font-medium text-[#30332D] group-hover:text-[#A65D48] transition-colors">
                            {offering.name}
                          </span>
                          {offering.featured && (
                            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-[#E7DFD1] font-mono text-[10px] text-[#777C61]">
                              Core
                            </span>
                          )}
                        </div>
                        <span className="w-7 h-7 rounded-full border border-[#C8BBA6] flex items-center justify-center shrink-0 text-[#30332D]">
                          {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-5 space-y-3 text-sm text-[#30332D]/82">
                          <p className="leading-relaxed">{offering.description}</p>
                          {offering.whoItIsFor && (
                            <p className="text-xs text-[#8C7964]">
                              <strong className="font-medium text-[#30332D]">Who it is for:</strong>{' '}
                              {offering.whoItIsFor}
                            </p>
                          )}
                          {offering.problemSolved && (
                            <p className="text-xs text-[#8C7964]">
                              <strong className="font-medium text-[#30332D]">Problem solved:</strong>{' '}
                              {offering.problemSolved}
                            </p>
                          )}
                          {offering.deliverables && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {offering.deliverables.map((d) => (
                                <span
                                  key={d}
                                  className="px-2.5 py-1 rounded-full bg-[#E7DFD1] font-mono text-[10px] text-[#30332D]"
                                >
                                  {d}
                                </span>
                              ))}
                            </div>
                          )}
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => onOpenDrawer('project')}
                              className="font-mono text-[11px] uppercase tracking-wider text-[#A65D48] hover:underline underline-offset-4"
                            >
                              Enquire about {offering.name} →
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Governance Note */}
        <div className="rounded-2xl border border-[#C8BBA6] bg-[#E7DFD1]/60 p-6 sm:p-8 text-xs text-[#8C7964] leading-relaxed">
          <strong className="font-mono uppercase tracking-wider text-[#30332D]">
            Scope &amp; Platform Transparency:
          </strong>{' '}
          All Shopify checkout extensions, B2B capabilities, Shopify Plus features, API syncs and server-side tracking workflows are scoped around your active Shopify plan, third-party app policies and regional compliance requirements before project kick-off.
        </div>
      </div>
    </div>
  )
}
